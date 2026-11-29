"""Draws src/assets/svg/Journey.svg, the foreground the home page's works travel along.

Run: python3 scripts/journey.py src/assets/svg/Journey.svg

It is one continuous landscape four screens wide (4 x 1920 units, 808 high), in the
coordinates of Mountain1.svg, so it can slide in right after Mountain1 and out again
before it: it starts at y = 236, where Mountain1 ends on the right, and ends at y = 93
going down, where Mountain1 begins on the left. Both ends run 16 units further along
Mountain1's edge so the two layers overlap: edge to edge, anti-aliasing left a hairline.

It is drawn the way Mountain1.svg is drawn:
- filled shapes only, in the same ground gradient; reeds and willow strands are filled,
  tapering blades, not strokes;
- the pines are Mountain1's own, cut out of its path with a clip;
- the water is Mountain1's lake, at the same height: the ground is filled down to
  y = 500, a white lake starts at y = 482, and the reflection is the land flipped and
  squeezed (y' = 802 - 0.6273 y, closing at y = 481) under Mountain1's own filter.

Where the near ground comes down to the lake, a far shore shows behind it.

While the works are on show, the home page raises this layer and Mountain1 together
so that the lake comes into view.

  screen 1  a hut and a pavilion on a crag      (the agent skills)
  screen 2  open water with the sun in it,
            a pagoda on the far shore          (ChroniQ)
  screen 3  a willow, lanterns, a moon bridge  (Lost Viking)
  screen 4  a boatman, a pagoda, then the rise (the design work)
"""
import math, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
W, H = 1920, 808
TOTAL = 4 * W
LAKE_TOP = 482     # Mountain1's lake starts here
GROUND_FOOT = 500  # and its ground is filled down to here, under the lake's edge
UNDER = 492        # the near ground's height where open water lies in front of it
EXTRA = 16         # how far each end runs on along Mountain1's edge
SPILL = 200        # how far the lake runs on before it is cut back to EXTRA / 2

def f(v): return f"{v:.1f}".rstrip('0').rstrip('.')

def smooth(points, tension=0.5):
    """Catmull-Rom through the points, as cubic Bezier segments (no initial M)."""
    d = []
    for i in range(len(points) - 1):
        p0 = points[i - 1] if i > 0 else points[i]
        p1, p2 = points[i], points[i + 1]
        p3 = points[i + 2] if i + 2 < len(points) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) * tension / 3, p1[1] + (p2[1] - p0[1]) * tension / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * tension / 3, p2[1] - (p3[1] - p1[1]) * tension / 3)
        d.append(f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}")
    return ' '.join(d)

def silhouette(points, foot=GROUND_FOOT):
    (x0, y0), (xn, _) = points[0], points[-1]
    return f"M{f(x0)} {foot} L{f(x0)} {f(y0)} {smooth(points)} L{f(xn)} {foot} Z"

# --- Mountain1's pines -------------------------------------------------------------------
m1 = (ROOT / 'src/assets/svg/Mountain1.svg').read_text()
m1_ground = re.findall(r'<path[^>]*?d="([^"]+)"', m1)[0]
# Outlines measured from Mountain1 rendered at 1920x808: the caps, then the trunk down to
# just inside the ground. Each pine is placed by the foot of its trunk.
PINES = {
    'a': {'clip': [(300, 50), (470, 50), (470, 146), (401, 146), (401, 234), (357, 234), (357, 146), (300, 146)], 'foot': (380, 228)},
    'b': {'clip': [(1695, 76), (1915, 76), (1915, 187), (1872, 187), (1872, 236), (1808, 236), (1808, 187), (1695, 187)], 'foot': (1845, 232)},
}

def pine(kind, x, y, s=1.0, fill='INK', flip=False):
    """Mountain1's pine `kind`, its trunk's foot at (x, y), scaled by s. The foot sinks a few
    units into the ground so the bit of Mountain1's ground inside the cut-out is hidden."""
    fx, fy = PINES[kind]['foot']
    sx = -s if flip else s
    return f'<use href="#jr-pine-{kind}" fill="{fill}" transform="translate({f(x)} {f(y + 6 * s)}) scale({f(sx)} {f(s)}) translate({-fx} {-fy})"/>'

# --- the near ground ---------------------------------------------------------------------
near = [
    # screen 1: from Mountain1's right edge, a low rise to a crag for the pavilion
    (-EXTRA, 237), (0, 236), (140, 243), (420, 252), (720, 260), (980, 258), (1160, 248),
    (1290, 232), (1390, 222), (1480, 218), (1570, 219), (1650, 230), (1770, 252), (1920, 262),
    # screen 2: the land comes down to the lake; open water; it rises again
    (2080, 282), (2240, 330), (2380, 410), (2480, 466), (2560, UNDER), (3480, UNDER),
    (3580, 466), (3690, 400), (3820, 336),
    # screen 3: a bank with a willow, the lake under the moon bridge, a wide knoll
    (3980, 306), (4300, 296), (4620, 304), (4840, 340), (4960, 400), (5060, 462),
    (5110, UNDER), (5420, UNDER), (5470, 462), (5570, 400), (5690, 350), (5840, 332),
    (5980, 340), (6100, 384),
    # screen 4: down to open water with the boat, then the ground climbs over a crest and
    # comes down to y = 93, where Mountain1 picks it up
    (6210, 446), (6300, UNDER), (6960, UNDER), (7060, 440), (7160, 340), (7260, 250),
    (7360, 170), (7460, 100), (7540, 54), (7600, 44), (7645, 58), (7680, 93),
    (7680 + EXTRA / 2, 100), (7680 + EXTRA, 107),
]

def ground_at(x):
    for (x0, y0), (x1, y1) in zip(near, near[1:]):
        if x0 <= x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return near[-1][1]

# --- the far shore -----------------------------------------------------------------------
far = []
for i in range(41):
    x = -EXTRA + (TOTAL + 2 * EXTRA) * i / 40
    far.append((x, LAKE_TOP - 26 - 10 * math.sin(i * 0.9) - 7 * math.sin(i * 2.3 + 1)))
far_shore = f"M{-EXTRA} {LAKE_TOP + 2} L{-EXTRA} {f(far[0][1])} {smooth(far)} L{TOTAL + EXTRA} {LAKE_TOP + 2} Z"
far_pines = ''.join(pine('a', x, LAKE_TOP - dy, 0.2, fill='#A3A3A3') for x, dy in
                    [(2760, 34), (3120, 27), (5230, 30), (6560, 33), (6880, 26)])

# --- reeds and a willow, as filled shapes ----------------------------------------------
def blade(x, y, h, lean, w):
    """A tapered blade or strand: a filled shape, wide at the foot, coming to a point.
    A negative height turns it over, for strands that hang."""
    return (f"M{f(x - w/2)} {f(y)} C{f(x - w/2)} {f(y - h*0.45)} {f(x + lean*0.55 - w*0.25)} {f(y - h*0.8)} {f(x + lean)} {f(y - h)} "
            f"C{f(x + lean*0.55 + w*0.2)} {f(y - h*0.76)} {f(x + w/2)} {f(y - h*0.42)} {f(x + w/2)} {f(y)} Z")

def reeds(x, y, s=1.0, seed=0, fill='INK'):
    """A tuft of reeds at the water's edge, with two bulrush heads."""
    parts = []
    for i in range(9):
        t = i / 8 - 0.5
        h = (44 + 26 * math.sin(i * 1.9 + seed) ** 2) * s
        parts.append(blade(x + t * 54 * s, y, h, (t * 46 + 10 * math.sin(i * 2.7 + seed)) * s, 6 * s))
    for dx, h in ((-8, 84), (14, 72)):
        sx, top = x + dx * s, y - h * s
        parts.append(blade(sx, y, h * s, 3 * s, 3.4 * s))
        parts.append(f"M{f(sx - 4.5*s)} {f(top + 26*s)} C{f(sx - 4.5*s)} {f(top + 2*s)} {f(sx + 4.5*s)} {f(top + 2*s)} {f(sx + 4.5*s)} {f(top + 26*s)} "
                     f"C{f(sx + 4.5*s)} {f(top + 32*s)} {f(sx - 4.5*s)} {f(top + 32*s)} {f(sx - 4.5*s)} {f(top + 26*s)} Z")
    return f'<path d="{" ".join(parts)}" fill="{fill}"/>'

def willow(x, y, s=1.0, fill='INK'):
    """A willow: a bent trunk like the pines', low domes, and a curtain of strands that
    grows longer toward the outside and swings a little outward."""
    trunk = (f"M{f(x - 13*s)} {f(y)} C{f(x - 9*s)} {f(y - 60*s)} {f(x - 22*s)} {f(y - 110*s)} {f(x - 4*s)} {f(y - 168*s)} "
             f"L{f(x + 6*s)} {f(y - 168*s)} C{f(x - 8*s)} {f(y - 110*s)} {f(x + 7*s)} {f(y - 60*s)} {f(x + 13*s)} {f(y)} Z")
    domes, strands = [], []
    for cx, cy, w, h, reach in ((-58, -152, 128, 26, 118), (56, -158, 136, 28, 112), (-2, -178, 118, 34, 0)):
        bx, by = x + cx * s, y + cy * s
        domes.append(f"M{f(bx - w*s/2)} {f(by)} A{f(w*s/2)} {f(h*s)} 0 0 1 {f(bx + w*s/2)} {f(by)} Z")
        if not reach:
            continue  # the top dome has no strands: they would show between the two below
        n = int(w / 7)
        for k in range(n + 1):
            u = 2 * k / n - 1                           # -1 at the dome's left end, 1 at its right
            side = 1 if cx > 20 else -1
            outer = max(0.0, u * side)
            length = reach * (0.55 + 0.45 * outer ** 0.8) * (0.9 + 0.12 * math.sin(k * 2.9 + cx)) * s
            length = min(length, (y - 14*s) - by)       # the strands stop short of the ground
            sway = (5 * u + 3 * math.sin(k * 1.3 + cx)) * s
            sx = bx + u * (w * s / 2 - 4 * s)
            strands.append(blade(sx, by - 2*s, -length, sway, 3.4 * s))
    # strands in their own path: in one path with the domes, their windings cancelled out
    return f'<path d="{trunk} {" ".join(domes)}" fill="{fill}"/><path d="{" ".join(strands)}" fill="{fill}"/>'

# --- the pavilion ------------------------------------------------------------------------
def pavilion(x, y, s=1.0, fill='INK'):
    p = [f"M{f(x - 82*s)} {f(y + 4*s)} L{f(x + 82*s)} {f(y + 4*s)} L{f(x + 74*s)} {f(y - 12*s)} L{f(x - 74*s)} {f(y - 12*s)} Z"]
    for px in (-58, -20, 20, 58):
        p.append(f"M{f(x + (px - 4)*s)} {f(y - 12*s)} L{f(x + (px + 4)*s)} {f(y - 12*s)} L{f(x + (px + 3.5)*s)} {f(y - 76*s)} L{f(x + (px - 3.5)*s)} {f(y - 76*s)} Z")
    p.append(f"M{f(x - 64*s)} {f(y - 32*s)} L{f(x + 64*s)} {f(y - 32*s)} L{f(x + 64*s)} {f(y - 39*s)} L{f(x - 64*s)} {f(y - 39*s)} Z")
    # a roof with rounded, upturned eaves, the shape of the pines' caps
    p.append(
        f"M{f(x - 116*s)} {f(y - 96*s)} C{f(x - 104*s)} {f(y - 80*s)} {f(x - 84*s)} {f(y - 78*s)} {f(x - 66*s)} {f(y - 78*s)} "
        f"L{f(x + 66*s)} {f(y - 78*s)} C{f(x + 84*s)} {f(y - 78*s)} {f(x + 104*s)} {f(y - 80*s)} {f(x + 116*s)} {f(y - 96*s)} "
        f"C{f(x + 86*s)} {f(y - 96*s)} {f(x + 58*s)} {f(y - 108*s)} {f(x + 36*s)} {f(y - 128*s)} "
        f"C{f(x + 20*s)} {f(y - 142*s)} {f(x + 8*s)} {f(y - 158*s)} {f(x + 4*s)} {f(y - 170*s)} "
        f"C{f(x + 9*s)} {f(y - 174*s)} {f(x + 9*s)} {f(y - 184*s)} {f(x)} {f(y - 186*s)} "
        f"C{f(x - 9*s)} {f(y - 184*s)} {f(x - 9*s)} {f(y - 174*s)} {f(x - 4*s)} {f(y - 170*s)} "
        f"C{f(x - 8*s)} {f(y - 158*s)} {f(x - 20*s)} {f(y - 142*s)} {f(x - 36*s)} {f(y - 128*s)} "
        f"C{f(x - 58*s)} {f(y - 108*s)} {f(x - 86*s)} {f(y - 96*s)} {f(x - 116*s)} {f(y - 96*s)} Z")
    return f'<path d="{" ".join(p)}" fill="{fill}"/>'

# --- the moon bridge ---------------------------------------------------------------------
# Everything is derived from one deck curve, so the railing follows the bridge exactly.
# Its ends rest on the banks where they come down toward the lake; the arch stands in it.
BX, BR, ARCH = 5265, 350, 150
BASE = 410                       # the deck's ends, on the sloping banks
CROWN = LAKE_TOP - ARCH - 26     # the deck over the arch's crown
RISE = BASE - CROWN

def deck(x):
    u = (x - BX) / BR
    return BASE - RISE * max(0.0, math.cos(math.pi / 2 * u)) ** 1.3

def sample(x0, x1, n):
    return [x0 + (x1 - x0) * i / n for i in range(n + 1)]

def bridge(fill='INK'):
    xs = sample(BX - BR, BX + BR, 80)
    top = ' '.join(f"L{f(x)} {f(deck(x))}" for x in xs)
    body = (f"M{f(BX - BR)} {GROUND_FOOT} {top} L{f(BX + BR)} {GROUND_FOOT} Z "
            f"M{f(BX - ARCH)} {GROUND_FOOT} L{f(BX - ARCH)} {LAKE_TOP} A{ARCH} {ARCH} 0 0 1 {f(BX + ARCH)} {LAKE_TOP} L{f(BX + ARCH)} {GROUND_FOOT} Z")
    rail_xs = sample(BX - BR + 40, BX + BR - 40, 70)
    rail = (' '.join(('M' if i == 0 else 'L') + f"{f(x)} {f(deck(x) - 30)}" for i, x in enumerate(rail_xs)) + ' ' +
            ' '.join(f"L{f(x)} {f(deck(x) - 24)}" for x in reversed(rail_xs)) + ' Z')
    posts = ' '.join(
        f"M{f(x - 3)} {f(deck(x) + 2)} L{f(x + 3)} {f(deck(x) + 2)} L{f(x + 3)} {f(deck(x) - 34)} L{f(x - 3)} {f(deck(x) - 34)} Z"
        for x in sample(BX - BR + 40, BX + BR - 40, 12))
    return f'<path d="{body}" fill="{fill}" fill-rule="evenodd"/><path d="{rail} {posts}" fill="{fill}"/>'

# --- the boat, on the lake ----------------------------------------------------------------
def boat(x, y, s=1.0):
    hull = (f"M{f(x - 150*s)} {f(y - 16*s)} C{f(x - 90*s)} {f(y - 6*s)} {f(x + 90*s)} {f(y - 6*s)} {f(x + 160*s)} {f(y - 22*s)} "
            f"C{f(x + 124*s)} {f(y + 18*s)} {f(x - 112*s)} {f(y + 20*s)} {f(x - 150*s)} {f(y - 16*s)} Z")
    canopy = f"M{f(x - 82*s)} {f(y - 8*s)} C{f(x - 78*s)} {f(y - 60*s)} {f(x + 36*s)} {f(y - 60*s)} {f(x + 40*s)} {f(y - 8*s)} Z"
    fx = x + 94 * s
    figure = (f"M{f(fx - 16*s)} {f(y - 10*s)} L{f(fx - 9*s)} {f(y - 58*s)} L{f(fx + 9*s)} {f(y - 58*s)} L{f(fx + 16*s)} {f(y - 10*s)} Z "
              f"M{f(fx - 7*s)} {f(y - 66*s)} A{f(7*s)} {f(7*s)} 0 1 1 {f(fx + 7*s)} {f(y - 66*s)} A{f(7*s)} {f(7*s)} 0 1 1 {f(fx - 7*s)} {f(y - 66*s)} Z "
              f"M{f(fx - 28*s)} {f(y - 70*s)} C{f(fx - 12*s)} {f(y - 78*s)} {f(fx - 4*s)} {f(y - 88*s)} {f(fx)} {f(y - 90*s)} "
              f"C{f(fx + 4*s)} {f(y - 88*s)} {f(fx + 12*s)} {f(y - 78*s)} {f(fx + 28*s)} {f(y - 70*s)} Z")
    a, b = (fx - 36*s, y - 96*s), (fx + 70*s, y + 30*s)
    nx, ny = (b[1] - a[1]), -(b[0] - a[0]); n = math.hypot(nx, ny); nx, ny = nx / n * 2.2*s, ny / n * 2.2*s
    pole = f"M{f(a[0] + nx)} {f(a[1] + ny)} L{f(b[0] + nx)} {f(b[1] + ny)} L{f(b[0] - nx)} {f(b[1] - ny)} L{f(a[0] - nx)} {f(a[1] - ny)} Z"
    return f'<path d="{hull} {canopy} {figure} {pole}" fill="url(#jr-ink)"/>', f'<path d="{hull} {canopy}" fill="url(#jr-boat-reflection)"/>'

BOAT_X, BOAT_Y, BOAT_S = 6560, LAKE_TOP + 46, 1.2
boat_shape, boat_reflected = boat(BOAT_X, BOAT_Y, BOAT_S)

# --- more on the land: a hut, rocks, a lantern; a pagoda across the water ------------------
def hut(x, y, s=1.0, fill='INK'):
    """A thatched hut with a low fence, its roof in the pines' rounded style."""
    p = [
        # walls, with a door left open
        f"M{f(x - 46*s)} {f(y + 4*s)} L{f(x - 46*s)} {f(y - 44*s)} L{f(x + 46*s)} {f(y - 44*s)} L{f(x + 46*s)} {f(y + 4*s)} "
        f"L{f(x + 12*s)} {f(y + 4*s)} L{f(x + 12*s)} {f(y - 26*s)} L{f(x - 6*s)} {f(y - 26*s)} L{f(x - 6*s)} {f(y + 4*s)} Z",
        # a thick, rounded thatch overhanging the walls
        f"M{f(x - 72*s)} {f(y - 38*s)} C{f(x - 58*s)} {f(y - 30*s)} {f(x + 58*s)} {f(y - 30*s)} {f(x + 72*s)} {f(y - 38*s)} "
        f"C{f(x + 52*s)} {f(y - 62*s)} {f(x + 26*s)} {f(y - 96*s)} {f(x)} {f(y - 100*s)} "
        f"C{f(x - 26*s)} {f(y - 96*s)} {f(x - 52*s)} {f(y - 62*s)} {f(x - 72*s)} {f(y - 38*s)} Z",
    ]
    # a fence running off to the right
    for k in range(6):
        px = x + (66 + k * 20) * s
        p.append(f"M{f(px - 2.5*s)} {f(y + 4*s)} L{f(px - 2.5*s)} {f(y - 22*s)} L{f(px)} {f(y - 26*s)} L{f(px + 2.5*s)} {f(y - 22*s)} L{f(px + 2.5*s)} {f(y + 4*s)} Z")
    p.append(f"M{f(x + 60*s)} {f(y - 16*s)} L{f(x + 172*s)} {f(y - 16*s)} L{f(x + 172*s)} {f(y - 11*s)} L{f(x + 60*s)} {f(y - 11*s)} Z")
    return f'<path d="{" ".join(p)}" fill="{fill}"/>'

def rocks(x, y, s=1.0, fill='INK', n=3, seed=0):
    """A few rounded stones, flat at the foot like the pines' caps."""
    p = []
    for k in range(n):
        w = (52 - k * 12 + 8 * math.sin(seed + k)) * s
        h = w * (0.55 + 0.1 * math.sin(seed * 2 + k))
        cx = x + (k * 38 - (n - 1) * 19 + 6 * math.sin(seed + k * 3)) * s
        p.append(f"M{f(cx - w/2)} {f(y + 3*s)} C{f(cx - w/2)} {f(y - h)} {f(cx + w/2)} {f(y - h*1.1)} {f(cx + w/2)} {f(y + 3*s)} Z")
    return f'<path d="{" ".join(p)}" fill="{fill}"/>'

def lantern(x, y, s=1.0, fill='INK'):
    """A stone lantern: base, post, light box, a roof like the pavilion's."""
    p = [
        f"M{f(x - 16*s)} {f(y + 3*s)} L{f(x + 16*s)} {f(y + 3*s)} L{f(x + 12*s)} {f(y - 8*s)} L{f(x - 12*s)} {f(y - 8*s)} Z",
        f"M{f(x - 5*s)} {f(y - 8*s)} L{f(x + 5*s)} {f(y - 8*s)} L{f(x + 5*s)} {f(y - 40*s)} L{f(x - 5*s)} {f(y - 40*s)} Z",
        f"M{f(x - 14*s)} {f(y - 40*s)} L{f(x + 14*s)} {f(y - 40*s)} L{f(x + 14*s)} {f(y - 44*s)} L{f(x - 14*s)} {f(y - 44*s)} Z",
        # the light box, with its window cut out
        f"M{f(x - 10*s)} {f(y - 44*s)} L{f(x + 10*s)} {f(y - 44*s)} L{f(x + 10*s)} {f(y - 62*s)} L{f(x - 10*s)} {f(y - 62*s)} Z "
        f"M{f(x - 5*s)} {f(y - 48*s)} L{f(x - 5*s)} {f(y - 58*s)} L{f(x + 5*s)} {f(y - 58*s)} L{f(x + 5*s)} {f(y - 48*s)} Z",
        f"M{f(x - 22*s)} {f(y - 60*s)} C{f(x - 14*s)} {f(y - 62*s)} {f(x - 8*s)} {f(y - 72*s)} {f(x)} {f(y - 78*s)} "
        f"C{f(x + 8*s)} {f(y - 72*s)} {f(x + 14*s)} {f(y - 62*s)} {f(x + 22*s)} {f(y - 60*s)} Z",
    ]
    return f'<path d="{" ".join(p)}" fill="{fill}" fill-rule="evenodd"/>'

def pagoda(x, y, s=1.0, fill='#A3A3A3'):
    """A small pagoda for the far shore: five storeys, each roof narrower than the one below."""
    p = []
    for k in range(5):
        w = (40 - k * 6) * s
        base = y - k * 26 * s
        p.append(f"M{f(x - w*0.55)} {f(base)} L{f(x + w*0.55)} {f(base)} L{f(x + w*0.5)} {f(base - 14*s)} L{f(x - w*0.5)} {f(base - 14*s)} Z")
        p.append(f"M{f(x - w)} {f(base - 12*s)} C{f(x - w*0.6)} {f(base - 14*s)} {f(x - w*0.3)} {f(base - 24*s)} {f(x)} {f(base - 26*s)} "
                 f"C{f(x + w*0.3)} {f(base - 24*s)} {f(x + w*0.6)} {f(base - 14*s)} {f(x + w)} {f(base - 12*s)} Z")
    p.append(f"M{f(x - 1.5*s)} {f(y - 130*s)} L{f(x + 1.5*s)} {f(y - 130*s)} L{f(x + 1.5*s)} {f(y - 152*s)} L{f(x - 1.5*s)} {f(y - 152*s)} Z")
    return f'<path d="{" ".join(p)}" fill="{fill}"/>'

far_pines = pagoda(3000, LAKE_TOP - 30, 0.6) + pagoda(6700, LAKE_TOP - 28, 0.5) + far_pines

def islet(x, s=1.0, fill='INK'):
    """A small island standing in the lake: a rounded mound, its foot hidden under the water."""
    return (f'<path d="M{f(x - 150*s)} {GROUND_FOOT} C{f(x - 120*s)} {f(LAKE_TOP - 18*s)} {f(x - 60*s)} {f(LAKE_TOP - 46*s)} {f(x)} {f(LAKE_TOP - 48*s)} '
            f'C{f(x + 70*s)} {f(LAKE_TOP - 50*s)} {f(x + 120*s)} {f(LAKE_TOP - 24*s)} {f(x + 160*s)} {GROUND_FOOT} Z" fill="{fill}"/>')

def sailboat(x, y, s=1.0, fill='#A8A8A8'):
    """A distant boat with a junk sail, grey like the far shore."""
    hull = f"M{f(x - 40*s)} {f(y - 6*s)} C{f(x - 20*s)} {f(y)} {f(x + 24*s)} {f(y)} {f(x + 44*s)} {f(y - 8*s)} C{f(x + 30*s)} {f(y + 6*s)} {f(x - 28*s)} {f(y + 6*s)} {f(x - 40*s)} {f(y - 6*s)} Z"
    sail = f"M{f(x - 4*s)} {f(y - 8*s)} L{f(x - 2*s)} {f(y - 70*s)} C{f(x + 14*s)} {f(y - 60*s)} {f(x + 26*s)} {f(y - 40*s)} {f(x + 30*s)} {f(y - 14*s)} Z"
    return f'<path d="{hull} {sail}" fill="{fill}"/>'

# --- the land and its reflection ---------------------------------------------------------
def land(fill):
    """Everything standing on the near ground, in one fill: drawn once in ink, and once
    flipped into the lake as its reflection."""
    return '\n'.join([
        f'<path d="{silhouette(near)}" fill="{fill}"/>',
        pine('a', 260, ground_at(260), 0.5, fill=fill),
        pine('a', 420, ground_at(420), 0.62, fill=fill),
        hut(760, ground_at(760), 1.0, fill=fill),
        rocks(1080, ground_at(1080), 0.9, fill=fill, seed=1),
        pine('b', 1210, ground_at(1210), 0.6, fill=fill),
        pine('a', 1350, ground_at(1350), 0.82, fill=fill, flip=True),
        pavilion(1488, ground_at(1488), 1.0, fill=fill),
        pine('a', 1700, ground_at(1700), 0.55, fill=fill),
        rocks(1840, ground_at(1840), 0.7, fill=fill, n=2, seed=3),
        pine('b', 2150, ground_at(2150), 0.7, fill=fill),
        islet(2930, 1.0, fill=fill),
        pine('a', 2920, LAKE_TOP - 47, 0.62, fill=fill),
        rocks(3010, LAKE_TOP - 34, 0.55, fill=fill, n=2, seed=13),
        rocks(2380, ground_at(2380), 0.8, fill=fill, seed=5),
        rocks(3660, ground_at(3660), 0.8, fill=fill, seed=7),
        pine('a', 3900, ground_at(3900), 0.68, fill=fill, flip=True),
        reeds(2470, ground_at(2470) + 4, 1.0, seed=1, fill=fill),
        reeds(3590, ground_at(3590) + 4, 0.9, seed=2, fill=fill),
        willow(4260, ground_at(4260), 1.0, fill=fill),
        pine('a', 4560, ground_at(4560), 0.55, fill=fill),
        rocks(4700, ground_at(4700), 0.75, fill=fill, seed=9),
        lantern(4870, ground_at(4870), 1.1, fill=fill),
        reeds(5040, ground_at(5040) + 4, 0.85, seed=3, fill=fill),
        bridge(fill=fill),
        lantern(5640, ground_at(5640), 1.1, fill=fill),
        pine('b', 5860, ground_at(5860), 0.8, fill=fill),
        pine('a', 6020, ground_at(6020), 0.5, fill=fill),
        rocks(7120, ground_at(7120), 0.85, fill=fill, seed=11),
        pine('a', 7230, ground_at(7230), 0.6, fill=fill),
        reeds(6190, ground_at(6190) + 4, 1.0, seed=4, fill=fill),
        reeds(7070, ground_at(7070) + 4, 0.95, seed=5, fill=fill),
        pine('b', 7400, ground_at(7400), 0.95, fill=fill),
    ])

# The sun stands at 30vw right of centre; on screen 2 that is x = 1920 + 1536.
SUN_X = 1920 + 1536
sun_glint = '<g filter="url(#jr-glow)">' + ' '.join(
    f'<ellipse cx="{SUN_X}" cy="{f(LAKE_TOP + 10 + i * 11)}" rx="{f(118 - i * 7.5)}" ry="6" fill="#F87171" fill-opacity="{f(0.42 - i * 0.026)}"/>'
    for i in range(15)) + '</g>'

# Mountain1's reflection mapping: y' = 802 - 0.6273 y, in a group transform.
REFLECT = "matrix(1 0 0 -0.6273 0 802)"

svg = f'''<svg width="{TOTAL}" height="{H}" viewBox="0 0 {TOTAL} {H}" fill="none" xmlns="http://www.w3.org/2000/svg">
<!-- Generated by scripts/journey.py. Foreground for the works on the home page, in the coordinates and style of Mountain1.svg: the same ground gradient, Mountain1's own pines, and Mountain1's lake at the same height. -->
<path d="{far_shore}" fill="url(#jr-far)"/>
{far_pines}
{land('url(#jr-ink)').replace('INK', 'url(#jr-ink)')}
<g clip-path="url(#jr-lake-clip)">
<rect x="{-SPILL}" y="{LAKE_TOP}" width="{TOTAL + 2 * SPILL}" height="{H - LAKE_TOP}" fill="white"/>
<g filter="url(#jr-lake)">
<g transform="{REFLECT}">
<path d="M{-SPILL} {f((802 - 481) / 0.6273)} L{TOTAL + SPILL} {f((802 - 481) / 0.6273)} L{TOTAL + SPILL} {GROUND_FOOT} L{-SPILL} {GROUND_FOOT} Z" fill="url(#jr-reflection)"/>
{land('url(#jr-reflection)')}
</g>
</g>
</g>
<g opacity="0.45" filter="url(#jr-soften)">
<g transform="translate(0 {f(2 * (BOAT_Y + 6))}) scale(1 -1)">{boat_reflected}</g>
</g>
{sun_glint}
{sailboat(3240, LAKE_TOP + 16, 0.9)}
{sailboat(6900, LAKE_TOP + 14, 0.7)}
{boat_shape}
<defs>
<path id="jr-m1" d="{m1_ground}" fill-rule="evenodd"/>
<clipPath id="jr-pine-a-clip" clipPathUnits="userSpaceOnUse"><path d="M{' L'.join(f'{x} {y}' for x, y in PINES['a']['clip'])} Z"/></clipPath>
<clipPath id="jr-pine-b-clip" clipPathUnits="userSpaceOnUse"><path d="M{' L'.join(f'{x} {y}' for x, y in PINES['b']['clip'])} Z"/></clipPath>
<g id="jr-pine-a"><use href="#jr-m1" clip-path="url(#jr-pine-a-clip)"/></g>
<g id="jr-pine-b"><use href="#jr-m1" clip-path="url(#jr-pine-b-clip)"/></g>
<!-- Mountain1's lake filter: a soft white inner shadow, then a slight blur -->
<!-- The lake and its reflection run SPILL units past each end, so the filter's inner shadow,
     which lightens the shape's left and right edges, falls far outside; then they are cut
     at EXTRA / 2, inside the overlap with Mountain1, where both reflect the same land. -->
<clipPath id="jr-lake-clip" clipPathUnits="userSpaceOnUse"><rect x="{-EXTRA // 2}" y="{LAKE_TOP - 2}" width="{TOTAL + EXTRA}" height="{H}"/></clipPath>
<filter id="jr-lake" x="{-SPILL - 6}" y="475" width="{TOTAL + 2 * SPILL + 12}" height="382" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="69"/>
<feGaussianBlur stdDeviation="27.5"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow"/>
<feGaussianBlur stdDeviation="3"/>
</filter>
<filter id="jr-soften" x="{BOAT_X - 260}" y="{LAKE_TOP}" width="520" height="160" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur stdDeviation="3"/>
</filter>
<filter id="jr-glow" x="{SUN_X - 200}" y="{LAKE_TOP - 10}" width="400" height="240" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur stdDeviation="5"/>
</filter>
<linearGradient id="jr-ink" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
<stop/>
<stop offset="1" stop-color="#8A8A8A"/>
</linearGradient>
<!-- Mountain1's reflection gradient (white 0.34 at y' = 802 to #5F5F5F at y' = 481), given
     in the coordinates before the flip: y' = 802 is y = 0, y' = 481 is y = 511.7 -->
<linearGradient id="jr-reflection" x1="0" y1="0" x2="0" y2="511.7" gradientUnits="userSpaceOnUse">
<stop stop-color="white" stop-opacity="0.34"/>
<stop offset="1" stop-color="#5F5F5F"/>
</linearGradient>
<linearGradient id="jr-boat-reflection" x1="0" y1="{BOAT_Y - 60}" x2="0" y2="{BOAT_Y + 20}" gradientUnits="userSpaceOnUse">
<stop stop-color="white" stop-opacity="0.34"/>
<stop offset="1" stop-color="#5F5F5F"/>
</linearGradient>
<linearGradient id="jr-far" x1="0" y1="{LAKE_TOP - 50}" x2="0" y2="{LAKE_TOP}" gradientUnits="userSpaceOnUse">
<stop stop-color="#A6A6A6"/>
<stop offset="1" stop-color="#ECECEC"/>
</linearGradient>
</defs>
</svg>
'''
pathlib.Path(sys.argv[1]).write_text(svg)
print(len(svg), 'bytes')
