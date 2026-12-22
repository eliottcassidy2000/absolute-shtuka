from array import array
from pathlib import Path
from hashlib import sha256
def loadint(w):
 a=array('I');a.frombytes(Path(f'/tmp/shannon_apex_bad{w}.bin').read_bytes());return list(a)
def mul(a,b):
 r=0
 while b:
  if b&1:r^=a
  a<<=1;b>>=1
 return r
K=54;w=56;A=1+sum(1<<k for k in range(3,w));mask=(1<<w)-1
G=[1,A,mul(A,A)&mask]
for l in range(3,K):G.append((mul(A^2,G[-1])^mul(A<<1,G[-2])^(G[-3]<<3))&mask)
D=[1,2,4]
for i in range(3,230):D.append((D[-1]<<1)^D[-1]^(D[-2]<<1)^D[-3])
count=0
for T in [120,190]:
 for l in range(K):
  for i in range(53):
   s=T-i
   P=mul(D[l],D[s-l]);v=0
   for k in range(s,T-53,-1):
    if (P>>k)&1:P^=D[k];v|=1<<(T-k)
   assert v==((G[l]<<i)&((1<<53)-1))
   count+=1
B25=set(loadint(25));B26=set(loadint(26));parts=[set(v for v in B26 if v%8==r) for r in range(8)]
F=Path('/tmp/shannon_apex_diff26.bin').read_bytes()
def full(ed):
 z=0
 for l,i in zip(ed[::2],ed[1::2]):
  if l>=0:
   assert 0<=l<K and 0<=i<27
   z^=G[l]<<i
 return z
passed=set();cond=0
for row in Path('/tmp/shannon_apex_guard26_p22.txt').read_text().splitlines():
 b,d,flag,r,*ed=map(int,row.split());assert len(ed)==20 and b in B25 and b not in passed
 p=22;u,v=full(ed[:10]),full(ed[10:]);m=(1<<p)-1;tm=(1<<26)-1
 assert (u&m)==b&m==(v&m)
 assert ((u^v)>>p)&tm==d and ((b>>p)^(u>>p))&7==r
 assert flag==F[d]
 if flag:
  assert all((x^d) not in B26 for x in parts[r]);cond+=1
 else:assert not F[d]
 passed.add(b)
failed=set(map(int,Path('/tmp/shannon_apex_guard26_fail22.txt').read_text().split()))
assert not passed&failed and passed|failed==B25
resc=set()
for row in Path('/tmp/shannon_apex_rescue26_p27.txt').read_text().splitlines():
 b,d,*ed=map(int,row.split());assert len(ed)==24 and b not in resc and b&((1<<25)-1) in failed
 p=27;u,v=full(ed[:12]),full(ed[12:]);m=(1<<p)-1;tm=(1<<26)-1
 assert (u&m)==b==(v&m) and ((u^v)>>p)&tm==d and not F[d]
 resc.add(b)
assert resc=={b+(e<<25) for b in failed for e in range(4)}
print('physical',count,'B25',len(B25),'B26',len(B26),'first',len(passed),'conditional',cond,'rescue',len(resc))
for p in ['/tmp/shannon_apex_guard26_p22.txt','/tmp/shannon_apex_rescue26_p27.txt','/tmp/shannon_apex_bad26.bin']:
 print(Path(p).name,sha256(Path(p).read_bytes()).hexdigest())
