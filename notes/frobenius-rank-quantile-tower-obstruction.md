# Rank-quantile repair does not obey a field-tower law, even after retaining the filtration

Use the [same-prime fixed-locus theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md), the [integrated rank-quantile contraction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35f99ddb3735b440c4f8df2a7b3458c1d918047d/notes/frobenius-rank-quantiles-and-filtered-descent.md) and the [directed threshold margin](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b76f2f190e8cfcf23f76e2026787bf6de17260b5/notes/completed-frobenius-flag-median-and-sharp-margin.md). Each holds on one same-prime coefficient lattice. None identifies the resulting nonlinear operation with conditional expectation through an intermediate field.

Take coefficient groups H≤G and use the notation Q_t^H, Q_t^G for greatest quantile repairs. Two distinct putative tower procedures fail.

## 1. Greatest medians can fail maximally under pointwise composition

Over K=F₁₆ let σ be squaring, G=<σ> and H=<σ²>, so the intermediate coefficient field is F₄ and the final field is F₂. In K⁴ take a normal-basis conjugate frame v_0,…,v_3, cyclically permuted by σ, and X=Kv_0. Direct Q_(1/2)^G(X)=0: for any Y, the four intersections with the orbit lines form a direct sum inside Y, so their mean rank is at most dim(Y)/4. But Q_(1/2)^H(X)=P=Kv_0+Kv_2. The two orbit lines of the first stage are independent and inside P, which is the greatest maximizer. The G-orbit of P consists of two complementary planes, so its greatest median is the whole ambient space. Thus the two procedures give zero versus top.

## 2. Retaining the full intermediate filtration and then averaging its meets is not enough

For an H-fixed test object Y put
```
T_H(X;Y) = ∫₀¹ μ(Y ∧ Q_s^H(X)) ds .
```
Always T_H(X;Y)≥μ(Y∧X), since Q_s^H(X∧Y)≤Y∧Q_s^H(X) and its integral mass equals μ(X∧Y). Thus the intermediate filtration can add intersection mass precisely where the next stage wants to price it.

Even maximizing T_H(X;Y)−tμ(Y) over G-fixed Y need not recover Q_t^G(X). Work in K³ for the same fields and let α⁴+α+1=0. Take X=K(1,α,α²). Its orbit spans K³ by the Moore determinant (1,α,α² are F₂-independent). Consequently a proper G-fixed Y contains none of the orbit lines: if it contained one, it would contain them all. The direct objective on each proper nonzero fixed Y is strictly negative, and on top it is 1−3t. So direct Q_t^G(X)=0 for t>1/3.

Put P=X+σ²X. The entire intermediate quantile is P for s≤1/2 and zero above. Indeed, inside P the two lines are independent, so their mean intersection mass is at most half the rank; P attains that bound and is the greatest choice until the threshold reaches 1/2. Now P∩σP is the rational line W=K(0,1,1): the generators v and σ²v differ by (0,1,1), and P and σP are distinct by the full orbit span. Therefore T_H(X;Y)=dim(Y∩P)/2. For 1/3<t<1/2, the rational line W has positive score 1/2−t. Every other rational line has zero intersection with P, every fixed plane has intersection at most one, and top has negative score 1−3t. So the staged objective uniquely returns W, whereas the correct direct result is zero.

## Exactly how much line data was invented in finite rank

For a finite extension over F of size q, let J be the H-orbit hull of X and I its H-orbit core. A rational test line L belongs to X iff L≤I. It contributes positive integrated intersection with the quantile iff L≤J, since the finite-rank quantile reaches J at all sufficiently small positive thresholds. Therefore the number of rational lines with **a false positive intersection** is precisely
```
(q^dim J − q^dim I)/(q−1).
```
In particular the intermediate quantile recovers all exact rational-line tests only when X is already descended. The test-specific identity that *does* hold is μ(Y∧X)=∫μ(Q_s^H(Y∧X))ds, not the integral of μ(Y∧Q_s^H(X)). Keeping the test inside the repair is exactly the extra information the tower needs.

All examples are ordinary finite subspaces in one characteristic. They are counterexamples to these two same-prime tower recipes, not to the scalar-extension construction or the existence of absolute shtukas.

## Exact F₁₆³ replay at t=2/5

```js
const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&16)a^=19;}return r;};
const sq=a=>mul(a,a),sig=v=>v.map(sq),un=v=>v[0]|v[1]<<4|v[2]<<8,bits=Array.from({length:4096},(_,i)=>1n<<BigInt(i));
function chart(v){
 let V=[];for(const x of v){let y=x.slice();for(const [j,z] of V){const a=y[j];for(let k=0;k<3;k++)y[k]^=mul(a,z[k]);}
  const j=y.findIndex(a=>a);if(j<0)continue;let inv=1;while(mul(inv,y[j])!==1)inv++;V.push([j,y.map(a=>mul(inv,a))]);V.sort((a,b)=>a[0]-b[0]);
 }
 let pts=[0];for(const [,x] of V){const C=Array.from({length:16},(_,a)=>un(x.map(t=>mul(a,t))));pts=pts.flatMap(z=>C.map(c=>z^c));}
 return [pts.reduce((b,k)=>b|bits[k],0n),V.length];
}
function rk(m){let n=0;while(m){m&=m-1n;n++;}return Math.log2(n)/4;}
const F=new Map;const base=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,i>>2]);
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){const [Y,d]=chart([base[a],base[b],base[c]]);F.set(Y,d);}
const x=[1,2,4], orb=[x];for(let j=1;j<4;j++)orb.push(sig(orb.at(-1)));
const lines=orb.map(x=>chart([x])[0]),[P]=chart([orb[0],orb[2]]),[W]=chart([[0,1,1]]);
let score=[-Infinity,-Infinity],med=[[],[]];
for(const [Y,d] of F){
 const Z=[5*lines.reduce((s,A)=>s+rk(Y&A),0)-8*d,10*rk(Y&P)-8*d]; // common denominator 20, t=2/5
 for(let j=0;j<2;j++){
  if(Z[j]>score[j]){score[j]=Z[j];med[j]=[];}
  if(Z[j]===score[j])med[j].push(Y);
 }
}
if(F.size!==16||med[0].length!==1||med[0][0]!==1n||med[1].length!==1||med[1][0]!==W||score[1]!==2)throw Error('tower');
console.log({fixedCharts:F.size, direct:rk(med[0][0]),staged:rk(med[1][0]),score});
```
