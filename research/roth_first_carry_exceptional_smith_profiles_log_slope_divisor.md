# One logarithmic-slope polynomial detects the extra Smith loss

Use [the rational-center first-carry Smith theorem](https://github.com/eliottcassidy2000/math/blob/fa8c6f38ebae1fa998264a2f5d9cd42cf5e3692a/research/absolute_shtuka_roth_first_carry_rational_centers_local_smith_20261215.md). On its good squarefree prime p>d, the local chart at a nonzero rational slope a has Smith lengths floor(ej/p), 0≤j<p. At a simple root of f=F(t,1), e=1; at nonroots e≥2. Here is an exact test for the extra loss **above** that unavoidable nonroot profile, without moving either axis.

For f(t)=sum c_i t^i define the integer polynomial
```
W_f(t) = (f'(t)+t f''(t))f(t) − t f'(t)^2
       = sum_(i<j) (j−i)^2 c_i c_j t^(i+j−1).
```
If f(a)≠0 and a∈F_p^×, then
```
e(a) = 2 + ord_a(W_f).
```
Indeed the first-carry theorem gives e−1 as the contact order of tf'/f with its value at a. That order is ≤d<p, so differentiation lowers it by exactly one. The derivative of this logarithmic slope is W_f/f². The coefficient expansion follows by applying t·d/dt twice and grouping the two cross terms for each distinct pair of exponents.

## Global distribution and fixed input

If the surviving exponents mod p are i₀<i₁<…<i_(r−1) with r≥2, then the least and greatest exponent in W_f are respectively i₀+i₁−1 and i_(r−2)+i_(r−1)−1. Each extreme sum has a unique contributing pair and its coefficient is nonzero at p>d. Thus, summing over the actual nonroot unit slopes,
```
sum_(a∈F_p^×, f(a)≠0) (e(a)−2)
 ≤ i_(r−2)+i_(r−1)−i₀−i₁ ≤ 2d−2.
```
In particular at most 2d−2 rational nonroots have extra loss, and the total excess **Smith cokernel length** over the baseline e=2 is at most (p−1)(d−1). The baseline itself is not a negligible exceptional set: it loses (p−1)/2 directions at every such slope. If f is a binomial with both coefficients surviving, W_f is a single nonzero monomial, so every unit nonroot has exactly e=2, no exceptions. This includes the binomial cubic used for the full carry-table rank; a small extra-defect divisor and large table rank are different facts.

For the source's fixed primitive integer input (x,y), form the integer W_F(x,y)=y^(2d−2)W_f(x/y) before selecting p (use the integer f). At good primes p∤xyF(x,y), the original marked chart has extra loss if and only if p divides this single marked integer. If W_F(x,y)≠0, this is a finite common exceptional set, with at most log|W_F(x,y)|/log K elements above any K>1. There is no such bound from this integer if it vanishes identically at the chosen slope. A nonvanishing control: if all nonzero coefficients have the same sign and x/y>0, every term of tW_f(t) is positive. This does not impose a coefficient-sign restriction on the released Roth theorem.

This result is a valuation-gate diagnostic for keeping the original axes, not a replacement for [the two-rebased-chart repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63031b41b9f7fdefdbd6dd8230fa5b622de49f5b/notes/first-roth-carry-marked-rational-fiber-and-two-integral-charts.md). It neither makes the baseline e=2 vanish nor shows that the terminal filtration can spend a higher-Z read.

## Archive routes and replay

The [weighted elimination staircase](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md), [named-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), [Rule 90 frame census](https://github.com/eliottcassidy2000/numerology/blob/main/153/rule90-frame-pairs-and-three-scc-tilings.md), and [reconstruction frontier](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson) keep the full profile separate from a number of retained slots. The [fiber-affine Newton criterion](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) is a separate code-invariance condition: the [marked witness atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), [projected-spread lift obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md), [cap-four number index](https://github.com/eliottcassidy2000/numerology/blob/main/4/1797257298-reversal-window-and-cap-four-clock.md), and [norm-gluing question](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md) distinguish the marked lattice from its address or rank pattern.

The replay checks 55,871 nonroot unit centers over 2,447 polynomial/prime instances through p=43, including the total multiplicity cutoff. It compares the derivative-order test to the direct contact polynomial; it does not recheck the source's Lean build.
```js
function fval(f,a,p){let v=0;for(let i=f.length-1;i>=0;i--)v=(v*a+f[i])%p;return(v+p)%p;}
function vary(f,a,p){let k=0,h=f.slice();while(h.length&&fval(h,a,p)===0){h=h.slice(1).map((c,i)=>c*(i+1));k++;}return h.length?k:Infinity;}
function W(f,p){const m=Array(2*f.length-2).fill(0);for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++)m[i+j-1]=(m[i+j-1]+(j-i)**2*f[i]*f[j])%p;return m;}
let seed=1,checks=0,totals=0;function rand(p){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%p;}
for(const p of [5,7,11,13,17,19,23,29,31,37,41,43])for(let d=2;d<=Math.min(10,p-1);d++)for(let n=0;n<25;n++){
 const f=Array.from({length:d+1},()=>rand(p)); f[d]=1+rand(p-1);
 const supp=f.map((v,j)=>v?j:-1).filter(j=>j>=0);
 if(supp.length<2)continue;
 const w=W(f,p);
 let total=0;
 for(let a=1;a<p;a++){
   const fa=fval(f,a,p);if(!fa)continue;
   const tf=f.map((v,j)=>v*j),fpa=fval(tf,a,p);
   const c=f.map((v,j)=>v*(j*fa-fpa)%p);
   const h=vary(c,a,p),m=vary(w,a,p);
   if(h!==1+m)throw Error([p,f,a,h,m]);
   total+=m;checks++;
 }
 const bound=d+supp.at(-2)-supp[0]-supp[1];
 if(total>bound)throw Error([f,total,bound]);
 totals++;
}
console.log({checks,totals});
```
