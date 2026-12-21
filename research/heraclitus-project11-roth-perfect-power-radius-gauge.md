# Perfect-power step ladders have a different exact radius-crossing gauge

This builds on [the critical Hausdorff gauge for all integer steps](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57109cce30507c1b8b54af257a192741122a06f9/research/heraclitus-project11-roth-radius-crossing-critical-hausdorff-gauge.md) in the real-log-degree interpolation of Project 11. Write u=ln d and keep T integral. Fix a positive integer m. Restrict the step to T=a^m, with a in any one fixed arithmetic progression of positive integers. Keep only radius levels k from any fixed infinite subset of the positive integers. Let E_m be the u with infinitely many competitive crossings under these two restrictions. For
```
h_c(r) = exp(−c(log(1/r))^(2/3)),
A = ln(2)/364, B = ln(2)/2, c* = B/A^(2/3),
```
the h_c measure of E_m is zero for c≥c*/m and infinite in every nonempty open interval for c<c*/m. The equality case is zero. This is a different cutoff for every power m, not just Hausdorff dimension zero again.

## The sparse arithmetic mesh

The exact center is u_(k,T)=s_k g(1/(αT)), with α=12/11, g(v)=2ln(1+v/2)−ln(1+v) and s_k=ceil(2^(k²−1)/1260)−1. On a fixed compact positive u interval,
```
u_(k,a^m) = s_k/(4α²a^(2m)) (1+O(a^(−m))),
|∂_a u_(k,a^m)| ≍ s_k^(−1/(2m)).
```
This follows by Taylor expanding g and its derivative; a≍s_k^(1/(2m)) uniformly on the interval. The fixed progression multiplies the gaps between consecutive a by its fixed modulus. Thus there are ≍exp((B/m)k²) centers in any fixed subinterval of positive length, with mesh bounded above and below by constants times exp(−(B/m)k²). The source band scale does not change: its log reciprocal is A(k³+k²)+O(k), uniformly in u on the compact interval. The sharp upper bound follows since the critical level cost is at most exp(−(2B/(3m))k+O(1)). For the lower bound, use the [nested-interval construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57109cce30507c1b8b54af257a192741122a06f9/research/heraclitus-project11-roth-radius-crossing-critical-hausdorff-gauge.md) on a rapidly increasing subsequence of the specified levels, substituting B/m for B in the child counts and mass bound. Both inequalities are local and uniform on the chosen compact interval.

## Joint demands with different marks

For any countable family of these requirements (each with its own fixed m, progression, and infinite list of levels), their joint limsup set is residual: use the dense union of late inner bands for each requirement, then take the countable intersection. If the exponents are bounded and their maximum is M, the joint h_c threshold is exactly c*/M, zero at equality. The upper bound is the individual requirement at M. For the lower bound, cycle through the requirements in a schedule that visits every one infinitely often, choosing a sufficiently large admissible level at each stage. The counts for that stage have coefficient B/m≥B/M in the k² exponent. Increase the levels enough to absorb the progression-dependent mesh constants and all earlier scales into o(k²). The same nested-interval estimates then yield positive measure at a strictly intermediate gauge and infinite measure at the desired gauge. If the exponents are unbounded, the joint set is still residual but has zero h_c measure for every c>0, by selecting a requirement with c*/m≤c.

These are statements in **continuous log-degree**, not existence of any integer degree satisfying one of the restrictions. The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) distinguishes that analytic continuation from the natural-degree source theorem. The [pinned reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/ExplicitCutoff.lean#L11-L38) still quantifies n,d,t over the naturals in its binary-form family; the checked upstream head f437404 is unchanged and its last commit is contributor-credit, not a change in the height formulas. This is a sharpening of the interpolated selector analysis, not an absolute-shtuka reconstruction.
