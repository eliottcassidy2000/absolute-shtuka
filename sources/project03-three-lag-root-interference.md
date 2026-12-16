# A three-lag root certificate that does not weaken with the absolute lag

This extends the [Project 03 source crosswalk and two-lag gap](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b4d9ec33908c7f3f963e79a5be7f1b692929aa5/sources/heraclitus_project03_skolem_characteristic_radius_and_two_lag_gap.md). The source is the characteristic-root step in Lean's [M65044](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M65044.lean#L9-L34). The atlas's [signed-resonance decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gaussian-resonance-folded-normal-crossover.md) suggests retaining a coherent block rather than pricing its terms independently; the Gaussian model itself is not used.

## Named arithmetic progressions

Suppose the characteristic equation at a nonzero root is 1 = Σ b_j z^(−j), with real coefficients. Write B(r)=Σ |b_j|r^(−j). Select three lags j,j+d,j+2d (d>0) with nonzero coefficients whose first and last signs differ. Put a=|b_j|r^(−j), b=|b_(j+d)|r^(−j−d), c=|b_(j+2d)|r^(−j−2d). After an overall sign and, if needed, replacing x by −x, their block is a phase factor times a+bx−cx² with |x|=1. For u=Re x,

    |a+bx−cx²|² = (a+c)²+b²+2b(a−c)u−4ac u².

Its exact squared maximum is the right-hand side at u=clip(b(a−c)/(4ac),−1,1). Denote its square root by M(r). Thus every root radius satisfies

    1 ≤ B(r) − (a+b+c) + M(r).

The improvement is strict at the unsigned radius: the three phases cannot align because x and −x² would both have to be +1. The right-hand side decreases strictly with r: M(r) is the maximum of the modulus of a nonconstant polynomial in 1/z on the circle of radius 1/r, and all remaining terms decrease. It ranges from infinity to zero, so its crossing of 1 gives an unambiguous tighter bound. Disjoint progressions may be used together by the same proof, subtracting all their deficits. Overlapping progressions can instead be used fractionally, with each coefficient used at most once.

## A quantitative separation from the two-lag test

For N≥2 consider the integer lag coefficients (2^(N−2),2^N,−2^N) at N,N+1,N+2 and no others. At r=2 the unsigned radius has weights (1/4,1/2,1/4); M(2)=1/√2. Every gcd of two supported lags is at most two, so the published two-lag energy certificates at 2 give at best O(N⁻²) in excess B(r)−1, hence only O(N⁻³) in the resulting positive shift of log(2/r). This is a separation from that specific telescoping estimate, not a bound on all possible two-lag methods.

In fact the true house r_N satisfies

    log(2/r_N) = (log √2)/N + O(N⁻²).

Write y=2/z and F(y)=(1+2y−y²)/4, so the equation is y^N F(y)=1. At |y|=1, max |F(y)|=1/√2, attained at ±i. Near |y|=1 the circular maximum is 1/√2+O(||y|−1|), by the polynomial's uniform derivative bound. A root near i follows by setting y=i exp(w), taking a local logarithm L(w)=log(F(i exp(w))/F(i)) with L(0)=0, and solving Nw+L(w)=C_N. Here exp(C_N)=1/(i^N F(i)), Re C_N=log √2, and |Im C_N|≤π. The map w↦(C_N−L(w))/N contracts a fixed O(1/N) disk about 0 for sufficiently large N, and its fixed point is C_N/N+O(N⁻²). Thus the smallest root modulus in y is 1+O(1/N) (and at least 1 by the unsigned bound). At that smallest modulus the circular maximum bound yields N log|y|≥log √2−O(1/N), proving the matching direction. This concerns the root input to the formal argument, not effectiveness of its zero-set cutoff.

## Arithmetic sanity replay

```js
function env(a,b,c){const u=Math.max(-1,Math.min(1,b*(a-c)/(4*a*c)));return (a+c)**2+b*b+2*b*(a-c)*u-4*a*c*u*u;}
let n=0;for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=10;c++){const e=env(a,b,c);for(let k=0;k<=200;k++){const u=k/100-1;const g=(a+c)**2+b*b+2*b*(a-c)*u-4*a*c*u*u;if(g>e+1e-9)throw Error('envelope');n++;}if(!(e<(a+b+c)**2))throw Error('strict');}
if(env(1,2,1)!==8||n!==201000)throw Error('fixture');
```
