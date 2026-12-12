"""Make the site's item icons (128x128 PNG, pixel-sharp).
Vanilla items/blocks come from the client jar's own models: flat items as their layers, blocks drawn as a small
isometric model (top, north on the left, west on the right) the way the inventory shows them.
Custom items come straight from the server's resource pack.
usage: python -I mcicons.py <client.jar> <pack.zip> <outdir>"""
import io, json, sys, zipfile
from PIL import Image

JAR, PACK, OUT = sys.argv[1:4]
jar, pack = zipfile.ZipFile(JAR), zipfile.ZipFile(PACK)
N = 128

def jtex(name):
    ns, path = (name.split(':', 1) if ':' in name else ('minecraft', name))
    im = Image.open(io.BytesIO(jar.read(f'assets/{ns}/textures/{path}.png'))).convert('RGBA')
    if im.height > im.width: im = im.crop((0, 0, im.width, im.width))  # animated strip: first frame
    return im
def jmodel(name):
    ns, path = (name.split(':', 1) if ':' in name else ('minecraft', name))
    return json.loads(jar.read(f'assets/{ns}/models/{path}.json'))

def resolve(name):
    """Walk the parent chain: textures merged child-first, elements from the nearest model that has them."""
    tex, elements, chain = {}, None, []
    while name:
        if name.split(':')[-1].startswith('builtin/'): chain.append(name); break
        m = jmodel(name); chain.append(name)
        for k, v in m.get('textures', {}).items(): tex.setdefault(k, v)
        if elements is None and 'elements' in m: elements = m['elements']
        name = m.get('parent')
    def look(v, depth=0):
        while v.startswith('#') and depth < 10: v = tex.get(v[1:], ''); depth += 1
        return v
    return {k: look(v) for k, v in tex.items()}, elements, chain

def place(img, pad=0.06):
    """Fit to the 128 canvas, centred, keeping it pixel-sharp when it's a whole multiple."""
    bb = img.getbbox()
    if bb: img = img.crop(bb)
    room = int(N * (1 - 2 * pad))
    k = room / max(img.width, img.height)
    img = img.resize((max(1, round(img.width * k)), max(1, round(img.height * k))), Image.NEAREST)
    out = Image.new('RGBA', (N, N)); out.alpha_composite(img, ((N - img.width) // 2, (N - img.height) // 2)); return out

def tint(im, rgb):
    r, g, b, a = im.split()
    return Image.merge('RGBA', (r.point(lambda v: v * rgb[0] // 255), g.point(lambda v: v * rgb[1] // 255),
                                b.point(lambda v: v * rgb[2] // 255), a))

def flat(layers):
    base = None
    for l in layers:
        base = l if base is None else Image.alpha_composite(base, l.resize(base.size, Image.NEAREST))
    return place(base.resize((16 * 8, 16 * 8), Image.NEAREST) if base.width == 16 else base)

# ── isometric block render ───────────────────────────────────────────────────
import math
S = 12                      # pixels per model unit
C30, S30 = math.cos(math.radians(30)), .5
def proj(x, y, z):          # viewer up and to the north-west: north face on the left, west on the right
    return ((z - x) * C30 * S, (-y - (x + z) * S30) * S)

def solve_affine(src, dst):
    """Affine taking dst (output) points back to src (texture) points - what Image.transform wants."""
    (x0, y0), (x1, y1), (x2, y2) = dst
    (u0, v0), (u1, v1), (u2, v2) = src
    det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
    a = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / det
    b = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / det
    c = u0 - a * x0 - b * y0
    d = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / det
    e = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / det
    f = v0 - d * x0 - e * y0
    return (a, b, c, d, e, f)

def iso(tex, elements):
    W = H = 800; ox, oy = W / 2, H * .7
    canvas = Image.new('RGBA', (W, H))
    def face(img, uv, rot, corners, shade):
        u1, v1, u2, v2 = uv
        k = img.width / 16
        crop = img.crop((round(min(u1, u2) * k), round(min(v1, v2) * k), max(round(max(u1, u2) * k), round(min(u1, u2) * k) + 1),
                         max(round(max(v1, v2) * k), round(min(v1, v2) * k) + 1)))
        if u1 > u2: crop = crop.transpose(Image.FLIP_LEFT_RIGHT)
        if v1 > v2: crop = crop.transpose(Image.FLIP_TOP_BOTTOM)
        if rot: crop = crop.rotate(-rot, expand=True)
        crop = crop.resize((crop.width * 8, crop.height * 8), Image.NEAREST)
        if shade < 1:
            r, g, b, a = crop.split(); crop = Image.merge('RGBA', [c.point(lambda v: int(v * shade)) for c in (r, g, b)] + [a])
        pts = [(ox + px, oy + py) for px, py in (proj(*c) for c in corners)]
        tl, tr, bl = pts
        src = [(0, 0), (crop.width, 0), (0, crop.height)]
        coeffs = solve_affine(src, [tl, tr, bl])
        layer = crop.transform((W, H), Image.AFFINE, coeffs, resample=Image.NEAREST)
        # keep only inside the parallelogram
        from PIL import ImageDraw
        m = Image.new('L', (W, H)); br = (tr[0] + bl[0] - tl[0], tr[1] + bl[1] - tl[1])
        ImageDraw.Draw(m).polygon([tl, tr, br, bl], fill=255)
        layer.putalpha(Image.composite(layer.getchannel('A'), Image.new('L', (W, H)), m))
        canvas.alpha_composite(layer)
    els = sorted(elements, key=lambda e: -((e['from'][0] + e['to'][0]) + (e['from'][2] + e['to'][2])) + (e['from'][1] + e['to'][1]) * .5)
    for e in els:
        (x1, y1, z1), (x2, y2, z2) = e['from'], e['to']
        fs = e.get('faces', {})
        def get(fn, default_uv):
            f = fs.get(fn)
            if not f: return None
            t = f.get('texture', '')
            t = tex.get(t[1:], t) if t.startswith('#') else t
            if not t or t.startswith('#'): return None
            try: img = jtex(t)
            except KeyError: return None
            return img, f.get('uv', default_uv), f.get('rotation', 0)
        # draw order: the two sides, then the top
        g = get('north', [16 - x2, 16 - y2, 16 - x1, 16 - y1])
        if g: face(g[0], g[1], g[2], [(x2, y2, z1), (x1, y2, z1), (x2, y1, z1)], .8)
        g = get('west', [z1, 16 - y2, z2, 16 - y1])
        if g: face(g[0], g[1], g[2], [(x1, y2, z1), (x1, y2, z2), (x1, y1, z1)], .62)
        g = get('up', [x1, z1, x2, z2])
        if g: face(g[0], g[1], g[2], [(x1, y2, z1), (x2, y2, z1), (x1, y2, z2)], 1.0)
    return place(canvas, pad=.04)

def vanilla(item, model=None, color=None):
    """An item by its id, through its item model; model= forces one (compass, clock: a frame)."""
    if model is None:
        it = json.loads(jar.read(f'assets/minecraft/items/{item}.json'))['model']
        while it.get('type', '').endswith(('select', 'condition', 'range_dispatch')):
            it = it.get('fallback') or it.get('on_false') or it['cases'][0]['model']
        model = it['model']
    tex, elements, chain = resolve(model)
    if any(c.endswith('generated') or c.endswith('handheld') for c in chain) or elements is None:
        layers = []
        for i in range(4):
            if f'layer{i}' in tex:
                l = jtex(tex[f'layer{i}'])
                if i == 0 and color: l = tint(l, color)
                layers.append(l)
        return flat(layers)
    return iso(tex, elements)

def custom(path):
    im = Image.open(io.BytesIO(pack.read(path))).convert('RGBA')
    if im.height > im.width: im = im.crop((0, 0, im.width, im.width))
    return flat([im])

JOBS = {
    # vanilla - recipes
    'netherite_scrap': lambda: vanilla('netherite_scrap'), 'netherite_ingot': lambda: vanilla('netherite_ingot'),
    'anvil': lambda: vanilla('anvil'), 'obsidian': lambda: vanilla('obsidian'), 'smithing_table': lambda: vanilla('smithing_table'),
    'diamond_block': lambda: vanilla('diamond_block'), 'blast_furnace': lambda: vanilla('blast_furnace'),
    'blue_ice': lambda: vanilla('blue_ice'), 'nether_star': lambda: vanilla('nether_star'), 'ender_eye': lambda: vanilla('ender_eye'),
    'blaze_rod': lambda: vanilla('blaze_rod'), 'pufferfish': lambda: vanilla('pufferfish'), 'emerald_block': lambda: vanilla('emerald_block'),
    'breeze_rod': lambda: vanilla('breeze_rod'), 'totem_of_undying': lambda: vanilla('totem_of_undying'), 'echo_shard': lambda: vanilla('echo_shard'),
    'sniffer_egg': lambda: vanilla('sniffer_egg'), 'heart_of_the_sea': lambda: vanilla('heart_of_the_sea'),
    'recovery_compass': lambda: vanilla('recovery_compass', 'item/recovery_compass_16'), 'amethyst_shard': lambda: vanilla('amethyst_shard'),
    'trial_key': lambda: vanilla('trial_key'), 'ominous_trial_key': lambda: vanilla('ominous_trial_key'),
    # vanilla - what custom items are made on
    'diamond_boots': lambda: vanilla('diamond_boots'), 'dragon_egg': lambda: vanilla('dragon_egg'),
    'vanishing_cap': lambda: vanilla('leather_helmet', color=(70, 70, 76)), 'clock': lambda: vanilla('clock', 'item/clock_00'),
    'gunpowder': lambda: vanilla('gunpowder'), 'feather': lambda: vanilla('feather'), 'crafting_table': lambda: vanilla('crafting_table'),
    'flint_and_steel': lambda: vanilla('flint_and_steel'), 'compass': lambda: vanilla('compass', 'item/compass_16'),
    'spyglass': lambda: vanilla('spyglass', 'item/spyglass'), 'bundle': lambda: vanilla('bundle', 'item/bundle'), 'observer': lambda: vanilla('observer'),
    'tripwire_hook': lambda: vanilla('tripwire_hook'), 'tnt': lambda: vanilla('tnt'), 'iron_shovel': lambda: vanilla('iron_shovel'),
    'diamond_helmet': lambda: vanilla('diamond_helmet'), 'diamond_chestplate': lambda: vanilla('diamond_chestplate'),
    'diamond_leggings': lambda: vanilla('diamond_leggings'), 'diamond_sword': lambda: vanilla('diamond_sword'),
    'diamond_axe': lambda: vanilla('diamond_axe'), 'diamond_pickaxe': lambda: vanilla('diamond_pickaxe'), 'magma_block': lambda: vanilla('magma_block'),
}
for n in ['gem_cluster', 'gem_shard', 'rift_core', 'starsteel_ingot', 'starsteel_shard'] + \
         [f'{m}_{p}' for m in ('riftborn', 'starsteel') for p in ('helmet', 'chestplate', 'leggings', 'boots', 'sword', 'axe', 'pickaxe')]:
    JOBS[n] = (lambda n=n: custom(f'assets/armory/textures/item/{n}.png'))
for n in ['combat_potion', 'haste_potion', 'armor_potion', 'fragility_splash', 'flight_potion', 'concealment_potion', 'battle_catalyst']:
    JOBS[n] = (lambda n=n: custom(f'assets/alchemy/textures/item/{n}.png'))

# vanilla - the rules and PvP pages
for n in ['ender_pearl', 'end_crystal', 'emerald', 'writable_book', 'brewing_stand', 'glow_ink_sac', 'gold_ingot', 'golden_apple',
          'name_tag', 'netherrack', 'netherite_chestplate', 'paper', 'diamond', 'ender_eye', 'iron_sword', 'rotten_flesh']:
    JOBS.setdefault(n, (lambda n=n: vanilla(n)))
# the potion recipes: what brews them, and the potions they start from (tinted like the game does)
for n in ['armadillo_scute', 'ink_sac', 'dragon_breath', 'fermented_spider_eye', 'glowstone_dust', 'redstone', 'gunpowder',
          'sugar', 'magma_cream', 'arrow']:
    JOBS.setdefault(n, (lambda n=n: vanilla(n)))
JOBS['awkward_potion'] = lambda: vanilla('potion', 'item/potion', color=(56, 93, 198))
JOBS['strength_potion'] = lambda: vanilla('potion', 'item/potion', color=(255, 199, 0))
JOBS['slow_falling_potion'] = lambda: vanilla('potion', 'item/potion', color=(243, 207, 185))
for n in ['fatigue_potion', 'levitation_potion']:
    JOBS[n] = (lambda n=n: custom(f'assets/alchemy/textures/item/{n}.png'))
JOBS['invisibility_potion'] = lambda: vanilla('potion', 'item/potion', color=(246, 246, 246))
def sharp(im, room=112):
    """A small sprite scaled by a whole number, centred: every pixel the same size."""
    bb = im.getbbox(); im = im.crop(bb) if bb else im
    k = max(1, room // max(im.width, im.height))
    im = im.resize((im.width * k, im.height * k), Image.NEAREST)
    out = Image.new('RGBA', (N, N)); out.alpha_composite(im, ((N - im.width) // 2, (N - im.height) // 2)); return out
JOBS['heart'] = lambda: sharp(jtex('gui/sprites/hud/heart/full'))
def chest():
    """A chest seen from the front: the lid's front over the base's, the latch across the seam."""
    t = jtex('entity/chest/normal')
    lid, base, lock = t.crop((14, 14, 28, 19)), t.crop((14, 33, 28, 43)), t.crop((1, 1, 3, 5))
    im = Image.new('RGBA', (14, 15)); im.alpha_composite(lid, (0, 0)); im.alpha_composite(base, (0, 5)); im.alpha_composite(lock, (6, 3))
    return sharp(im)
JOBS['chest'] = chest

import os
os.makedirs(OUT, exist_ok=True)
only = sys.argv[4:]
for name, fn in JOBS.items():
    if only and name not in only: continue
    try: fn().save(os.path.join(OUT, name + '.png'), optimize=True)
    except Exception as ex: print('FAIL', name, type(ex).__name__, ex)
print('done', len(os.listdir(OUT)))
