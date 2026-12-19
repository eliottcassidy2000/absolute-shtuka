# Forbidden targets determine the rank of an unbounded theta subbank

The [line criterion](https://github.com/eliottcassidy2000/math/blob/2b48b337482e595debf5c350adda827b2794077e/research/hadamard-theta-residue-multiple-forbidden-subset-sums.md) decides when a shared additive theta bank can have arbitrarily many branches. It extends to the exact number of independent directions on which unlimited multiplicities can coexist, plus a uniform bound on the exceptional branches.

Let $A=\mathbb F_p^f$, $B\subseteq A\setminus\{0\}$, and let a multiset of nonzero weights have subset sums disjoint from $B$. Mark as heavy every weight occurring at least $p-1$ times. The span $H$ of the heavy weights is disjoint from $B$. Indeed choose an independent subset of heavy weights spanning $H$; their multiplicities alone yield all coefficients in $\mathbb F_p$ independently, so their subset sums cover $H$. Therefore the greatest possible number of independent directions with arbitrarily many copies is exactly
$$
\max\{\dim H: H\le A,\ H\cap B=\varnothing\}.
$$
Every allowed subspace attains its dimension by repeating a basis arbitrarily often. Every arbitrary valid bank is concentrated in some such subspace except for at most $(p-2)(p^f-1-|B|)$ branches: outside its heavy span each individual weight appears at most $p-2$ times, and no weight lies in $B$ even once. For $p=2$ the exception bound is zero, recovering exact subspace containment; for odd $p$ it also gives a finite search once the repeated directions are fixed.

The quotient retains a precise residual constraint. Reserve $p-1$ copies of each chosen heavy basis element and remove them from the bank. Their own subset sums fill $H$. The full subset-sum set of the original bank is therefore $H+S$, where $S$ is the subset-sum set of the remaining weights. Thus the remaining weight images in $A/H$ must avoid the image of $B$, and this quotient condition is sufficient. Weights inside $H$ now project to zero and can be discarded for the test. In particular one can remove a whole saturated subbank before testing the remaining branches; a pile of individually permitted repeated directions is unsafe if their joint span meets a forbidden target.

For example with $A=\mathbb F_3^3$ and $B$ the nonzero points of a plane, some lines avoid $B$ but every plane meets it. An unbounded number of branches is possible along a line, but two independent uniformly repeated directions cannot coexist. This concerns the shared additive subset-sum model, not arbitrary graph minors or arithmetic descent.
