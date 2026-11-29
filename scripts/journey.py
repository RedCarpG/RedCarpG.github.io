"""Draws Journey.svg: four 1920x808 segments of foreground in the style of Mountain1.svg.

Same coordinate system and ground gradient as Mountain1.svg, so the strip can slide in
right after it and the colours match at the joins:
  segment 1 starts at y=236, where Mountain1 ends on the right;
  segment 4 ends at y=93, where Mountain1 starts on the left.
Only about y < 440 is on screen when the layer rests where the home page puts it,
so nothing is drawn above y = 0 either: the pavilion's finial just reaches it.

Run: python3 scripts/journey.py src/assets/svg/Journey.svg
"""
import math, sys

W, H = 1920, 808
out = []

def f(v): return f"{v:.1f}".rstrip('0').rstrip('.')

def smooth(points, tension=0.5):
    """Catmull-Rom through points, as cubic Bezier segments (no initial M)."""
    d = []
    for i in range(len(points) - 1):
        p0 = points[i - 1] if i > 0 else points[i]
        p1, p2 = points[i], points[i + 1]
        p3 = points[i + 2] if i + 2 < len(points) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) * tension / 3, p1[1] + (p2[1] - p0[1]) * tension / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * tension / 3, p2[1] - (p3[1] - p1[1]) * tension / 3)
        d.append(f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}")
    return ' '.join(d)

def ground(points, bottom=H):
    """A filled silhouette under a profile line."""
    (x0, y0), (xn, _) = points[0], points[-1]
    return f'<path d="M{f(x0)} {bottom} L{f(x0)} {f(y0)} {smooth(points)} L{f(xn)} {bottom} Z" fill="url(#ink)"/>'

def dome(cx, cy, w, h):
    return f"M{f(cx - w/2)} {f(cy)} A{f(w/2)} {f(h)} 0 0 1 {f(cx + w/2)} {f(cy)} Z"

def pine(x, y, s=1.0, lean=0.0, flip=False):
    """A pine like the ones in Mountain1.svg: a bent trunk and flat-bottomed domes."""
    k = -1 if flip else 1
    top = (x + lean * 60 * s * k, y - 150 * s)
    trunk = (f"M{f(x - 7*s)} {f(y)} C{f(x - 9*s)} {f(y - 50*s)} {f(top[0] - 10*s)} {f(y - 90*s)} {f(top[0] - 3*s)} {f(top[1])} "
             f"L{f(top[0] + 3*s)} {f(top[1])} C{f(top[0] - 2*s)} {f(y - 90*s)} {f(x + 7*s)} {f(y - 50*s)} {f(x + 9*s)} {f(y)} Z")
    caps = []
    layers = [(0.0, 70, 40), (-0.22, 92, 30), (0.24, 86, 28), (-0.4, 110, 30), (0.38, 96, 26)]
    for i, (dx, w, h) in enumerate(layers):
        t = 1 - i * 0.17
        cx = x + (top[0] - x) * t + dx * 130 * s * k
        cy = y - 150 * s * t + 12 * s
        caps.append(dome(cx, cy, w * s, h * s))
    return f'<path d="{trunk} {" ".join(caps)}" fill="url(#ink)"/>'

def reeds(x0, x1, y, n=14, h=46, seed=3):
    d = []
    for i in range(n):
        x = x0 + (x1 - x0) * i / (n - 1)
        hh = h * (0.6 + 0.4 * math.sin(i * 1.7 + seed))
        bend = 10 * math.sin(i * 2.3 + seed)
        d.append(f"M{f(x)} {f(y)} Q{f(x + bend/2)} {f(y - hh/2)} {f(x + bend)} {f(y - hh)}")
    return f'<path d="{" ".join(d)}" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" fill="none"/>'

def ripples(spots, color="white", opacity=0.75, width=3):
    d = ' '.join(f"M{f(x - w/2)} {f(y)} L{f(x + w/2)} {f(y)}" for x, y, w in spots)
    return f'<path d="{d}" stroke="{color}" stroke-opacity="{opacity}" stroke-width="{width}" stroke-linecap="round"/>'

def segment(i, body):
    out.append(f'<g transform="translate({i * W} 0)">\n{body}\n</g>')

WATER = 296  # the river's surface, the far bank's foot

def river(x0, x1, left_edge=None, right_edge=None):
    """The water from the far bank down to the bottom, between x0 and x1."""
    pts = f"M{x0} {WATER} L{x1} {WATER} L{x1} {H} L{x0} {H} Z"
    return f'<path d="{pts}" fill="url(#water)"/>'

def far_bank(x0, x1, seed=0):
    pts = []
    n = 9
    for i in range(n):
        x = x0 + (x1 - x0) * i / (n - 1)
        pts.append((x, WATER - 18 - 10 * math.sin(i * 1.3 + seed) - 6 * math.sin(i * 3.1 + seed)))
    pts[0] = (x0, pts[0][1]); pts[-1] = (x1, pts[-1][1])
    return f'<path d="M{x0} {WATER + 4} L{f(pts[0][0])} {f(pts[0][1])} {smooth(pts)} L{x1} {WATER + 4} Z" fill="url(#bank)"/>'

# 1. A pavilion on a crag ---------------------------------------------------------------
def pavilion(x, y, s=1.0):
    p = []
    p.append(f"M{f(x - 78*s)} {f(y)} L{f(x + 78*s)} {f(y)} L{f(x + 70*s)} {f(y - 12*s)} L{f(x - 70*s)} {f(y - 12*s)} Z")  # platform
    for px in (-58, -20, 20, 58):
        p.append(f"M{f(x + (px - 3.5)*s)} {f(y - 12*s)} L{f(x + (px + 3.5)*s)} {f(y - 12*s)} L{f(x + (px + 3)*s)} {f(y - 74*s)} L{f(x + (px - 3)*s)} {f(y - 74*s)} Z")
    p.append(f"M{f(x - 62*s)} {f(y - 34*s)} L{f(x + 62*s)} {f(y - 34*s)} L{f(x + 62*s)} {f(y - 40*s)} L{f(x - 62*s)} {f(y - 40*s)} Z")  # railing
    # roof: upturned eaves, concave slopes, a finial
    p.append(
        f"M{f(x - 112*s)} {f(y - 98*s)} Q{f(x - 92*s)} {f(y - 80*s)} {f(x - 70*s)} {f(y - 78*s)} L{f(x + 70*s)} {f(y - 78*s)} "
        f"Q{f(x + 92*s)} {f(y - 80*s)} {f(x + 112*s)} {f(y - 98*s)} Q{f(x + 74*s)} {f(y - 96*s)} {f(x + 52*s)} {f(y - 110*s)} "
        f"Q{f(x + 22*s)} {f(y - 128*s)} {f(x + 6*s)} {f(y - 152*s)} L{f(x + 3*s)} {f(y - 176*s)} L{f(x - 3*s)} {f(y - 176*s)} "
        f"L{f(x - 6*s)} {f(y - 152*s)} Q{f(x - 22*s)} {f(y - 128*s)} {f(x - 52*s)} {f(y - 110*s)} Q{f(x - 74*s)} {f(y - 96*s)} {f(x - 112*s)} {f(y - 98*s)} Z")
    p.append(f"M{f(x - 4*s)} {f(y - 176*s)} A{f(5*s)} {f(5*s)} 0 1 1 {f(x + 4*s)} {f(y - 176*s)} Z")
    return f'<path d="{" ".join(p)}" fill="url(#ink)"/>'

seg1 = [
    ground([(0, 236), (180, 252), (420, 262), (640, 300), (860, 322), (1040, 318), (1180, 286),
            (1290, 252), (1360, 224), (1420, 213), (1530, 212), (1600, 224), (1660, 256), (1760, 284), (1920, 300)]),
    pine(1330, 240, 0.8, lean=-0.7),
    pine(300, 258, 0.55, lean=0.3),
    pavilion(1478, 213, 1.2),
]
segment(0, '\n'.join(seg1))

# 2. A river with the sun's reflection -----------------------------------------------------
seg2 = [
    ground([(0, 300), (160, 290), (300, 302), (420, 330)]) ,
    far_bank(380, 1920, seed=1),
    river(380, 1920),
    # near bank on the left, curving down into the water
    f'<path d="M0 {H} L0 300 {smooth([(0, 300), (160, 290), (300, 302), (420, 330), (520, 420), (560, 520), (600, H)])} Z" fill="url(#ink)"/>',
    reeds(330, 520, 360, n=12, h=58, seed=1),
    reeds(1700, 1840, WATER + 6, n=8, h=30, seed=4),
    # the sun on the water, under where the sun stands in the sky
    ripples([(1540, 314, 130), (1530, 332, 100), (1548, 352, 76), (1538, 372, 52), (1545, 392, 32), (1540, 412, 18)], color="#F87171", opacity=0.55, width=6),
    ripples([(820, 350, 90), (1060, 380, 140), (1250, 420, 70), (700, 430, 60), (1760, 360, 80)]),
]
segment(1, '\n'.join(seg2))

# 3. A moon bridge, whose arch and reflection make a circle -------------------------------
def bridge(x, s=1.0):
    r = 150 * s          # the arch's opening
    top = WATER - r      # its crown
    deck = top - 26 * s
    ramp = 300 * s
    body = (f"M{f(x - ramp)} {WATER} C{f(x - ramp + 90*s)} {WATER} {f(x - 190*s)} {f(deck)} {f(x)} {f(deck)} "
            f"C{f(x + 190*s)} {f(deck)} {f(x + ramp - 90*s)} {WATER} {f(x + ramp)} {WATER} Z "
            f"M{f(x - r)} {WATER} A{f(r)} {f(r)} 0 0 1 {f(x + r)} {WATER} Z")
    posts = ' '.join(
        f"M{f(x + t*ramp*0.62 - 2.5*s)} {f(deck - 4*s + abs(t)**2 * 90*s)} l{f(5*s)} 0 l0 {f(-24*s)} l{f(-5*s)} 0 Z"
        for t in [i / 6 - 1 for i in range(13)])
    rail = (f"M{f(x - ramp*0.62)} {f(deck + 86*s)} C{f(x - 150*s)} {f(deck - 26*s)} {f(x + 150*s)} {f(deck - 26*s)} {f(x + ramp*0.62)} {f(deck + 86*s)}")
    shape = f'<path d="{body} {posts}" fill="url(#ink)" fill-rule="evenodd"/>'
    railing = f'<path d="{rail}" stroke="url(#ink)" stroke-width="{f(5*s)}" fill="none"/>'
    mirrored = f'<g transform="translate(0 {2*WATER}) scale(1 -1)" opacity="0.28">{shape}</g>'
    return mirrored + shape + railing

def willow(x, y, s=1.0):
    trunk = (f"M{f(x - 12*s)} {f(y)} C{f(x - 8*s)} {f(y - 70*s)} {f(x + 20*s)} {f(y - 120*s)} {f(x + 8*s)} {f(y - 190*s)} "
             f"L{f(x + 18*s)} {f(y - 190*s)} C{f(x + 32*s)} {f(y - 120*s)} {f(x + 8*s)} {f(y - 70*s)} {f(x + 12*s)} {f(y)} Z")
    branches, strands = [], []
    for k, (dx, dy, reach) in enumerate([(-150, -40, 0), (-80, -70, 0), (70, -64, 0), (150, -30, 0), (0, -30, 0)]):
        ex, ey = x + 13*s + dx*s, y - 190*s + dy*s + 40*s
        branches.append(f"M{f(x + 13*s)} {f(y - 186*s)} Q{f(x + 13*s + dx*0.5*s)} {f(y - 200*s + dy*s)} {f(ex)} {f(ey)}")
        for t in range(9):
            u = t / 8
            bx = x + 13*s + dx*s*u
            by = y - 190*s + (dy*s) * (1 - (2*u - 1)**2) + 40*s*u
            length = (90 + 70 * math.sin(t * 1.9 + k)) * s
            strands.append(f"M{f(bx)} {f(by)} q{f(4*s)} {f(length*0.5)} {f(-3*s)} {f(length)}")
    return (f'<path d="{trunk}" fill="url(#ink)"/>'
            f'<path d="{" ".join(branches)}" stroke="url(#ink)" stroke-width="{f(5*s)}" stroke-linecap="round" fill="none"/>'
            f'<path d="{" ".join(strands)}" stroke="url(#ink)" stroke-width="{f(2.6*s)}" stroke-linecap="round" fill="none"/>')

seg3 = [
    far_bank(0, 1920, seed=3),
    river(0, 1920),
    bridge(1380, 0.95),
    willow(300, WATER - 10, 1.05),
    reeds(60, 200, WATER + 4, n=9, h=34, seed=2),
    ripples([(620, 352, 110), (840, 392, 70), (980, 340, 90), (420, 410, 120), (1800, 372, 70)]),
]
segment(2, '\n'.join(seg3))

# 4. A boat, then the ground rising to meet Mountain1 again -------------------------------
def boat(x, y, s=1.0):
    hull = (f"M{f(x - 150*s)} {f(y - 14*s)} C{f(x - 90*s)} {f(y - 4*s)} {f(x + 90*s)} {f(y - 4*s)} {f(x + 160*s)} {f(y - 20*s)} "
            f"C{f(x + 120*s)} {f(y + 22*s)} {f(x - 110*s)} {f(y + 24*s)} {f(x - 150*s)} {f(y - 14*s)} Z")
    canopy = f"M{f(x - 80*s)} {f(y - 6*s)} C{f(x - 76*s)} {f(y - 58*s)} {f(x + 36*s)} {f(y - 58*s)} {f(x + 40*s)} {f(y - 6*s)} Z"
    fx = x + 92 * s
    figure = (f"M{f(fx - 16*s)} {f(y - 8*s)} L{f(fx - 9*s)} {f(y - 58*s)} L{f(fx + 9*s)} {f(y - 58*s)} L{f(fx + 16*s)} {f(y - 8*s)} Z "
              f"M{f(fx - 7*s)} {f(y - 66*s)} A{f(7*s)} {f(7*s)} 0 1 1 {f(fx + 7*s)} {f(y - 66*s)} A{f(7*s)} {f(7*s)} 0 1 1 {f(fx - 7*s)} {f(y - 66*s)} Z "
              f"M{f(fx - 26*s)} {f(y - 70*s)} L{f(fx)} {f(y - 88*s)} L{f(fx + 26*s)} {f(y - 70*s)} Z")
    pole = f"M{f(fx - 34*s)} {f(y - 96*s)} L{f(fx + 70*s)} {f(y + 40*s)}"
    wake = ripples([(x - 180*s, y + 10*s, 70*s), (x + 200*s, y + 6*s, 60*s), (x - 40*s, y + 34*s, 200*s), (x + 120*s, y + 52*s, 110*s)])
    mirrored = f'<g transform="translate(0 {f(2*(y + 4*s))}) scale(1 -1)" opacity="0.22"><path d="{hull} {canopy}" fill="url(#ink)"/></g>'
    return (mirrored + f'<path d="{hull} {canopy} {figure}" fill="url(#ink)"/>'
            f'<path d="{pole}" stroke="url(#ink)" stroke-width="{f(4*s)}" stroke-linecap="round"/>' + wake)

seg4 = [
    far_bank(0, 1300, seed=5),
    river(0, 1500),
    boat(560, 360, 1.35),
    ripples([(980, 342, 90), (1120, 392, 120), (260, 350, 80)]),
    # the river turns away and the ground rises to where Mountain1 begins (y=93 at its left edge)
    f'<path d="M1180 {H} {smooth([(1180, H), (1260, 420), (1330, 330), (1440, 282), (1560, 250), (1660, 196), (1760, 140), (1850, 104), (1920, 93)])} L1920 {H} Z" fill="url(#ink)"/>',
    pine(1800, 120, 0.9, lean=-0.4),
    reeds(1230, 1330, 360, n=8, h=40, seed=6),
]
segment(3, '\n'.join(seg4))

svg = f'''<svg width="{4*W}" height="{H}" viewBox="0 0 {4*W} {H}" fill="none" xmlns="http://www.w3.org/2000/svg">
<!-- Foreground for the works on the home page: a pavilion on a crag, a river, a moon bridge, a boat. Generated by a script; same ground gradient and coordinates as Mountain1.svg. -->
{chr(10).join(out)}
<defs>
<linearGradient id="ink" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
<stop/>
<stop offset="1" stop-color="#8A8A8A"/>
</linearGradient>
<linearGradient id="bank" x1="0" y1="280" x2="0" y2="330" gradientUnits="userSpaceOnUse">
<stop stop-color="#6E6E6E"/>
<stop offset="1" stop-color="#9A9A9A"/>
</linearGradient>
<linearGradient id="water" x1="0" y1="{WATER}" x2="0" y2="520" gradientUnits="userSpaceOnUse">
<stop stop-color="#C9C9C9"/>
<stop offset="1" stop-color="#F4F4F4"/>
</linearGradient>
</defs>
</svg>
'''
open(sys.argv[1], 'w').write(svg)
print(len(svg), 'bytes')
