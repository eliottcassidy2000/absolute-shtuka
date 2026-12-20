# Precision of a single missing aligned Witt chart value

## Source edge and scope

The original Project 11 block [M44118.lean, lines 242–271](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L271) separates three operations: w150186 composes additive translations, w111345 factors a translation through coordinatewise truncation, and w047974 evaluates the named coefficient operator. None of those declarations supplies the Hasse derivatives used below. [The MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) identifies the checked Project 11 scope; the parallel [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains pinned at its same current main revision. This note adds a scalar measurement comparison compatible with the exact [aligned coordinate valuation law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md), not another operation found in Lean or a construction of the announced geometric object.

## Three cases for a target value, rather than all coefficients

Let x_0,…,x_(n−1) be at least two observed charts from the nested chain, with v_p(x_j−x_i)=J_i for i<j. The target y is a different chart in that same chain. Read the supplied Hasse orders r=0,…,k_i−1 at x_i and let N=Σk_i. Seek only f(y) for a polynomial of degree <N. Write L_i=v_p(y−x_i), and for i<n−1 use M_i=J_i and K_i=Σ_(j>i) k_j. At the last anchor use M_i=J_(i−1) and K_i=k_(i−1). Require every adjacent difference of valuation levels, in the ordered list including y, to exceed B=floor(log_p(N−1)) (for the two-node endpoint cases this is just a sufficient hypothesis). Put W_i=Σ_(j≠i) k_j [L_j−v_p(x_i−x_j)].

For r at the ith site set q=k_i−1−r. The exact valuation of its linear evaluation weight H_(i,r)(y) is
```
W_i + r L_i + 
  v_p binom(K_i+q,q)                               if L_i = M_i,
  q(L_i−M_i) + v_p binom(K_i+q−1,q)                if L_i < M_i,
  0                                                if L_i > M_i.
```
The bracketed cases are additions to the common term W_i+rL_i. In particular, the equal-level case uses a different binomial carry from coefficient recovery.

### Proof

Use [Shannon's Hermite inverse columns](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73853dfd7f76ef289c07c19786174c5a1869c403/research/shannon-project11-witt-multi-anchor-hermite-largest-smith-carry.md). At x_i set Q_i(T)=∏_(j≠i)(T−x_j)^(k_j), and choose δ=x_i−x_(i+1) except at the last site, where δ=x_i−x_(i−1). The coefficients a_l of ∏_(j≠i)(1+δz/(x_i−x_j))^(−k_j) are congruent to (−1)^l binom(K_i+l−1,l) modulo p^(B+1). Each normalized nearest factor is 1 modulo p^(B+1) and each farther normalized factor vanishes there. All binomial valuations in this note are at most B by the base-p carry bound; the upper index K_i+q is at most N−1.

Evaluating the inverse column at y multiplies Σ_(l≤q) a_l t^l, t=(y−x_i)/δ, by Q_i(y)(y−x_i)^r/Q_i(x_i). If L_i<M_i then successive degrees differ in main valuation by more than B, and degree q dominates. If L_i>M_i the constant term is a unit and every other term has positive valuation. If L_i=M_i, the chart y lies beyond x_i, and the nested valuation law gives t≡−1 modulo p^(B+1). The two alternating signs cancel and the truncated sum agrees with Σ_(l≤q) binom(K_i+l−1,l)=binom(K_i+q,q). Its valuation is again exact. The prefactor supplies W_i+rL_i.

## What this buys, and when sharpness is literal

For an output mod p^h under arbitrary *independent* errors on supplied coordinates, coordinate (i,r) needs exponent max(0,h−v_p(H_(i,r)(y))). This is exact in the model with arbitrary independent coordinate errors, since one may perturb just that coordinate. If the competing inputs must come from integral polynomials, the bound is sufficient; a single-coordinate perturbation also proves necessity whenever h−v_p(H_(i,r)(y)) exceeds that inverse column's denominator exponent. Below that range one must not claim a sharp lower bound: integral polynomials constrain which observation errors can be independent.

There is a useful unconditional special case in this scalar model: if y is later than *all* the observed charts, there is **no uniform precision loss**, even without level separation. For every i, L_i≥M_i and v_p(Q_i(y))≥v_p(Q_i(x_i)); the normalized inverse Taylor coefficients and t are integral. Hence every evaluation weight is integral, and constant polynomials prove the uniform bound sharp on integral inputs too. In fact integral f itself gives f(y) congruent to its Taylor truncation from the latest observed anchor modulo p^(k_last·v_p(y−x_last)).

At p=2 the chart copy exponents 2,3,4,5 have J=8,13,19,26. Read a 2+2+1 menu at copies 4,16,32; predicting 8 copies has exact row-weight valuations (17,23,−12,7,−12). Thus the arbitrary-independent-error price is 12 extra uniform bits, not the full-polynomial inverse loss. With the same menu at 4,8,16, predicting 32 copies has weights (23,29,7,19,0), hence no extra uniform bits. The template has no bearing on whether a derivative is provided by w047974, or whether any cross-prime comparison glues.

## Exact replay

Solve the Hermite matrix transpose by rational elimination and compare against the valuation formula, including every possible target position at each tested size. Synthetic nodes give the same separated valuation law as the source-derived aligned scalar charts.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const R=(a,b=1n)=>{if(!a)return [0n,1n];if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const sub=(a,b)=>R(a[0]*b[1]-a[1]*b[0],a[1]*b[1]), mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]), div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
function v(x,p){if(!x)return Infinity;let z=0;while(x%p===0n){x/=p;z++;}return z;}
function C(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a;}
function direct(nodes,k,y,p){const ids=k.flatMap((s,i)=>Array.from({length:s},(_,r)=>[i,r])),N=ids.length;
const A=Array.from({length:N},(_,j)=>ids.map(([i,r])=>R(j<r?0n:C(j,r)*nodes[i]**BigInt(j-r))).concat([R(y**BigInt(j))]));
for(let j=0;j<N;j++){
 let t=j;while(!A[t][j][0])t++;[A[t],A[j]]=[A[j],A[t]];
 const q=A[j][j];for(let z=j;z<=N;z++)A[j][z]=div(A[j][z],q);
 for(let i=0;i<N;i++)if(i!==j&&A[i][j][0]){const b=A[i][j];for(let z=j;z<=N;z++)A[i][z]=sub(A[i][z],mul(b,A[j][z]));}
}
return A.map(a=>v(a[N][0],p)-v(a[N][1],p));}
function predicted(x,k,y,p){return k.flatMap((ki,i)=>{
 const L=v(y-x[i],p),M=v(x[i]-x[i===x.length-1?i-1:i+1],p);
 const near=i===x.length-1?k[i-1]:k.slice(i+1).reduce((a,s)=>a+s,0);
 const W=k.reduce((a,s,j)=>a+(i===j?0:s*(v(y-x[j],p)-v(x[i]-x[j],p))),0);
 return Array.from({length:ki},(_,r)=>{let q=ki-r-1;
  return W+r*L+(L>M?0:L===M?v(C(near+q,q),p):q*(L-M)+v(C(near+q-1,q),p));}); });}
function sample(p,exp,target,ks){
 const n=exp.length, nodes=[0n];
 for(let i=0;i<n-1;i++)nodes.push(nodes.at(-1)+p**BigInt(exp[i])*BigInt(i%2&&p!==2n?2:1));
 const y=nodes[target],x=nodes.filter((_,i)=>i!==target);
 const a=direct(x,ks,y,p),b=predicted(x,ks,y,p);
 if(String(a)!==String(b))throw Error(JSON.stringify([exp,target,ks,a,b]));
 return a;
}
let count=0;
for(const p of [2n,3n,5n,7n])for(let n=3;n<=5;n++)for(let target=0;target<n;target++)for(let q=0;q<12;q++){
 const ks=Array.from({length:n-1},(_,i)=>1+(q+2*i+Math.floor(q/3)*i)%3);
 const ans=sample(p,Array.from({length:n},(_,i)=>4+5*i),target,ks);
 if(target===n-1&&Math.min(...ans)!==0)throw Error("extrapolation");
 count+=ans.length;
}
const interior=sample(2n,[8,13,19,26],1,[2,2,1]);
const later=sample(2n,[8,13,19,26],3,[2,2,1]);
if(count!==3648||String(interior)!=="17,23,-12,7,-12"||String(later)!=="23,29,7,19,0")throw Error("receipt");
```
