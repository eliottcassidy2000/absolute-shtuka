# One barrier sweep replaces the weighted Witt alias product search

The [alias graph](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3bc59d8340f1b53fbdfa25794f936f4f4bcb5a7/research/heraclitus-project11-finite-field-witt-intersection-alias-graph.md) computes intersections of finite-field operator spans in a common weight-truncated ambient basis. [Riemann's coordinate descent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09fd387a10d556492e2802f4bb156edb46350a06/research/riemann-project11-weighted-alias-component-descent.md) identifies each component by its least terminal vector and gives exact finite formulas using one-dimensional barriers. Here the remaining product over lanes is eliminated: **one scan of one-dimensional breakpoint values gives the exact last obstruction, and polynomial convolutions give the entire dimension profile**. This works with any finite family of subfields and positive integral lane weights.

## Finite barrier data

Let a be the smallest positive alias period. For x∈{0,…,a}, let H(x) be the least slice maximum allowing a one-dimensional path from x to a lower exponent, with H(x)=∞ if none exists. Write
```
D_i(x)=w_i(H(x)−x),   W(x)=Σ_i w_i x_i,   J(x)=min_i D_i(x_i).
```
Recall the strict-cutoff criterion: a short vector contributes one intersection basis element exactly when W(x)<N≤W(x)+J(x). A finite J means an excess component, because its strictly smaller common-field canonical representative also fits the cutoff. Every finite D_i is a positive integer.

For clarity, the descent criterion does not assume independent field choices for a simultaneous move. Split each such move into coordinate decreases then increases, using the same field for each step. At a terminal vector, freeze others to that vector and take each one-dimensional component. Their product contains every reachable vertex: each coordinate in it is at least the corresponding terminal coordinate, so a move valid with actual other coordinates remains valid with others frozen at their minima. This proves the unique terminal vector and justifies counting it once.

## Exact last bad cutoff without a product over lanes

Let Λ be the distinct finite values among the individual D_i(x). For λ∈Λ set
```
M_i(λ)=max{x∈[0,a] : D_i(x)≥λ}.
```
Retain λ only when some D_i(x)=λ for at least one coordinate. For that λ, compute
```
B(λ)=λ+Σ_i w_i M_i(λ)
       − min_(i,x : D_i(x)=λ) w_i(M_i(λ)−x).
```
Then the last bad strict cutoff is max_(λ∈Λ) B(λ). If Λ is empty there is no bad cutoff. This is an optimization over the *minimum* barrier, not over all coordinates jointly: when J=λ, exactly one coordinate need be forced to provide a λ witness. For a fixed witness all other coordinates can simultaneously take M_i(λ); their capacities are independent until the final cutoff is evaluated. Take the least sacrifice among the witnesses. At a maximizing vector, W<N holds at N=W+λ because λ>0, so the predicted last defect really occurs. After this cutoff all finite-J terminal vectors are gone. The sweep is polynomial in the number of lanes and the size of their one-dimensional tables, not in the number of product vectors.

## Exact dimension profile by convolutions

Sort Λ increasingly and append ∞. For each such threshold define the integer polynomial
```
P_λ(z)=∏_i Σ_(x : D_i(x)≥λ) z^(w_i x).
```
For a finite λ with next threshold λ⁺, Q_λ=P_λ−P_(λ⁺) counts vectors with J exactly λ by weight. Its contribution at cutoff N is the sum of coefficients in degrees N−λ,…,N−1. The common-field dimension is the coefficient sum of P_∞ below degree N. Equivalently the formal generating series of the excess dimension over cutoffs N≥1 is
```
Σ_(λ finite) (z+z²+⋯+z^λ) Q_λ(z).
```
This describes both losses and later recoveries without equating successive operator spaces. Standard truncated convolutions compute a requested range in pseudo-polynomial time in the retained weight degree. The sharp-last-cutoff sweep does not need these convolutions.

## An asymmetric example: F₈ and F₃₂ at p=2

The periods are 7 and 31, with gcd 1. On positive exponents write t=x−1. Contract the 7-steps. The seven residues 0,…,6 have moves t→t+31 mod 7 born at t+31, in ascending t. A union of two components kills the larger minimum. The first slice maxima to reach smaller representatives in t-coordinates, for t=1,…,6, are (35,36,31,32,33,34); equivalently the surcharges are (34,34,28,28,28,28). Coordinates of exponent 0 or 1 have infinite surcharge.

At weights (1,2) the last defect is **N=75**, so all cutoffs N≥76 give exactly the F₂ operator span. At N=75 the terminal excess witness has exponents (1,3), weight 7 and barrier 68. Its first escape costs exactly 75 and strict truncation excludes it. The previous general sufficient bound is N>81. For equal weights (1,1), the last bad cutoff is 42, so the improvement is not automatic for every lane weighting. Direct disjoint-set comparison on the uncompressed weighted lattices checked 5,228 small slice budgets for coprime abstract period pairs with 2≤a≤7, a<b≤13 and weights (1), (1,1), (1,2), (1,3), (2,3), or (1,1,2); the threshold predictions agreed. These abstract periods also test cases not of prime-power origin.

This is about finite operator-span overlap and a weighted cutoff. It gives no arithmetic descent, coefficient-field reconstruction, or absolute-shtuka comparison theorem.
