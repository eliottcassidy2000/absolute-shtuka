# Project 07: split conjugate shifts require weighted jets

The [original normalizing move and coefficient](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M46702.lean#L65-L95) are the same ones tracked in the [fixed-place denominator audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6907a765b71b28af19b8fa6dbdbb1a228fb1ae/sources/heraclitus_project07_conjugate_shift_exact_local_denominator.md). At a split place the two poles of the conjugate translating point need not be equal. The following calculation prices the actual transformed polynomial in the named chart; it does not construct absolute shtuka descent.

Given G=Σg_ij U^iV^j over a DVR, translate by (b,b′). Put d=max(0,−v(b)), e=max(0,−v(b′)), and M=max(0,max(di+ej−v(g_ij))). Form H=π^M G(π^−d U,π^−e V), and θ=(π^d b,π^e b′). The exact denominator of F=G(U+b,V+b′) is

`max(0, M − min_{i,j}(di+ej+v([U^iV^j]H(U+θ₁,V+θ₂)))).`

Indeed F=π^−M H(π^d U+θ₁,π^e V+θ₂). The reduction of H keeps the terms tied at the first possible denominator. If both poles are positive, the first test is that reduced face evaluated at θ; if it vanishes, the next needed datum is a weighted jet, not a second independent choice of translating point. With one zero pole, the first test retains the full polynomial in the unscaled variable, not just its constant. This is the Project 04 content read applied in the shifted frame.

## Actual split example exceeding the fixed-place model

Use K=Q(√17), where 2 splits. Choose integral ρ with valuations 0 and 1 at the two primes above 2 (CRT modulo squares suffices). In the conjugate variables take

`G=(UV)^4 + ρ U³V⁴ + τ(ρ) U⁴V³ + U⁶ + V⁶.`

It is invariant under simultaneous coefficient conjugation and exchange of U,V. At the first prime the source's unique shift b=−ρ/4 and its conjugate have pole depths (2,1), and both scaled coordinates θ are odd units in Z₂. Here M=12. The degree-eight leading term and U⁶ have weight 12, the two marked coefficients weight 10, and V⁶ weight 6. The reduced face is U⁴V⁴+U⁶ and vanishes at (1,1). Every positive-degree translated coefficient acquires at least one extra digit after substitution. The constant is 2 mod 4, because odd fourth and sixth powers are 1 mod 4 and the other terms contribute multiples of 4. The actual denominator is therefore **11**, not the weighted upper bound 12. Removing U⁶+V⁶ preserves the source’s translating point and symmetry, yet the denominator becomes 12. The split valuations, top term and marked cancellation alone do not determine the cost.

The example concerns the local conjugate chart. It does not assert that the original coordinate change has unit determinant in every arithmetical model.
