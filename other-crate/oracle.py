"""Independent enumeration by combinations / set exclusion."""
import json,itertools
from pathlib import Path
cost=[6,6,4,4,3,2]; score=[9,9,6,6,5,2]
def totals(sub):return sum(cost[i] for i in sub),sum(score[i] for i in sub)
def mask(sub):return sum(2**i for i in sub)
sets=[frozenset(c) for n in range(7) for c in itertools.combinations(range(6),n)]
data=[]
for cap in range(26):
    feasible=[s for s in sets if totals(s)[0]<=cap]
    top=max(totals(s)[1] for s in feasible)
    best=sorted(mask(s) for s in feasible if totals(s)[1]==top)
    for selected in sorted(sets,key=mask):
        m=mask(selected);c,v=totals(selected);others=[s for s in feasible if s!=selected]
        alt=max((totals(s)[1] for s in others),default=None)
        adds=[i for i in range(6) if i not in selected and c+cost[i]<=cap]
        add=max((score[i] for i in adds),default=None)
        data.append([cap,m,dict(selected=dict(mask=m,cost=c,score=v),valid=c<=cap,feasible=len(feasible),maximum=top,best=best,
          alternativeScore=alt,alternatives=sorted(mask(s) for s in others if totals(s)[1]==alt),regret=top-v if c<=cap else None,
          addScore=add,additions=[i for i in adds if score[i]==add])])
Path(__file__).with_name("oracle.json").write_text(json.dumps(data,separators=(",",":"))+"\n")
