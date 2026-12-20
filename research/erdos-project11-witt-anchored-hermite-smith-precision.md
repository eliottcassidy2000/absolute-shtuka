# One marked jet changes the cross-copy polynomial reading budget

[Neményi's value-only Newton spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b1f45eadd9210e77eb3f20cd2cfc4acbbf1586e/research/nemenyi-project11-witt-cross-copy-vandermonde-smith.md) uses the [aligned Witt isometry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md). A mixed menu is also exact: read a Hasse jet at **one** marked copy chart, and values at the others.

Let x_0,…,x_(n−1) be ordered by increasing copy exponent, with n≥2. These can be all finite aligned coordinates at one named depth, or all limiting scalar coordinates. Thus v_p(x_j−x_i)=J_i for i<j, with J_i strictly increasing. Fix anchor a and read orders 0,…,k−1 there (k≥1), plus one value at every other x_i. For polynomials of degree at most n+k−2, the full Smith spectrum is:

    k initial zeros,
    k J_min(i,a) + Σ_{h<i, h≠a} J_h, for i≠a in index order.

The expressions are already sorted. Here a Hasse read of order j is the coefficient of t^j in f(x_a+t); this is a supplied measurement, not a derivative inferred for free from a close finite difference.

**Proof.** Use powers (X−x_a)^l for l<k as the first columns. In the anchor rows they are the identity. All remaining columns carry (X−x_a)^k, so their anchor rows vanish. Clear the first k columns below the identity with integral row operations. For each nonanchor node in ascending order, take the residual Newton column (X−x_a)^k times the product of X−x_h over preceding nonanchor nodes. This basis is monic by degree and differs from the monomial basis unimodularly. Row i and column j are zero if i<j in nonanchor order. In the remaining positions, each preceding factor has valuation J_h, while the anchor factor in row i has valuation kJ_min(i,a), nondecreasing in i. Hence each column is divisible by its displayed diagonal power, and the normalized triangular quotient has unit diagonal. This proves the spectrum over Z_p.

**Choice of anchor.** For a<n−1, the last loss is Σ_{i=0}^{n−2}J_i+(k−1)J_a. Anchoring the last node gives the same last loss as anchoring the penultimate. Thus for k>1 and n>2 the earliest copy chart uniquely minimizes the worst precision within this menu. A degree-two binary observer using values at 4,8,16 has spectrum (0,8,21). A quadratic observer using value and first Hasse read at 4 copies plus a value at 8 has (0,0,16), recovering every coefficient mod 2 using uniform reading precision 2^17 rather than 2^22. A cubic observer with a first Hasse read at 4 and values at 4,8,16 has (0,0,16,29), compared with (0,8,21,40) for the four value-only charts 4,8,16,32.

The old [two-chart short-jet decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/a5b0df91ee36744241604f5e30d3e53fc990255f/abstract-concepts/bsd-short-jet-two-chart-annihilator-decoder.md) likewise distinguishes actual multiplicity information from a second point reading. Here that distinction has an explicit precision price. This theorem does not show that Project 11 exposes a Hasse read on its restricted source, or establish global descent.

## Exact replay

81 test matrices, checking every determinantal valuation directly. Synthetic nodes have the same strictly nested valuation law; the proof shows no other node data enter.

```js
const choose=(n,k,a=0)=>k===0?[[]]:Array.from({length:n-k-a+1},(_,j)=>a+j).flatMap(i=>choose(n,k-1,i+1).map(z=>[i,...z]));
function det(M){if(!M.length)return 1n;return M[0].reduce((s,v,j)=>v?s+(j%2?-v:v)*det(M.slice(1).map(r=>r.filter((_,h)=>h!==j))):s,0n);}
function val(x,p){if(!x)return Infinity;let k=0;while(x%p===0n){x/=p;k++}return k;}
function bin(n,k){if(k>n)return 0n;let t=1n;for(let i=1;i<=k;i++)t=t*BigInt(n-i+1)/BigInt(i);return t;}
let count=0;
for(const p of [2n,3n,5n])for(let n=2;n<=4;n++)for(let k=1;k<=3;k++)for(let a=0;a<n;a++){
 let x=[0n],J=[];for(let i=1;i<n;i++){J.push(2*i+1);x.push(x.at(-1)+p**BigInt(J.at(-1)));}
 const I=Array.from({length:n},(_,i)=>i).filter(i=>i!==a),s=n+k-1;
 const rows=[...Array.from({length:k},(_,i)=>[a,i]),...I.map(i=>[i,0])];
 const M=rows.map(([i,r])=>Array.from({length:s},(_,j)=>j<r?0n:bin(j,r)*x[i]**BigInt(j-r)));
 const E=[...Array(k).fill(0),...I.map((i,j)=>k*J[Math.min(i,a)]+I.slice(0,j).reduce((s,h)=>s+J[h],0))];
 let T=0;
 for(let r=1;r<=s;r++){
  T+=E[r-1];const C=choose(s,r);let v=Infinity;
  for(const R of C)for(const Q of C)v=Math.min(v,val(det(R.map(i=>Q.map(j=>M[i][j]))),p));
  if(v!==T)throw Error([p,n,k,a,r,v,T]);
 }count++;
}
if(count!==81)throw Error(count);
```
