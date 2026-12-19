# How many marked thresholds can hide the whole sum?

19 December 2026. Extends the [one-threshold proper-marginal witness](https://github.com/eliottcassidy2000/abstract-structures/blob/1c16615a6f2529b02cae760b62d89857e03c2893/abstract-concepts/filtration-sum-sharp-atom-invisible-to-all-proper-ranks.md), independently of the [fixed-grid two-threshold LP](https://github.com/eliottcassidy2000/abstract-structures/blob/50469c436877b0d4e2a11b356ebf19b15f4625dd/research/shannon-sum-filtration-seams-with-fixed-grid.md) and [single-atom CDF stability](https://github.com/eliottcassidy2000/abstract-structures/blob/2af48898f0f104fe9390d196b80809031b0a43c3/abstract-concepts/filtration-sum-sharp-full-cdf-holder-exponent.md).

Let n≥3. Assume X_1,...,X_n each lie in [0,1) and every proper joint marginal is independent uniform. Write S=sum X_i, and let T be the sum of n−1 independent uniforms.

**Exact free threshold budget.** Among all such couplings and all sets E of k marked real thresholds,

    max Pr(S ∈ E) = Pr(|T − (n−1)/2| ≤ k/2).

For a prescribed E, a universal upper bound is Pr(T ∈ union over c in E of (c−1,c]); this upper bound is exact whenever the thresholds all have the same fractional part.

Proof. Since the final variable lies in [0,1), a landing at c forces the preceding sum into the displayed unit band. The union has length at most k. The density of T is symmetric unimodal, so its probability on any set of length at most k is bounded by that on the central interval of length k (integrate the lengths of intersections with centered density superlevel sets). Unimodality itself follows by iterating convolution with the centered indicator of a unit interval: the derivative at x>0 is f(x+1/2)−f(x−1/2)≤0 if f is symmetric and nonincreasing away from its center. For sharpness choose consecutive levels spaced by one whose unit bands partition the central interval. Given independent U_1,...,U_(n−1), put X_i=U_i for i<n and X_n={c_0−sum U_i}, fractional part in [0,1), where c_0 is any one chosen level. The sum lands on c exactly on its unit band, up to null endpoints. Omitting any original input leaves a conditional translate of a uniform variable modulo 1, proving that all proper marginals really are independent uniform. This argument also proves exactness for any same-phase prescribed E, even with holes between its levels.

**Full recovery needs exactly n−1 marks.** Full support on k thresholds requires their unit bands to cover [0,n−1] up to null sets, since T has positive density inside that interval. Thus k≥n−1. At equality the bands must cover without positive overlaps or spill; unit lengths force precisely the partition by integer endpoints. The thresholds are therefore {1,...,n−1}, and for almost every vector of the first n−1 inputs only one threshold is possible. This forces the same modular coupling X_n={−sum U_i}, uniquely (as a joint law). It works for the full proper-marginal requirement. For example three inputs give exactly 1 and 2, each of mass 1/2. No four-input proper-independent model can put its whole mass on two thresholds; the best two are 3/2,5/2, collecting 23/24.

**One mark short.** At k=n−2, the exact forced mass outside all the marked levels is 2^(2−n)/(n−1)!. Indeed the discarded lower and upper tails each have width 1/2; each is a simplex of volume (1/2)^(n−1)/(n−1)!. This is a finite-arity sharp gap, not a CDF tolerance assertion.

On a measure algebra each individual cut at threshold c meets the equality event in a single null weight vector, while rational interior cuts cover the strict upper set. Thus each of the atoms in question is exactly its raw-to-left-hull rank repair. This does not address finite-flag associators, joint rank recovery from finite grids, or cross-prime comparison maps.
