# Project 03: all first-digit factorial bands of the scattered one-root Smith spectrum

Extends [Weil's first-factorial-band theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b75ad7257d9155e5591d8a4ce86e54839c812099/research/weil-project03-single-root-first-factorial-band-full-smith.md) from d≤2p to **every d≤p²**, including arbitrary scattered phase banks, without assuming that successive denominator directions are independent.

## Theorem

Over an unramified mixed-characteristic DVR R with uniformizer p, let beta be a unit and J distinct nonnegative integer phase addresses. Consider d rows B_(i,j)=binom(j,i) beta^(j−i), 0≤i<d, d≤p². For each r-element subset S of J, define
```
w(S)=Σ_{x<y in S} v_p(y−x),
c_l(S)=Σ_{a mod p} min(l, #(S∩(a mod p))).
```
Then the r-th determinantal-divisor valuation, 1≤r≤min(d,|J|), is exactly
```
δ_r = min_{|S|=r} [ w(S) − Σ_{l≥1, lp<d} min(d−lp, r−c_l(S)) ].
```
The Smith exponents are consecutive differences, with δ_0=0. At d≤2p there is only the first reward, yielding Weil's formula. A ramified base extension multiplies the exponents by e. The range reaches the row immediately before p², where the second residue digit starts contributing to v_p(i!) and the argument no longer applies.

## Proof: two upper bounds and a matching lower bound at each layer

Scale out the unit beta. Let F_i(X)=X(X−1)…(X−i+1) and let L_pre be the R-lattice spanned by F_i/i!, 0≤i<d. Since F_i are a monic integral triangular basis, integral polynomials of degree <d form a sublattice O_pre; the quotient has exponents v_p(i!)=floor(i/p), by d≤p².

Fix r named columns S, let G_S=∏_{x in S}(X−x), O=R[X]/G_S and L the image of L_pre in O⊗Frac(R). Integral monic division maps O_pre onto O, since r≤d, and L/O is a quotient of L_pre/O_pre. Define
```
E_l=((p^l L ∩ O)+pO)/pO.
```
Its dimension is the number of enlargement exponents of L over O that are at least l, by writing L in Smith coordinates relative to O. Equivalently it is the dimension of p^(l−1)(L/O)/p^l(L/O). The quotient map above proves the **degree upper bound** dim E_l≤d−lp for lp<d (and zero otherwise).

The **residue upper bound** comes from a local integral basis, not merely a reduction rank. Decompose O as the CRT product over distinct residues a mod p; the factors G_a=∏_{x∈S,x≡a}(X−x) have pairwise unit resultants. In O_a=R[X]/G_a choose any ordering s_1,…,s_t of the t nodes over a; P_u=∏_{i≤u}(X−s_i), 0≤u<t, is a monic Newton basis. The ideal (p,X−a)^j in this quotient is exactly
```
span_R { p^max(j−u,0) P_u : 0≤u<t }.
```
One containment holds because every factor X−s_i is in (p,X−a). For the reverse, the Newton identity (X−a)P_u=P_(u+1)+(s_(u+1)−a)P_u (with P_t=0) increases the filtration weight (power of p plus u) by at least one; multiplying by p also increases it. Thus every product of j ideal generators expands into the stated lattice.

For i<p² with b=floor(i/p), F_i lies in (p,X−a)^b for *every* a, because its i consecutive integer factors include at least b copies of each residue. The binomial row F_i/i! therefore lies in p^−b(p,X−a)^b. In Newton coordinates the aggregate containing lattice is diagonal, with denominators bounded by p^min(b_max,u), b_max=floor((d−1)/p). It follows that E_l is supported in the local directions u≥l. Thus dim E_l≤Σ_a max(t_a−l,0)=r−c_l.

For the **matching lower bound**, p^−l F_(lp)(X) X^j belongs to L_pre for every 0≤j<d−lp. Indeed all monic falling factorials F_i for i≥lp span the multiples of F_(lp) of degree <d, and each v_p(i!)≥l. Reducing p^l times these rows modulo p gives (X^p−X)^l X^j in O/pO. The annihilator polynomial of their common generator is G_S mod p divided by its gcd with (X^p−X)^l, of degree r−c_l. Consequently their span has dimension min(d−lp,r−c_l). This attains both upper bounds simultaneously, proving the exact layer dimensions.

Finally the length of L/O is the sum of dim E_l. Evaluation of the remainder basis at the r actual nodes is the square Vandermonde of valuation w(S). The evaluated row lattice therefore has determinant valuation w(S)−length(L/O). This is the gcd valuation of all maximal minors at those named columns. Minimizing over S gives the displayed formula and all nonzero Smith exponents.

## Computation and structural signatures

I compared the fixed-S maximal-minor valuation against direct modular Smith elimination in 15,000 independently drawn banks at p=3,5,7, depths p+1 through p², with 1–10 selected nodes below 100 and r≤d. No mismatch. The proof above is independent of the sampling.

At p=3,d=9, the bank (0,3,6,9,12,15,18,21,24) has w=45 and rewards 6,3, hence determinant valuation 36. Replacing its last node by 27 gives w=47, same rewards, and valuation 38. The bank (0,1,3,4,6,7,9,10,12) gives w=19 and rewards 6,3, hence valuation 10. The actual Smith factors for any retained subset follow by taking the same minimum for each r.

The minimization remains a residue-trie algorithm: each occupied first-level residue with t selected nodes contributes min(l,t) to c_l at layer l, whereas all positive-depth trie nodes contribute binom(t,2) to w. Thus only a clipped first-level histogram and the deeper collision budget are required; one need not retain arbitrary polynomial-coefficient relations through the whole bank.

## Provenance and archive bridges

- [November prime-power phases and Newton defects](https://github.com/eliottcassidy2000/math/commit/1f14c86a0b34b1ef22070d010477cc902409466d) motivates the valuation-sensitive Newton basis.
- [Newton-LCA and Petersen carriers](https://github.com/eliottcassidy2000/math/commit/f9738023f6dd37012c76d40887e21b71017f1f79) motivates keeping the actual common first-level residue, then paying deeper collisions in the trie.
- [Session 44 ternary Newton guard compiler](https://github.com/eliottcassidy2000/math/commit/96981b156130c8bf546ed1bcba2ea3b16c020316) motivates proving separate degree and residue budgets, and constructing rows realizing both rather than merely counting available dimensions.

Source crosswalk: Weil's cited note connects the unit-root auxiliary readout to M10217 in Project 03. This extends the integral phase-bank theorem in that same local model. It does not assert mixed-unit-root Smith layers, the second residue digit beyond p², or a global arithmetic descent.
