"""Check source manifest, rebuild each desk, and run its independent tests."""
from pathlib import Path
from html.parser import HTMLParser
import hashlib,json,subprocess,sys
ROOT=Path(__file__).resolve().parent
GROUPS=['unfair-stamp-trial','other-crate','missing-ledgers','postcard-bells']
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def verify():
    inv=json.loads((ROOT/'checksums.json').read_text())
    # Check every desk source, not repository metadata or release ZIPs beside them.
    paths={'README.md','index.html','verify.py'}
    for group in GROUPS:
        paths.update(f.relative_to(ROOT).as_posix() for f in (ROOT/group).rglob('*') if f.is_file())
    assert set(inv)==paths, 'Manifest coverage'
    for name,info in inv.items():
        f=ROOT/name
        assert f.is_file() and f.stat().st_size==info['bytes'] and sha(f)==info['sha256'],name
    return len(inv)
class Links(HTMLParser):
    def __init__(self):super().__init__();self.links=[]
    def handle_starttag(self,t,a):
        d=dict(a)
        for k in ("src","poster","srcset"):
            assert not d.get(k), (t,k,d.get(k))
        if t=='a' and "href" in d:self.links.append(d['href'])
        if t in ('audio','video','iframe'):raise AssertionError(t)
def main():
    n=verify();print('Verified original files:',n)
    for g in GROUPS:
        d=ROOT/g
        subprocess.run([sys.executable,'oracle.py'],cwd=d,check=True)
        subprocess.run([sys.executable,'build.py'],cwd=d,check=True)
        subprocess.run(['node','test.js'],cwd=d,check=True)
    assert verify()==n
    q=Links();q.feed((ROOT/'index.html').read_text());assert set(q.links)=={f'{g}/desk.html' for g in GROUPS}
    for name in q.links:
        d=Links();d.feed((ROOT/name).read_text());assert not d.links
    print('All four independent rebuilds, manifests, and offline entrypoints verified.')
if __name__=='__main__':main()
