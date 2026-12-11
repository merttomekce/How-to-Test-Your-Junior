"""Rebuild the original HUD typeface with Python and fontTools. No runtime dependency."""
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

# Seven rows, five bits per row. Lowercase descenders occupy two more rows.
rows = """
A 14 17 17 31 17 17 17
B 30 17 17 30 17 17 30
C 15 16 16 16 16 16 15
D 30 17 17 17 17 17 30
E 31 16 16 30 16 16 31
F 31 16 16 30 16 16 16
G 15 16 16 23 17 17 15
H 17 17 17 31 17 17 17
I 7 2 2 2 2 2 7
J 7 1 1 1 1 17 14
K 17 18 20 24 20 18 17
L 16 16 16 16 16 16 31
M 17 27 21 21 17 17 17
N 17 25 25 21 19 19 17
O 14 17 17 17 17 17 14
P 30 17 17 30 16 16 16
Q 14 17 17 17 21 18 13
R 30 17 17 30 20 18 17
S 15 16 16 14 1 1 30
T 31 4 4 4 4 4 4
U 17 17 17 17 17 17 14
V 17 17 17 17 17 10 4
W 17 17 17 21 21 27 17
X 17 17 10 4 10 17 17
Y 17 17 10 4 4 4 4
Z 31 1 2 4 8 16 31
a 0 0 14 1 15 17 15
b 16 16 30 17 17 17 30
c 0 0 7 8 8 8 7
d 1 1 15 17 17 17 15
e 0 0 14 17 31 16 15
f 3 4 15 4 4 4 4
g 0 0 15 17 17 17 15 1 14
h 16 16 30 17 17 17 17
i 1 0 1 1 1 1 1
j 1 0 1 1 1 1 1 1 6
k 8 8 9 10 12 10 9
l 2 2 2 2 2 2 1
m 0 0 26 21 21 21 21
n 0 0 30 17 17 17 17
o 0 0 14 17 17 17 14
p 0 0 30 17 17 17 30 16 16
q 0 0 15 17 17 17 15 1 1
r 0 0 11 12 8 8 8
s 0 0 15 16 14 1 30
t 4 4 15 4 4 4 3
u 0 0 17 17 17 17 15
v 0 0 17 17 17 10 4
w 0 0 17 17 21 21 10
x 0 0 17 10 4 10 17
y 0 0 17 17 17 17 15 1 14
z 0 0 31 2 4 8 31
0 14 17 19 21 25 17 14
1 2 6 2 2 2 2 7
2 14 17 1 6 8 16 31
3 30 1 1 14 1 1 30
4 2 6 10 18 31 2 2
5 31 16 30 1 1 17 14
6 14 16 16 30 17 17 14
7 31 1 2 4 8 8 8
8 14 17 17 14 17 17 14
9 14 17 17 15 1 1 14
! 1 1 1 1 1 0 1
? 14 17 1 6 4 0 4
& 12 18 20 8 21 18 13
' 1 1
- 0 0 0 7
. 0 0 0 0 0 0 1
: 0 0 1 0 0 1
/ 1 1 2 4 8 16 16
+ 0 4 4 31 4 4
"""
glyphs, metrics, cmap = {}, {}, {}
for row in ['.notdef 0', 'space 0', *rows.strip().splitlines()]:
    char, *data = row.split()
    bits = list(map(int, data))
    name = char
    if char != '.notdef':
        code = 32 if char == 'space' else ord(char)
        name = 'uni%04X' % code
        cmap[code] = name
    width = max(bits).bit_length() or 2
    pen = TTGlyphPen(None)
    for j, mask in enumerate(bits):
        for i in range(width):
            if mask & (1 << (width - i - 1)):
                x, y = i * 100, (6 - j) * 100
                pen.moveTo((x, y))
                pen.lineTo((x, y + 100))
                pen.lineTo((x + 100, y + 100))
                pen.lineTo((x + 100, y))
                pen.closePath()
    glyphs[name] = pen.glyph()
    metrics[name] = ((width + 1) * 100, 0)

font = FontBuilder(1000, isTTF=True)
font.setupGlyphOrder(list(glyphs))
font.setupCharacterMap(cmap)
font.setupGlyf(glyphs)
font.setupHorizontalMetrics(metrics)
font.setupHorizontalHeader(ascent=800, descent=-200)
font.setupNameTable(dict(familyName="Popstar", styleName="Regular"))
font.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800, usWinDescent=200)
font.setupPost()
font.save(Path(__file__).with_name('popstar.ttf'))
