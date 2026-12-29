"""Independent enumerator: count stamp outcomes individually, no pooled-rate formula."""
import json
from pathlib import Path
def batch(machine, thin):
    # each batch contains these exact ten observed results
    return list(map(int,{"A":("1111111110","1111110000"),"B":("1111111100","1111100000")}[machine][not thin]))
def row(machine,thin):
    choices=[True]*thin+[False]*(10-thin)
    paper=[(t,x) for t in choices for x in batch(machine,t)]
    groups=[{"n":len([x for k,x in paper if k==t]),"good":sum(x for k,x in paper if k==t)} for t in (True,False)]
    return dict(thin=groups[0],thick=groups[1],good=sum(x for _,x in paper))
rows=[]
for a in range(11):
    for b in range(11):
        A,B=row("A",a),row("B",b)
        rows.append([a,b,dict(A=A,B=B,winner="A" if A["good"]>B["good"] else "B" if A["good"]<B["good"] else "tie")])
Path(__file__).with_name("oracle.json").write_text(json.dumps(rows,separators=(",",":"))+"\n")
