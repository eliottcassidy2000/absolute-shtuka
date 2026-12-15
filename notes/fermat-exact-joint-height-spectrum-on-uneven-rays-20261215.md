# Exact joint-height spectrum along uneven prime-depth rays

The [Baire/Haar joint gallery](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b638e90778b0dc2c82e08c7a16a329d755fc4bce/notes/baire-haar-joint-height-opposite-genericity-20261215.md) separates the two ends of the spectrum. Here every intermediate exponent occurs in every finite jet, with **exact Hausdorff dimension**, even if the marked places deepen at different positive speeds. The proof imposes each local congruence on the *same* rational direction before applying mass transference. No distribution conclusion about fixed arithmetic slopes follows.

## Statement and metric

Fix a finite nonempty set S of primes and positive real weights w_p. At integer time n put k_p(n)=ceil(w_p n), D_n=∏p^k_p(n), and W=Σw_p log p. For c=(c_p)∈X=∏Z_p define the joint lattice by x+c_p y≡0 mod p^k_p(n) at all p. Its index is D_n. Let R_n(c) denote the worst Euclidean size of the cheapest integer representative of a joint residue class. Give X the ultrametric
`distance(c,c') = exp(−W min_p(v_p(c_p−c'_p)/w_p))`.
A ball of radius exp(−W t) is given by precisions ceil(w_p t) with the closed-ball convention; strict inequalities change at most one digit per place. Its Haar mass is comparable to its radius with constants depending only on S. Hence Haar is comparable to one-dimensional Hausdorff measure (one can also see this directly from the nested cylinder partitions), and every nonempty ball has dimension 1.

For 1/2<β<1 and every nonempty finite-jet cylinder C, both sets
`{c∈C : R_n(c) ≥ D_n^β infinitely often}`
and
`{c∈C : limsup log R_n(c)/log D_n = β}`
have dimension exactly **2(1−β)** in this metric, and infinite Hausdorff measure at that dimension. The square-root exponent β=1/2 holds Haar-almost surely; the exponent 1 is attained inside every C and its set has dimension zero. The result is for each fixed positive-speed ray; neither an uncountable uniform claim over rays nor a statement for the actual 3-adic log ratio or Fibonacci shear.

## Upper bound, including nonprimitive integer vectors

In a rank-two lattice of index D_n, the shortest length λ_n and the worst residue lift satisfy R_n ≍ D_n/λ_n. Indeed a shortest basis vector extends to a reduced basis whose transverse spacing is D_n/λ_n; passage from the continuous radius to integer points costs at most √2/2, and λ_n≪√D_n by pigeonhole. Thus the event at time n implies a nonzero integer vector of length ≤L=C_0 D_n^(1−β).

Write this vector as g times a vector primitive at S, where g is the product of the p-parts of the gcd of its coordinates. For each S-smooth g≤L there are O((L/g)^2) eligible reduced vectors. If the remaining required precision at a place p is positive, the reduced denominator must be a p-unit or the equation is impossible. Each reduced vector gives at most ∏p^min(k_p(n),v_p(g))≤g fine cylinders of index D_n. Therefore the event is covered by O_S(L² Σ_g 1/g)=O_S(L²) fine cylinders. Their diameters are ≍D_n^(−1). The covering series for exponent α converges as soon as α>2(1−β) since D_n≍exp(W n). The Haar sum converges for β>1/2. The uniform lower bound R_n≫√D_n gives the endpoint β=1/2.

## The common primitive direction is ubiquitous at square-root scale

Fix 0<ε<1. At level n retain only unoriented primitive integer vectors h=(x,y) of length ≤ε√D_n with p∤y for every p∈S. Such a vector determines just one joint slope cylinder. Different directions cannot determine the same cylinder: their nonzero determinant would be a multiple of D_n and have absolute value ≤ε²D_n<D_n.

In a fixed finite jet C of index D_0, the candidate centers also satisfy x+a_p y≡0 modulo each prescribed prime power. Subject to each p-unit denominator, these conditions cut the residue density by exactly D_0. Lattice counting in these fixed residue classes and Möbius inversion outside S give
`# directions in C of length ≤L = (c_S/D_0)L² + o_C(L²)`,
where c_S=(3/π)∏_(p∈S) p/(p+1)>0. For clarity, count oriented pairs in the disk of area πL², impose density (1/D_0)∏(1−1/p), apply the coprimality product ∏_(ℓ∉S)(1−ℓ^(−2)), then divide by two. The main term follows by truncating the Möbius sum; trivial disk bounds give tail O(L²/K+L log L) after truncation at K. Thus inside C the level-n event has limiting relative measure c_S ε²: each contributing cylinder has measure 1/D_n and they are disjoint. The limsup has at least that much relative measure in every fixed cylinder. Differentiation for the nested digit filtration forces its complement to be null. For almost every tuple the directions are infinitely many distinct rational points; a direction recurring forever would give the same rational slope exactly at every place.

## Shrink the same cylinders

For each of the primitive directions h above (with no bound on length), center a ball at the shared slope −x/y. Write H=||h|| and n_h=ceil(log(4H)/(W(1−β))); take radius r_h=exp(−W n_h). In this ball the same h belongs to the joint lattice at time n_h; H≤D_(n_h)^(1−β)/4, so the transverse-spacing lower bound implies R_(n_h)≥D_(n_h)^β once H is large.

Set s=2(1−β). The enlarged radius r_h^s is bounded below by a positive constant times H^(−2). For sufficiently small ε depending only on the ray and β, any critical-scale event of the preceding section is inside the enlarged ball of its witness: its fine radius exp(−W n) is at most P ε² H^(−2), with P=∏p, by D_n≤P exp(W n). Thus the enlarged balls have full-measure limsup in every finite jet. Apply [Beresnevich–Velani, general Mass Transference Principle, §6.1 Theorem 3](https://annals.math.princeton.edu/wp-content/uploads/annals-v164-n3-p06.pdf#page=21) with g(r)=r and f(r)=r^s. The hypotheses hold on this compact ultrametric product, and r_h tends to zero when the directions are ordered by length. If the theorem is formulated with open balls, use a fixed smaller enlargement constant in the preceding containment. The original limsup has infinite H^s measure in every open ball, hence also in every finite jet. Remove the union of higher-exponent sets (e.g. thresholds β+1/j for sufficiently large j); each has smaller dimension and zero H^s measure. The exact-exponent claim follows. To reach exponent 1 in any finite jet take one common integer CRT representative as the slope at every prime; it gives a fixed primitive vector, while the upper bounds as β increases to 1 give dimension zero.

## Scope of the dictionary

This spectrum reads **joint-index height**, not a coincidence of the separate local height peaks and not a shared local minimum in each place. Finite observed marks permit a continuum of future height exponents; to control a fixed multiplicative chart one still needs its arithmetic transport or a Diophantine bound. Under the unnormalized metric exp(−min_p v_p/w_p), the dimensions above are multiplied by W.