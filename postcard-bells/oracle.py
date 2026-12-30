"""Count labeled postcard/decision events one at a time, then compare exact fractions."""
import json,itertools
from fractions import Fraction
from pathlib import Path
def count(stars,h,f):
 cards=[(i<stars,j<(h if i<stars else f)) for i in range(10) for j in range(10)]
 return [sum(k and l for k,l in cards),sum(not k and l for k,l in cards),sum(k and not l for k,l in cards),sum(not k and not l for k,l in cards)]
fixtures={(s,h,f):count(s,h,f) for s,h,f in itertools.product(range(11),repeat=3)}
rows=[];tally={}
for a,b,h,f in itertools.product(range(11),repeat=4):
 A,B=fixtures[a,h,f],fixtures[b,h,f]
 def ratio(r):
  return Fraction(r[0],r[0]+r[1]) if r[0]+r[1] else None
 x,y=ratio(A),ratio(B)
 k='undefined' if x is None or y is None else 'A' if x>y else 'B' if x<y else 'tie'
 tally[k]=tally.get(k,0)+1;rows.append([a,b,h,f,A,B,k])
Path(__file__).with_name('oracle.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
print(len(fixtures),len(rows),tally)
