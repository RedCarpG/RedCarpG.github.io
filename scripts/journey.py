"""Draws src/assets/svg/Journey.svg, the foreground the home page's works travel along.

Run: python3 scripts/journey.py src/assets/svg/Journey.svg

It is one continuous landscape four screens wide (4 x 1920 units, 808 high), in the
coordinates of Mountain1.svg, so it can slide in right after Mountain1 and out again
before it: it starts at y = 236, where Mountain1 ends on the right, and ends at y = 93
going down, where Mountain1 begins on the left. Only about y < 440 is on screen when
the layer rests where the home page puts it.

It follows how Mountain1.svg is drawn: filled shapes only, the same ground gradient,
and water as white with a blurred grey reflection. The pines are Mountain1's own pines,
cut out of its path with a clip, not redrawn.

Layers, back to front: a far shore and the water run the whole length, behind the near
ground, and show only where the near ground dips out of the frame. So nothing starts or
stops with a straight edge.

  screen 1  a pavilion on a crag       (the agent skills)
  screen 2  open water, the sun in it  (ChroniQ)
  screen 3  a moon bridge              (Lost Viking)
  screen 4  a boatman, then the rise   (the design work)
"""
import math, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
W, H = 1920, 808
TOTAL = 4 * W
WATER = 296        # the water line
BOTTOM = 1000      # shapes close below the frame; the layer is never seen this low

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

def silhouette(points):
    (x0, y0), (xn, _) = points[0], points[-1]
    return f"M{f(x0)} {BOTTOM} L{f(x0)} {f(y0)} {smooth(points)} L{f(xn)} {BOTTOM} Z"

# --- Mountain1's pines -------------------------------------------------------------------
m1 = (ROOT / 'src/assets/svg/Mountain1.svg').read_text()
m1_ground = re.findall(r'<path[^>]*?d="([^"]+)"', m1)[0]
# Outlines measured from Mountain1 rendered at 1920x808: the caps, then the trunk down to
# just inside the ground. Each pine is placed by the foot of its trunk.
PINES = {
    'a': {'clip': [(300, 50), (470, 50), (470, 146), (401, 146), (401, 234), (357, 234), (357, 146), (300, 146)], 'foot': (380, 228)},
    'b': {'clip': [(1695, 76), (1915, 76), (1915, 187), (1872, 187), (1872, 236), (1808, 236), (1808, 187), (1695, 187)], 'foot': (1845, 232)},
}

def pine(kind, x, y, s=1.0, fill='url(#jr-ink)', flip=False):
    """Mountain1's pine `kind`, its trunk's foot at (x, y), scaled by s. The foot sinks a few
    units into the ground so the bit of Mountain1's ground inside the cut-out is hidden."""
    fx, fy = PINES[kind]['foot']
    sx = -s if flip else s
    return f'<use href="#jr-pine-{kind}" fill="{fill}" transform="translate({f(x)} {f(y + 6 * s)}) scale({f(sx)} {f(s)}) translate({-fx} {-fy})"/>'

# --- the near ground ---------------------------------------------------------------------
DIP = 900  # below the frame: where the near ground dips, the water behind it shows
near = [
    # screen 1: from Mountain1's right edge, a low rise to a crag for the pavilion.
    # Both ends run 16 units past the strip, along Mountain1's own edge, so the two layers
    # overlap: edge to edge, their anti-aliasing left a hairline of light between them.
    (-16, 237), (0, 236), (140, 243), (420, 252), (720, 258), (980, 255), (1160, 244), (1290, 228),
    (1390, 214), (1480, 209), (1570, 210), (1650, 222), (1770, 246), (1920, 256),
    # screen 2: the bank drops away; open water
    (2060, 262), (2170, 284), (2250, 340), (2310, 520), (2370, DIP), (3650, DIP),
    (3720, 520), (3790, 330), (3880, 270),
    # screen 3: a bank, the gap the moon bridge spans, another bank
    (4040, 256), (4380, 250), (4700, 254), (4900, 258), (4990, 286), (5050, 420),
    (5100, DIP), (5430, DIP), (5480, 420), (5540, 286), (5620, 258), (5760, 262),
    # screen 4: open water with the boat, then the ground climbs over a crest and comes
    # down to y = 93, where Mountain1 picks it up
    (5860, 290), (5930, 380), (5990, DIP), (6980, DIP), (7040, 420), (7100, 300),
    (7200, 228), (7330, 160), (7450, 96), (7540, 54), (7600, 44), (7645, 58), (7680, 93), (7688, 100), (7696, 107),
]

def ground_at(x):
    for (x0, y0), (x1, y1) in zip(near, near[1:]):
        if x0 <= x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return near[-1][1]

# --- the far shore -----------------------------------------------------------------------
far = []
for i in range(41):
    x = TOTAL * i / 40
    far.append((x, WATER - 20 - 9 * math.sin(i * 0.9) - 6 * math.sin(i * 2.3 + 1)))
far_shore = f"M0 {WATER + 2} L0 {f(far[0][1])} {smooth(far)} L{TOTAL} {WATER + 2} Z"
far_pines = [pine('a', x, ground_far, 0.2, fill='#9A9A9A') for x, ground_far in
             [(2620, WATER - 26), (3080, WATER - 19), (6420, WATER - 27), (6760, WATER - 22)]]

# --- the pavilion ------------------------------------------------------------------------
def pavilion(x, y, s=1.0):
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
    return f'<path d="{" ".join(p)}" fill="url(#jr-ink)"/>'

# --- the moon bridge ---------------------------------------------------------------------
# Everything is derived from one deck curve, so the railing follows the bridge exactly.
BX, BR, BASE, RISE, ARCH = 5265, 330, 258, 160, 166

def deck(x):
    u = (x - BX) / BR
    return BASE - RISE * max(0.0, math.cos(math.pi / 2 * u)) ** 1.3

def sample(x0, x1, n):
    return [x0 + (x1 - x0) * i / n for i in range(n + 1)]

def bridge():
    xs = sample(BX - BR, BX + BR, 80)
    top = ' '.join(f"L{f(x)} {f(deck(x))}" for x in xs)
    body = f"M{f(BX - BR)} {WATER} {top} L{f(BX + BR)} {WATER} Z M{f(BX - ARCH)} {WATER} A{ARCH} {ARCH} 0 0 1 {f(BX + ARCH)} {WATER} Z"
    rail_xs = sample(BX - BR + 40, BX + BR - 40, 70)
    rail = (' '.join(('M' if i == 0 else 'L') + f"{f(x)} {f(deck(x) - 30)}" for i, x in enumerate(rail_xs)) + ' ' +
            ' '.join(f"L{f(x)} {f(deck(x) - 24)}" for x in reversed(rail_xs)) + ' Z')
    posts = ' '.join(
        f"M{f(x - 3)} {f(deck(x) + 2)} L{f(x + 3)} {f(deck(x) + 2)} L{f(x + 3)} {f(deck(x) - 34)} L{f(x - 3)} {f(deck(x) - 34)} Z"
        for x in sample(BX - BR + 40, BX + BR - 40, 12))
    return f'<path d="{body}" fill="url(#jr-ink)" fill-rule="evenodd"/><path d="{rail} {posts}" fill="url(#jr-ink)"/>'

# --- the boat ----------------------------------------------------------------------------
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
    return f'<path d="{hull} {canopy} {figure} {pole}" fill="url(#jr-ink)"/>', f'<path d="{hull} {canopy}"/>'

BOAT_X, BOAT_Y, BOAT_S = 6320, WATER + 38, 1.3
boat_shape, boat_reflected = boat(BOAT_X, BOAT_Y, BOAT_S)

def mirrored(content, axis):
    return f'<g transform="translate(0 {f(2 * axis)}) scale(1 -1)">{content}</g>'

# The sun stands at 30vw right of centre; on screen 2 that is x = 1920 + 1536.
SUN_X = 1920 + 1536
# A column of soft red light under the sun, narrowing and fading with depth.
sun_glint = '<g filter="url(#jr-glow)">' + ' '.join(
    f'<ellipse cx="{SUN_X}" cy="{f(WATER + 8 + i * 11)}" rx="{f(118 - i * 7.5)}" ry="6" fill="#F87171" fill-opacity="{f(0.42 - i * 0.026)}"/>'
    for i in range(15)) + '</g>'

svg = f'''<svg width="{TOTAL}" height="{H}" viewBox="0 0 {TOTAL} {H}" fill="none" xmlns="http://www.w3.org/2000/svg">
<!-- Generated by scripts/journey.py. Foreground for the works on the home page, in the coordinates and style of Mountain1.svg; its pines are Mountain1's own. -->
<path d="{far_shore}" fill="url(#jr-far)"/>
{''.join(far_pines)}
<rect x="0" y="{WATER}" width="{TOTAL}" height="{BOTTOM - WATER}" fill="white"/>
<g clip-path="url(#jr-below-water)" filter="url(#jr-soften)">
<g opacity="0.45">{mirrored(f'<path d="{far_shore}" fill="url(#jr-far)"/>', WATER)}</g>
{mirrored(f'<path d="{silhouette(near)}" fill="url(#jr-reflection)"/>' + bridge().replace('url(#jr-ink)', 'url(#jr-reflection)'), WATER)}
<g opacity="0.5">{mirrored(boat_reflected.replace('<path ', '<path fill="url(#jr-reflection)" '), BOAT_Y + 4)}</g>
{sun_glint}
</g>
<path d="{silhouette(near)}" fill="url(#jr-ink)"/>
{pine('a', 420, ground_at(420), 0.62)}
{pine('a', 1350, ground_at(1350), 0.82, flip=True)}
{pavilion(1488, ground_at(1488), 1.15)}
{pine('b', 4300, ground_at(4300), 0.92)}
{pine('a', 4560, ground_at(4560), 0.55)}
{bridge()}
{boat_shape}
{pine('b', 7400, ground_at(7400), 0.95)}
<defs>
<path id="jr-m1" d="{m1_ground}" fill-rule="evenodd"/>
<clipPath id="jr-pine-a-clip" clipPathUnits="userSpaceOnUse"><path d="M{' L'.join(f'{x} {y}' for x, y in PINES['a']['clip'])} Z"/></clipPath>
<clipPath id="jr-pine-b-clip" clipPathUnits="userSpaceOnUse"><path d="M{' L'.join(f'{x} {y}' for x, y in PINES['b']['clip'])} Z"/></clipPath>
<g id="jr-pine-a"><use href="#jr-m1" clip-path="url(#jr-pine-a-clip)"/></g>
<g id="jr-pine-b"><use href="#jr-m1" clip-path="url(#jr-pine-b-clip)"/></g>
<clipPath id="jr-below-water" clipPathUnits="userSpaceOnUse"><rect x="0" y="{WATER}" width="{TOTAL}" height="{BOTTOM - WATER}"/></clipPath>
<filter id="jr-soften" x="0" y="{WATER - 10}" width="{TOTAL}" height="{BOTTOM - WATER + 20}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur stdDeviation="3"/>
</filter>
<filter id="jr-glow" x="{SUN_X - 200}" y="{WATER - 10}" width="400" height="240" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur stdDeviation="5"/>
</filter>
<linearGradient id="jr-ink" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
<stop/>
<stop offset="1" stop-color="#8A8A8A"/>
</linearGradient>
<linearGradient id="jr-reflection" x1="0" y1="{WATER}" x2="0" y2="{WATER - 320}" gradientUnits="userSpaceOnUse">
<stop stop-color="#5F5F5F"/>
<stop offset="1" stop-color="white" stop-opacity="0.34"/>
</linearGradient>
<linearGradient id="jr-far" x1="0" y1="{WATER - 40}" x2="0" y2="{WATER}" gradientUnits="userSpaceOnUse">
<stop stop-color="#999999"/>
<stop offset="1" stop-color="#D9D9D9"/>
</linearGradient>
</defs>
</svg>
'''
pathlib.Path(sys.argv[1]).write_text(svg)
print(len(svg), 'bytes')
