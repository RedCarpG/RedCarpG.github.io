"""Draws src/assets/svg/NearBank.svg: the near bank, at the very bottom of the screen while the
home page's works are on show. It is the bank on our side of the lake, closest to the viewer:
darker than the rest and slightly out of focus.

Run: python3 scripts/nearbank.py src/assets/svg/NearBank.svg

Four screens wide, like Journey.svg, and panned with it. Each end is left empty for 300 units,
so it slides in and out with no edge showing. Filled shapes only: a low bank, reeds and grass as
tapering blades, rocks, and here and there a pine leaning in from below the frame.
"""
import math, sys, pathlib

W = 1920
TOTAL = 4 * W
H = 420
EMPTY = 300  # nothing within this distance of either end

def f(v): return f"{v:.1f}".rstrip('0').rstrip('.')

def smooth(points, tension=0.5):
    d = []
    for i in range(len(points) - 1):
        p0 = points[i - 1] if i > 0 else points[i]
        p1, p2 = points[i], points[i + 1]
        p3 = points[i + 2] if i + 2 < len(points) else p2
        c1 = (p1[0] + (p2[0] - p0[0]) * tension / 3, p1[1] + (p2[1] - p0[1]) * tension / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * tension / 3, p2[1] - (p3[1] - p1[1]) * tension / 3)
        d.append(f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}")
    return ' '.join(d)

def blade(x, y, h, lean, w):
    return (f"M{f(x - w/2)} {f(y)} C{f(x - w/2)} {f(y - h*0.45)} {f(x + lean*0.55 - w*0.25)} {f(y - h*0.8)} {f(x + lean)} {f(y - h)} "
            f"C{f(x + lean*0.55 + w*0.2)} {f(y - h*0.76)} {f(x + w/2)} {f(y - h*0.42)} {f(x + w/2)} {f(y)} Z")

# --- the bank: humps along the bottom, dipping out of the frame at both ends and in a few gaps
bank_pts = [(0, H + 40), (EMPTY - 60, H + 40), (EMPTY + 60, 372)]
x = EMPTY + 60
i = 0
while x < TOTAL - EMPTY - 60:
    x += 170 + 60 * math.sin(i * 1.7)
    y = 360 + 26 * math.sin(i * 0.9) + 14 * math.sin(i * 2.6 + 1)
    # three dips below the frame, so the bank reads as several stretches of shore
    if i in (9, 21, 33):
        y = H + 30
    bank_pts.append((x, y))
    i += 1
bank_pts += [(TOTAL - EMPTY - 60, 372), (TOTAL - EMPTY + 60, H + 40), (TOTAL, H + 40)]

def bank_at(x):
    for (x0, y0), (x1, y1) in zip(bank_pts, bank_pts[1:]):
        if x0 <= x <= x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0)
    return H + 40

bank = f"M0 {H + 60} L0 {f(bank_pts[0][1])} {smooth(bank_pts)} L{TOTAL} {H + 60} Z"

parts = []

def reeds(x, s=1.0, seed=0):
    y = bank_at(x) + 6
    if y > H:
        return
    for i in range(13):
        t = i / 12 - 0.5
        h = (120 + 110 * math.sin(i * 1.9 + seed) ** 2) * s
        parts.append(blade(x + t * 90 * s, y, h, (t * 70 + 16 * math.sin(i * 2.7 + seed)) * s, 9 * s))
    for dx, h in ((-14, 270), (10, 240), (30, 205)):
        sx, top = x + dx * s, y - h * s
        parts.append(blade(sx, y, h * s, 6 * s, 5 * s))
        parts.append(f"M{f(sx - 7*s)} {f(top + 44*s)} C{f(sx - 7*s)} {f(top + 4*s)} {f(sx + 7*s)} {f(top + 4*s)} {f(sx + 7*s)} {f(top + 44*s)} "
                     f"C{f(sx + 7*s)} {f(top + 54*s)} {f(sx - 7*s)} {f(top + 54*s)} {f(sx - 7*s)} {f(top + 44*s)} Z")

def grass(x, s=1.0, seed=0):
    y = bank_at(x) + 6
    if y > H:
        return
    for i in range(9):
        t = i / 8 - 0.5
        h = (34 + 30 * math.sin(i * 2.3 + seed) ** 2) * s
        parts.append(blade(x + t * 60 * s, y, h, t * 40 * s, 6 * s))

def rocks(x, s=1.0, seed=0):
    y = bank_at(x) + 8
    if y > H:
        return
    for k in range(3):
        w = (90 - k * 24 + 12 * math.sin(seed + k)) * s
        h = w * (0.5 + 0.1 * math.sin(seed * 2 + k))
        cx = x + (k * 64 - 64 + 10 * math.sin(seed + k * 3)) * s
        parts.append(f"M{f(cx - w/2)} {f(y)} C{f(cx - w/2)} {f(y - h)} {f(cx + w/2)} {f(y - h*1.1)} {f(cx + w/2)} {f(y)} Z")

def leaning_pine(x, s=1.0, flip=False):
    """A pine leaning in from below the frame, in the manner of Mountain1's: a bent trunk and
    flat-bottomed domes."""
    k = -1 if flip else 1
    y = H + 20
    tx, ty = x + k * 150 * s, y - 300 * s
    trunk = (f"M{f(x - 16*s)} {f(y)} C{f(x - 10*s)} {f(y - 140*s)} {f(tx - k*70*s)} {f(ty + 90*s)} {f(tx - 6*s)} {f(ty)} "
             f"L{f(tx + 8*s)} {f(ty)} C{f(tx - k*56*s)} {f(ty + 100*s)} {f(x + 14*s)} {f(y - 130*s)} {f(x + 18*s)} {f(y)} Z")
    parts.append(trunk)
    for dx, dy, w, h in ((0, 6, 150, 46), (-k * 70, 46, 130, 36), (k * 66, 40, 140, 40), (-k * 20, -34, 110, 40)):
        cx, cy = tx + dx * s, ty + dy * s
        parts.append(f"M{f(cx - w*s/2)} {f(cy)} A{f(w*s/2)} {f(h*s)} 0 0 1 {f(cx + w*s/2)} {f(cy)} Z")

# Each screen gets a different mix; the works sit in the upper part, so nothing tall stands
# near the middle of a screen where a frame or its text is.
for scr in range(4):
    o = scr * W
    grass(o + 420, 1.0, scr)
    rocks(o + 640, 0.9, scr + 1)
    grass(o + 900, 0.8, scr + 2)
    grass(o + 1180, 1.1, scr + 3)
    rocks(o + 1500, 0.75, scr + 4)
    grass(o + 1760, 0.9, scr + 5)
reeds(560, 1.0, 1); reeds(1620, 0.9, 2)
reeds(2240, 1.0, 3); reeds(3420, 1.05, 4)
reeds(4180, 0.95, 5); reeds(5600, 1.0, 6)
reeds(6100, 0.9, 7); reeds(7240, 1.0, 8)
leaning_pine(3780, 0.9, flip=True)
leaning_pine(5900, 0.85)

svg = f'''<svg width="{TOTAL}" height="{H}" viewBox="0 0 {TOTAL} {H}" fill="none" xmlns="http://www.w3.org/2000/svg">
<!-- Generated by scripts/nearbank.py. The near bank: the closest layer, at the bottom of the screen while the works are on show. -->
<g filter="url(#nb-focus)">
<path d="{bank}" fill="url(#nb-ink)"/>
<path d="{" ".join(parts)}" fill="url(#nb-ink)"/>
</g>
<defs>
<!-- Slightly out of focus, as the nearest thing in a photograph focused on the middle distance -->
<filter id="nb-focus" x="0" y="0" width="{TOTAL}" height="{H + 80}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feGaussianBlur stdDeviation="3.5"/>
</filter>
<linearGradient id="nb-ink" x1="0" y1="80" x2="0" y2="{H}" gradientUnits="userSpaceOnUse">
<stop stop-color="#0E0E0E"/>
<stop offset="1" stop-color="#2E2E2E"/>
</linearGradient>
</defs>
</svg>
'''
pathlib.Path(sys.argv[1]).write_text(svg)
print(len(svg), 'bytes')
