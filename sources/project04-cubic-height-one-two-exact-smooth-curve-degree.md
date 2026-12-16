# The first two cubic height boxes have sharp smooth degree 6 and 24

For a height H, let S_H be the distinct projective cross-products of independent integer row pairs in [-H,H]^3. These are the named normal directions in the [single smooth curve obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2cbed7650f4fbaf8888a92a481fe58d2161d8c24/sources/project04-cubic-single-smooth-curve-sharp-height.md). The minimal degree of a nonzero plane form through the whole set, and also the minimal degree of a geometrically smooth plane curve through it, are **6 for H=1** and **24 for H=2**. The corresponding sets contain 25 and 349 points. These curves are not rational: the smooth genera are 10 and 253. This finite computation does not improve the exponent for a single rational parametrization. The [named seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/matrix-tournament/binary-seam-syndrome-decoder.md) suggests keeping actual intersections; the [Petersen overlap atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/c6283a8b5d1bd48d004a11cd99aa3d37d7994995/concepts/petersen-seam-observation/README.md) separates pair multiplicity from distinct contacts; and the [Ferrers denominator atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/e3fa749b88bbfe710eafd5b8d631ebcc8db8d575/concepts/marked-integral-lattice/ferrers-rectangle-extremal-newton-denominator.md) motivates checking the actual coefficient realization after a numerical bound.

For H=1, a short-row line contains six distinct points. In fact ten such lines each contain six points, so a nonzero form of degree at most five would need all ten as components. An explicit smooth sextic is A+2B+3C+4D, in the notation below. Its three projective gradient charts are empty at the good reduction prime 11.

For H=2 a short-row line has 24 distinct points, already forcing degree at least 24 for an integral curve. More strongly, at degree 23 the evaluation matrix on all 349 points has full column rank 300 modulo 65521, so no nonzero form of degree ≤23 works even with components. The sign changes and cyclic permutation divide the degree-24 calculation into small blocks. In the block even in x and odd in y and z, there is one solution up to scale: write it F. Its cyclic rotations produce two more solutions. The particular combination F(x,y,z)+6F(y,z,x)+9F(z,x,y) is smooth. To check it, reduce modulo 1009 and multiply each of the three degree-23 partial derivatives by each monomial of degree 44. The resulting matrix spans **all 2346** forms of degree 67. A projective common zero of the derivatives would annihilate this whole vector space, which is impossible. The same full-rank minor lifts to characteristic zero. All membership checks are over the integers or rationals; modular rank is used only in the direction justified by a nonzero minor.

## Replay

Use the Python block to generate and verify the sextic, the two point sets, the lower degree rank, and the three rotated rational forms. Redirect its output to `basis.txt`. The C++ block reads that coefficient table and verifies the degree-24 smoothness certificate. The first source explains why a smooth plane curve of positive degree is geometrically integral here.

```python
from itertools import product, combinations
from functools import reduce
from math import gcd, lcm
import numpy as np
from sympy import Matrix, symbols, groebner, diff

def norm(q):
    g=gcd(*q); assert g
    if next(x for x in q if x)<0: g=-g
    return tuple(x//g for x in q)

def bank(H):
    U={norm(v) for v in product(range(-H,H+1),repeat=3) if any(v)}
    W={norm((b*f-c*e,c*d-a*f,a*e-b*d))
       for (a,b,c),(d,e,f) in combinations(U,2)}
    return U,W

x,y,z=symbols('x y z')
A=y*z*(y*y-z*z)*(5*x*x-y*y-z*z)
B=(x*x-y*y)*(x*x-z*z)*(y*y-z*z)
C=x*z*(x*x-z*z)*(x*x-5*y*y+z*z)
D=x*y*(x*x-y*y)*(x*x+y*y-5*z*z)
Q=A+2*B+3*C+4*D
U,W=bank(1)
assert len(U)==13 and len(W)==25
assert sum(sum(sum(a*b for a,b in zip(u,w))==0 for w in W)==6 for u in U)==10
assert all(Q.subs(dict(zip((x,y,z),w)))==0 for w in W)
for v in (x,y,z):
    assert list(groebner([diff(Q,w).subs(v,1) for w in (x,y,z)],
        *[w for w in (x,y,z) if w!=v], modulus=11))==[1]

U,W=bank(2)
assert len(U)==49 and len(W)==349
assert max(sum(sum(a*b for a,b in zip(u,w))==0 for w in W) for u in U)==24
def mon(d):
    return [(i,j,d-i-j) for i in range(d+1) for j in range(d-i+1)]
p=65521
R=np.array([[pow(a,i,p)*pow(b,j,p)*pow(c,k,p)%p
             for i,j,k in mon(23)] for a,b,c in sorted(W)],dtype=np.int64)
r=0
for j in range(R.shape[1]):
    s=np.flatnonzero(R[r:,j])
    if not len(s):continue
    s=int(s[0])+r
    R[[r,s]]=R[[s,r]]
    R[r,j:]=R[r,j:]*pow(int(R[r,j]),-1,p)%p
    R[r+1:,j:]=(R[r+1:,j:]-R[r+1:,j:j+1]*R[r:r+1,j:])%p
    r+=1
assert r==300

T=sorted({tuple(abs(x) for x in w) for w in W if w[1] and w[2]})
M=mon(11)
N=Matrix([[a**(2*i)*b**(2*j)*c**(2*k)
           for i,j,k in M] for a,b,c in T]).nullspace()
assert len(N)==1
u=list(N[0]); D=lcm(*[a.q for a in u]); u=[int(D*a) for a in u]
g=reduce(gcd,u); u=[a//g for a in u]
F=list(zip(M,u))
assert all(sum(c*a**(2*i)*b**(2*j+1)*e**(2*k+1)
               for (i,j,k),c in F)==0 for a,b,e in W)
for (i,j,k),c in F:
    if c: print(i,j,k,c)
```

Compile the following as `g++ -O3 -std=c++17 rank.cc -o rank` and run `./rank < basis.txt`. It prints the full rank 2346 / 2346.

```cpp
#include <bits/stdc++.h>
using namespace std;
constexpr int p=1009, deg=24, d=3*(deg-2)+1, e=d-(deg-1), cols=(d+1)*(d+2)/2;
int idx[70][70];
int mod(int z){return (z%p+p)%p;}
int main(){int a2=6,a3=9;
 map<array<int,3>,int> F;int i,j,k;long long c;
 while(cin>>i>>j>>k>>c){int a=2*i,b=2*j+1,z=2*k+1;F[{a,b,z}]=(F[{a,b,z}]+mod(c%p))%p;F[{z,a,b}]=(F[{z,a,b}]+mod(a2*(c%p)))%p;F[{b,z,a}]=(F[{b,z,a}]+mod(a3*(c%p)))%p;}
 int x=0;for(int i=0;i<=d;i++)for(int j=0;j<=d-i;j++)idx[i][j]=x++;
 vector<vector<int>> R;
 for(int r=0;r<3;r++)for(int i=0;i<=e;i++)for(int j=0;j<=e-i;j++){
  R.emplace_back(cols);
  for(auto [t,k]:F)if(t[r]&&k){auto u=t;u[r]--;R.back()[idx[u[0]+i][u[1]+j]]=t[r]*k%p;}
 }
 int rank=0;
 int inv[p]={};for(int a=1;a<p;a++)for(int b=1;b<p;b++)if(a*b%p==1)inv[a]=b;
 for(int i=0;i<cols;i++){
  int z=rank;while(z<(int)R.size()&&!R[z][i])z++;
  if(z==(int)R.size())continue;
  swap(R[rank],R[z]);const int c=inv[R[rank][i]];auto &piv=R[rank];
  for(int j=i;j<cols;j++)piv[j]=piv[j]*c%p;
  for(int z=rank+1;z<(int)R.size();z++)if(int w=R[z][i]){
   auto &row=R[z];for(int j=i;j<cols;j++)row[j]=(row[j]+(p-w)*piv[j])%p;
  }
  rank++;
 }
 cout<<rank<<" / "<<cols<<" from "<<R.size()<<"\n";
}
```
