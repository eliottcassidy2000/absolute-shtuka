# Fine rounding from coarse phases: exact refill and sharp sparse cost

The original Project Zeros source has two complementary rules: [M53332](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53332.lean) w035470 fuses the sum of two nondecreasing scalar maps of **one** filtration into the sum of their induced filtrations; [M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L58) w559687 computes squared distance between such maps by their same-input squared difference. Together these give an exact coarse-to-fine refill using a bank of phases. This avoids following the [rounding composition that accumulates drift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/406150235e9371cd6408446ebe6565ff2ec623bb/sources/project-zeros-nearest-rounding-composition-parity-and-drift.md). It uses arithmetic averaging of outputs instead.

Fix a fine width δ and a coarse width Δ=kδ. At phase r=0,…,k−1, put c_r=c+rδ and let

    M_(Δ,c_r)(t) = c_r + Δ floor((t−c_r)/Δ) + Δ/2.

This is the midpoint relabeling of the source floor map: its **cuts** are still exactly c_r+ΔZ. The analogous fine map is M_(δ,c).

## All phases: an exact identity on the same object

The fine map is exactly the equal-weight average of all k coarse midpoint maps, pointwise including cuts with the upper-cell convention. On each fine cut precisely one summand jumps; its contribution to the average is Δ/k=δ. The differences are therefore constant. Each midpoint error has zero mean over one coarse period, giving constant zero. This combines all phases of the *same* input, not k independent copies of an arithmetic object.

Within the k named phases it is also necessary to keep every phase with weight 1/k to obtain exact pointwise recovery: only its own summand jumps on that residue class. With uncentered floors the corresponding average instead gives the fine floor minus (k−1)δ/2, and the source's [translation identity w795778](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53332.lean) accounts for that constant when translation is allowed. Nonnegative weights preserve monotonicity; the source same-object sum identity can be iterated on the weighted scalar maps.

## Only m phases: exact optimum and the right weights

Select m≥1 named phases with clockwise integer gaps g₁,…,g_m summing to k; a single selected phase has gap k. Use nonnegative weights that sum to one. Let μ have finite mass M and use a single uniform shift on a coarse period for all the maps. The smallest possible **averaged squared distance** of the weighted coarse bank from the fine map is

    (M δ²/(12k)) Σ_i g_i(g_i²−1).

For each gap there are g_i consecutive fine cells on which the error values form a step-δ descending arithmetic progression: the weighted coarse map does not jump there. Its sum of squared errors is minimized by centering it around zero, giving δ² g_i(g_i²−1)/12. All those local minima are simultaneously achieved: at the phase between gaps g_(i−1),g_i, assign weight (g_(i−1)+g_i)/(2k). The actual jump in the error is then Δ times this weight minus δ, exactly the jump between the two centered progressions. The actual error and the desired centered error consequently differ by a constant, and their common zero mean forces equality. Averaging a single shift against the input law gives the mass factor. This also proves a sharp worst-law guarantee for the weighted bank followed by the best common shift, because a uniform law on a coarse period gives the same cost for every shift.

If the m phase positions are also free, the sharp choice makes the gaps differ by at most one, by strict discrete convexity of g³−g. The loss is then read directly from the quotient and remainder on dividing k by m. For k=12 and m=5, gaps 2,2,2,3,3 give loss **11δ²/24** per unit mass. Choosing the five weights uniformly is not required and need not be optimal. With all twelve phases the loss is zero.

The finite comparison is explicit enough to test an arithmetic candidate: if it provides only part of a phase bank, check which named phases survive and whether the weights are admissible, rather than treating a scalar marginal count as an exact refill. This result uses a same-object algebra operation present in Lean. It does **not** identify which prime comparisons can be realized on the same filtration or whether they allow the required midpoint translations or weights.

## Integer check of all phase subsets through twelve

```js
let banks=0,exact=0;
for(let k=1;k<=12;k++)for(let mask=1;mask<1<<k;mask++){
 const S=Array.from({length:k},(_,i)=>i).filter(i=>mask>>i&1),m=S.length;
 const G=S.map((r,i)=>(i+1===m?S[0]+k:S[i+1])-r);
 const w=G.map((g,i)=>g+G[(i+m-1)%m]);
 let total=0;
 for(let j=0;j<k;j++){
  const z=S.reduce((n,r,i)=>n+w[i]*(2*r+2*k*Math.floor((j-r)/k)+k),0)-2*k*(2*j+1);
  total+=z*z;
 }
 const sum=G.reduce((n,g)=>n+g*(g*g-1),0);
 if(3*total!==4*k*k*sum)throw Error([k,S,total,sum]);
 if(total===0)exact++;
 banks++;
}
if(banks!==8178||exact!==12)throw Error([banks,exact]);
```
