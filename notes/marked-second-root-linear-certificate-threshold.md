# A second marked root makes bounded quadratic identification linear

The [one-root cubic identification threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/757db85d7a09121df602e40d66588a2bdf13e2c7/research/finite-common-quadratic-norm-resultant-threshold.md) is sharp even with actual local prolongations. The bound changes if the source retains **both** branches. This distinction matters before interpreting any pair of source labels as two roots of one polynomial. We do not assume that the released paired-label operation supplies such roots.

Let F=X²+aX+b and G=X²+cX+d be distinct monic quadratics of coefficient height H≥2. Suppose at prime p at least one F-root and one G-root in Z_p agree through depth t_p. If a second, distinct F-root is also matched to a G-root through a possibly different depth u_p, record that separately. Put u_p=0 when no second root is supplied. Assume F,G irreducible over Q for the uniqueness conclusions.

## Mixed test: one mark and two marks contribute different constraints

Since Res(F,G) is the product of G at the two F-roots, every place contributes at least t_p+u_p to its valuation (with just one root over Z_p the other root also lies in Z_p by Vieta). Consequently
```
D=∏ p^(t_p+u_p) divides Res(F,G).
```
In fact |Res(F,G)|≤4H³, sharp for the unrestricted pair of integer coefficient boxes. To check it write the resultant as (d−b)²+(c−a)(bc−ad). The second term is bounded below by −4H³. For fixed a,c the whole expression is convex in (b,d), so the maximum is at a corner. At b=d=±H it is ±H(c−a)², at most 4H³. At b=−d=±H it is 4H²±H(c²−a²), at most 4H²+H³≤4H³ for H≥2. Equality holds at a=−H,c=H,b=d=H. This is not a claim that that equality example realizes the full marked depth. If the mixed D exceeds 4H³, two irreducible candidates must coincide.

## Distinct residues give a stronger linear test

At each p with two branches and distinct first digits, write the F-roots α,β. Mod p^min(t_p,u_p), evaluate G−F at both α and β. Subtract: (c−a)(α−β)=0. Because α−β is a unit, both coefficients of G−F vanish at this depth. Thus
```
D_sep = ∏_{p with distinct marked residues} p^min(t_p,u_p)
divides both c−a and d−b.
```
Above 2H the two candidates coincide, with no irreducibility hypothesis. For two branches at a ramified or colliding residue with s=v_p(α−β)>0, the same calculation gives p^max(min(t_p,u_p)−s,0) in both coefficient congruences. This loss describes what merely evaluating at the two nearby roots guarantees; if the data mark the actual two ordered roots of each monic quadratic individually, then summing and multiplying the matched roots gives **full** min(t_p,u_p) by Vieta, even when the residues collide. In the mixed test, it is essential that the two terms be from distinct F-roots. Copying an identical root observation does not double the resultant valuation.

## Sharp linear scale at a fixed prime bank

Fix a finite nonempty set of primes S and P their product. Let D=2∏_{p∈S}p^k_p with each k_p≥1, and take
```
F=X²+(1+D/2)X+P,  G=X²+(1−D/2)X+P.
```
For large D these have height H=D/2+1. Their discriminants are the respective linear coefficient squares minus 4P, strictly between successive squares once D is large, so both are irreducible. Both reduce to X(X+1) at every marked prime, with simple distinct roots even at 2. Since F−G=DX, the simple roots with the same first digits agree at each marked place through depth v_p(D). The product of observed powers is D if 2 is marked, or D/2 if it is not. For an odd-only bank simply instead choose D=∏p^k_p odd and use linear coefficients (D+1)/2 and (1−D)/2, constant P, keeping the same constant P. At the marked odd primes both linear coefficients reduce to 1/2, a unit, so the roots 0 and −1/2 are distinct. That realizes D=2H−1 in odd-only banks. Thus the two-branch coefficient barrier is linear, and its constant 2 cannot be improved asymptotically, even for an arbitrarily uneven fixed bank. This uses actual Hensel roots in both candidates.

The archive's [paired input vs residue order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e70c5e1ce0de830ab4ce936b0952139428d8256/notes/released-setoid-entropy-two-lifts-and-residue-order.md), [signed transport versus common data](https://github.com/eliottcassidy2000/abstract-structures/blob/c6af9748767d1722a5647e2e9eb745f1888dba38/abstract-concepts/matrix-path-entropy-and-signed-cancellation.md), and [two Collatz clocks](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) each motivate retaining which object the second mark measures. A second clock or repeat query need not be a second branch. Neither bound identifies an unbounded or transcendental candidate.
