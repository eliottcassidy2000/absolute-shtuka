# The exact Smith spectrum of aligned Witt copy-count reads

**Proved for polynomial reads on the full scalar chart.** Let \(1\le a_0<\cdots<a_{n-1}\) be any distinct copy-count exponents. Take consistently aligned nodes \(z_i=(p^{a_i})_{a_i+r}\) at one common \(r\ge1\), or take their scalar tail limits. For \(0\le d<n\), evaluate an arbitrary polynomial of degree at most \(d\) over \(\mathbb Z_p\) at those nodes. Then the Smith exponents, in order, are exactly
\[
S_0=0,\qquad S_j=\sum_{i<j}J(a_i)\quad(1\le j\le d),
\qquad J(a)=(p-1)(a+1)(a+2)/2+a .
\]
Thus the whole bank of polynomial coefficients has the same precision loss at every aligned read depth. Raw values may change, and changing the depth of only a subset of nodes is not covered.

## Marked proof

The [aligned tail isometry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) gives \(v_p(z_i-z_k)=J(a_k)\) for every \(i>k\), both at depth \(r\) and in the limit. In the coefficient module replace monomials by the monic Newton basis \(P_j(T)=\prod_{k<j}(T-z_k)\). This is a unitriangular integral basis change. Column \(j\) vanishes in all rows \(i<j\); every remaining entry has valuation \(S_j\). Dividing each column by \(p^{S_j}\) gives an integral lower-triangular unit block in the first \(d+1\) rows. It is unimodular there, and the other rows can be cleared. That proves the full Smith statement without enumerating minors or needing a determinant alone.

In fact, the finite and limiting **column-normalized matrices** are congruent modulo \(p^r\) in their respective named Newton bases. Every factor \((z_i-z_k)/p^{J(a_k)}\) agrees at this precision, again by the aligned tail theorem. Multiplying factors preserves that agreement. This is strictly more than equality of the Smith exponents.

At precision \(p^D\) the image length is \(\sum_{j=0}^d(D-S_j)_+\). Recovering all coefficients modulo \(p^h\) needs exactly observations modulo \(p^{h+S_d}\) for \(h\ge1\). Sufficiency follows from the integral row and column changes. Necessity follows directly from \(p^{h-1}P_d\): its leading coefficient is nonzero mod \(p^h\) and its output vanishes mod \(p^{h+S_d-1}\), even at the extra nodes. For binary copy counts 4, 8, 16 the spectrum for quadratic reads is \((0,8,21)\), so one coefficient digit costs output precision 22 even though all evaluations at a single coordinate are exact in the full chart.

The ordering is the same marked pivot rule as the [residue-tree Smith atlas](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652599f5f2b884fe56a005): a whole collision hierarchy yields named factor depths rather than just a count of coinciding values. Here every new pivot collides at the previously marked depths, so the loss is the prefix sum. This is a polynomial observer built on the scalar chart, not a reconstruction of a restricted observer bank in the released Lean files or a global descent assertion.

## Replay

720 exact matrix-entry comparisons between finite and limiting normalized Newton coordinates.

```js
const mod=(a,p)=>(a%p+p)%p;
function pow(a,n,m){let z=1n;a=mod(a,m);for(;n;n>>=1n,a=a*a%m)if(n&1n)z=z*a%m;return z}
function chart(p,a,R,K){const out=[];for(let i=0;i<=a+R;i++){const d=p**BigInt(i),M=d*p**BigInt(K);let z=p**BigInt(a);for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(out[j],p**BigInt(i-j),M);z=mod(z,M);if(z%d)throw Error('ghost');out.push(z/d);}return out}
function limit(p,c,K){const M=p**BigInt(K),P=p**BigInt(K+2),z=(1n-pow(c,P,M*P))/P;let x=0n;for(let i=0;i<=K;i++){let y=z;for(let s=1n;2n*p**s-s<BigInt(K);s++){const u=p**s;y-=pow(x,u,M*u)/u;}x=mod(y,M);}return x}
const J=(p,a)=>(p-1n)*BigInt((a+1)*(a+2)/2)+BigInt(a);
let checks=0;
for(const p of [2n,3n,5n,7n])for(const A of [[1,2,3,4],[2,3,5,7],[1,4,6,8]])for(let r=1;r<=6;r++){
 const K=Number(A.slice(0,-1).reduce((s,a)=>s+J(p,a),0n))+r+3,cs=A.map(a=>chart(p,a,r,K+1));
 const X=cs.map((c,i)=>c[A[i]+r]),Y=cs.map((c,i)=>limit(p,c[A[i]],K)),M=p**BigInt(r);
 for(let i=0;i<A.length;i++)for(let j=0;j<=i;j++){
  let v=1n,w=1n;
  for(let k=0;k<j;k++){const d=p**J(p,A[k]), u=X[i]-X[k],z=Y[i]-Y[k];
    if(u%d||z%d||mod(u/d,p)===0n||mod(z/d,p)===0n)throw Error('unit');
    v*=u/d;w*=z/d;
  }
  if(mod(v-w,M))throw Error('normalized mismatch');
  checks++;
 }
}
if(checks!==720)throw Error(checks);
```
