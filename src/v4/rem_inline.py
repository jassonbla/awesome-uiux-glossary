"""Convert inline `font-size:Npx` in generated demo JS to rem so text follows the user's browser font size.

Runs last on src/v4/gen (after the language patches, which match exact strings).
Only literal numbers are converted; template expressions such as `font-size:${x}px`
and canvas font strings are left alone.
"""
import glob, os, re

GEN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen')
PAT = re.compile(r'(font-size:\s*)([0-9]*\.?[0-9]+)px')

def rem(m):
    s = ('%.4f' % (float(m.group(2)) / 16)).rstrip('0').rstrip('.')
    return m.group(1) + s + 'rem'

total = 0
for f in sorted(glob.glob(os.path.join(GEN, '*.js'))):
    t = open(f, encoding='utf-8').read()
    t2, n = PAT.subn(rem, t)
    if n:
        open(f, 'w', encoding='utf-8').write(t2)
        total += n
print('rem_inline: converted %d inline font sizes' % total)
