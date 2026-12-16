# Mass detects the ten-vertex donor pair already at the first carry span

Combine the [signed first-carry mass polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e214465468b6982c0dd20bc0a4d8aa7390b8b0ae/sources/littlewood-bipartite-donor-arc-mass-signed-independent-set-enumerator.md) with the [subdivision pair isolating the later P6 term](https://github.com/eliottcassidy2000/absolute-shtuka/blob/663ebafd5df101843e3f220bce16a2d402157651/sources/bombieri-lang-subdivision-donor-ising-three-state-separation.md). Keep original vertices on the positive-degree shore and subdivision vertices on the negative-degree shore. The marked signed independent-set polynomial of the subdivision of a graph H is exactly the two-spin partition function on H with edge matrix
```
W(y) = [[1+y^(−2), y], [y, y²]],   det W(y)=1.
```
For each original edge, if both original endpoints are unselected, its subdivision vertex can be unselected or contribute y^(−2). Otherwise it must be unselected. Charge one factor of y at every incident edge of a selected original vertex. This proves the identity for any simple H.

## Ghost-vertex transfer

The marked enumerator is a degree-field Ising model, not the zero-field Ising count of the forward P5 contact graph. For y>0 write D0=√(1+y^(−2)), D1=y and ρ=y/√(1+y²). The matrix W is diag(D0,D1) times the matrix with diagonal 1 and off-diagonal ρ times diag(D0,D1). For m=|E(H)| factor out D0^(2m)ρ^m. The remainder is the pinned two-state partition function on the cone over H: originals have equal-spin weight 1/ρ and unequal-spin weight 1; the edge from each v to the single pinned spin-1 ghost has equal-spin weight (D1/D0)^deg(v), unequal-spin weight 1. Removing the pin multiplies by exactly two, by simultaneous spin reversal. Expanding equal-spin factors as 1+(weight−1)·indicator gives the multivariate Tutte expansion with q=2 and these two marked edge families, as in [Sokal's spin expansion §2.2](https://arxiv.org/abs/math/0503607). This imports the *cone* graph's cycle data, not the original tree's trivial cycle matroid. The global degree field cannot simply be discarded.

## Exact first cap

Use the ten-vertex rooted parenthesis trees `(()()((())(((())))))` and `(()((()))(()((()))))` from the P6 comparison. They have nine edges each and equal degree multiset, independent-set count and both P5 counts. Their signed spin polynomials already differ. After adding the phase reversal, the lowest unequal Laurent exponent is **−8**, where the first tree has coefficient 653 and the second 654. The other terms in the full donor mass enumerator depend only on shore degrees, which agree. At alphabet span B, y=z^(B−1), the donor graph after subdivision has 18 edges, so the phase shift is z^(18B), not z^(9B). Thus **the first unequal cumulative cap is 10B+8 for every B≥3**, differing by one accepted lift. At B=3, cap 38 counts 2200 versus 2201; every smaller cap agrees.

There is no earlier-size example in this subdivision family: through nine original vertices, any two trees with the same degree multiset and the same unweighted independent-set count of the subdivision have the same signed first-carry polynomial. The replay enumerates all rooted trees through nine, so it covers all unrooted trees. This is a finite minimality statement for the subdivision family, not for arbitrary bipartite boards or the Lean coefficient mass.

## Replay (JavaScript)

The polynomial is computed independently of the spin-matrix derivation by enumerating selected original vertices. If their degree sum is d and k original edges have both endpoints unselected, the contribution is y^d(1+y^(−2))^k. The phase-symmetrized dictionary applies even if the phase is not retained.

```js
const known=["(()()((())(((())))))","(()((()))(()((()))))"];
function parse(s){
 let i=0,n=0,E=[];
 function f(p){if(s[i++]!=="(")throw Error();const v=n++;if(p>=0)E.push([p,v]);while(s[i]==="(")f(v);if(s[i++]!==")")throw Error();}
 f(-1);if(i!==s.length)throw Error();return {n,E};
}
function stat(s){
 const {n,E}=parse(s),m=E.length,D=Array(n).fill(0),A=Array(4*m+1).fill(0);
 for(const [i,j] of E){D[i]++;D[j]++;}
 for(let w=0;w<1<<n;w++){
  const d=D.reduce((v,x,j)=>v+((w>>j&1)?x:0),0),k=E.reduce((v,[i,j])=>v+ +!(w&((1<<i)|(1<<j))),0);
  let c=1;for(let j=0;j<=k;j++){A[2*m+d-2*j]+=c;c=c*(k-j)/(j+1);}
 }
 const sym=A.map((v,i)=>v+A[A.length-1-i]);
 return {d:D.sort((a,b)=>a-b).join(),sum:A.reduce((a,b)=>a+b,0),A,sym};
}
function census(N){
 const bank=[["()"]],size=new Map([["()",1]]),out=[];
 for(let n=2;n<=N;n++){
  const prev=bank.flat().sort(),pool=[];
  function go(i,k,L){if(!k){pool.push("("+L.join("")+")");return;}for(let j=i;j<prev.length;j++){const s=prev[j],v=size.get(s);if(v<=k)go(j,k-v,[...L,s]);}}
  go(0,n-1,[]);bank.push(pool);for(const s of pool)size.set(s,n);
  const state=new Map;let w=null, q=null;
  for(const s of pool){
    const x=stat(s), key=x.d+"/"+x.sum;const cmp=state.get(key);
    if(cmp){if(cmp.x.A.join()!==x.A.join()&&!w)w=[cmp.s,s,cmp.x,x];if(cmp.x.sym.join()!==x.sym.join()&&!q)q=[cmp.s,s,cmp.x,x];}
    else state.set(key,{s,x});
  }
  out.push([n,pool.length,w,q]);
 }
 return out;
}
const [X,Y]=known.map(stat);
if(X.d!==Y.d || X.sum!==11890 || Y.sum!==11890)throw Error("inputs");
const j=X.sym.findIndex((v,i)=>v!==Y.sym[i]);
if(j-18!==-8||X.sym[j]!==653||Y.sym[j]!==654)throw Error("first coefficient");
const small=census(9);
if(small.map(x=>x[1]).join()!=="1,2,4,9,20,48,115,286"||small.some(x=>x[2]||x[3]))throw Error("small");
function mass38(x){
 // At B=3, z^0,z^18,z^36 contribute 1+2+3 from base phases;
 // remove two mixed-phase duplicates. Four leaf terms occur at 38.
 return 8+x.sym.reduce((tot,v,i)=>tot+(54+2*(i-18)<=38?v:0),0);
}
if(mass38(X)!==2200||mass38(Y)!==2201)throw Error("cap");
```
