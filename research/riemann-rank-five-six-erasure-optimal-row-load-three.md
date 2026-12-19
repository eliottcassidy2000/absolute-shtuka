# Three coefficients per row suffice for the optimal six-erasure bank

The [35-entry rank-five bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ffab0d1d0d15e5fbc049b4c80c8ec31a9a9c668/research/riemann-rank-five-six-erasure-sparsity-35.md) minimizes both rows and total support. One can also minimize the **maximum number of coefficients in any row**: the same 15 rows and 35 entries can be arranged with at most three coefficients per row, each in {−1,0,1}. The lower bound is ceil(35/15)=3.

Take these five systemic rows and the ten signed triples:
```
 1  0  0  0  0
 0  1  0  0  0
 0  0  1  0  0
 0  0  0  1  0
 0  0  0  0  1
 1 -1  1  0  0
 1  1  0 -1  0
-1 -1  0  0  1
 1  0  1  1  0
 1  0 -1  0 -1
-1  0  0 -1  1
 0  1 -1 -1  0
 0 -1 -1  0  1
 0  1  0 -1 -1
 0  0 -1  1  1
```

Every nine-row subset spans Z⁵; the following exact replay checks all 5,005. Thus this one bank works at every prime, and the rows use only singleton reads or signed three-term sums.

```js
const M=[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1],[1,-1,1,0,0],[1,1,0,-1,0],[-1,-1,0,0,1],[1,0,1,1,0],[1,0,-1,0,-1],[-1,0,0,-1,1],[0,1,-1,-1,0],[0,-1,-1,0,1],[0,1,0,-1,-1],[0,0,-1,1,1]];
function* subsets(n,k,s=0){
 if(!k){yield [];return;}
 for(let i=s;i<=n-k;i++)for(const y of subsets(n,k-1,i+1))yield [i,...y];
}
function det(A){
 if(A.length===1)return A[0][0];
 return A[0].reduce((z,x,i)=>z+(i%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), cache=new Map();
for(const J of subsets(15,5))cache.set(J.join(),det(J.map(i=>M[i])));
let checked=0;
for(const I of subsets(15,9)){
 let d=0;
 for(const J of subsets(9,5)){d=gcd(d,cache.get(J.map(i=>I[i]).join()));if(d===1)break;}
 if(d!==1)throw Error([I,d]);checked++;
}
if(checked!==5005)throw Error(checked);
```

The signs have a genuine role here. On exactly the same singleton-plus-triple support, setting every entry positive fails modulo 3: the all-ones functional vanishes on all ten triples. One can in fact exclude **any unsigned** 35-entry, 15-row bank with peak row load 3 using the [binary affine-cube classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a74c7bea2b2e59d5f4cb66d4d9f3c3d8b30a58/research/heraclitus-universal-punctured-affine-cube-six-erasures.md). Filling in the missing row gives an affine four-plane in F₂⁵; every column had weight seven, so the missing row must be 11111. Its plane equation has an odd-weight nonzero normal. If the normal omits any coordinate, the weight-four complement of that coordinate also lies in the plane and survives, contradicting peak load 3. Thus the normal is 11111, and the surviving support is exactly the singleton-plus-triple support just shown to fail unsigned modulo three.

The signed pattern therefore attains all three sharp budgets: row count, total support, and maximum load per row. This is an integer synthesis comparison, not a claim about cross-prime Frobenius alignment.
