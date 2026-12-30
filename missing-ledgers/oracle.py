"""Independent oracle: form actual missing binary records, deduplicate possible totals."""
import json,itertools
from pathlib import Path
N=12
groups=[]
for s in range(N+1):
 for f in range(N-s+1):
  fixed=[1]*s+[0]*f
  choices=sorted({sum(fixed+list(bits)) for bits in itertools.product((0,1),repeat=N-len(fixed))})
  groups.append((s,f,choices))
results=[]
totals={k:0 for k in ('A','B','tie','depends')}
for a,af,aset in groups:
 for b,bf,bset in groups:
  scores={'A':[],'B':[],'tie':[]}
  for x,y in itertools.product(aset,bset):
   scores['A' if x>y else 'B' if x<y else 'tie'].append([x,y])
  outcome=[k for k,v in scores.items() if v]
  kind=outcome[0] if len(outcome)==1 else 'depends'
  totals[kind]+=1
  results.append([a,af,b,bf,kind,[len(scores[k]) for k in scores],[v[0] if v else None for v in scores.values()]])
p=Path(__file__).parent
(p/'oracle.json').write_text(json.dumps(results,separators=(',',':'))+'\n')
print(len(groups),len(results),totals)
