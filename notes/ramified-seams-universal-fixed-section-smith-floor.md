# A universal fixed-section Smith floor for ramified scalar seams

The [ramified scalar seam](https://github.com/eliottcassidy2000/absolute-shtuka/blob/964845d72278383c79a0e30cadd164f06999a0f8/notes/ramified-scalar-seam-smith-budget-20261215.md) computed the Smith cost on one explicit carrier. That cost is a **componentwise lower bound for every carrier**, and several defects share one residue ledger. In tame ramification the ledger is the entire Smith profile. This is a local reconstruction theorem, not proof that the released paired-label data supply this lattice.

Let L/K be cyclic of degree n and ramification index e, θ a generator, R=O_L, S=O_K, π a uniformizer of R. Let Λ be free of rank r over R with a genuine semilinear action F (coefficient automorphism θ and F^n=1). Let G_i be any marked R-linear automorphisms satisfying F G_i=κ_i G_i F. Their norm-one scalars admit x_i∈L× with θ(x_i)/x_i=κ_i. Set j_i=v_L(x_i) mod e, g=gcd(e,j_1,…,j_s), m=e/g. Let d_1≤…≤d_r be the Smith exponents of
```
R tensor_S Λ^F → Λ.
```

**Theorem.** The rank is a multiple of m. The sorted d_i dominate, entry by entry, the list 0,g,2g,…,e−g with each term repeated r/m times. In particular the cokernel length is at least r(e−g)/2. This sharp floor is attained for every allowed rank and every specified list of scalars with these defects, even with the G_i commuting with one another. In tame ramification there is a full classification: each residue class mod g has a constant multiplicity at all its e/g positions in [0,e−1], and every such profile of total size r occurs.

## One fixed-space filtration prices all defects

Put V=L tensor_R Λ and W=V^F, a K-space of dimension r by vector-space Galois descent. For s∈Z put W_s=W∩π^sΛ, an S-lattice. Write
```
r_s=dim_(k_K)(W_s/W_(s+1)).
```
Because W_(s+e)=π_K W_s, r_s is e-periodic and the sum over one period is r. The field-repaired arm H_i=x_i^(-1)G_i commutes with F and sends W_s bijectively onto W_(s−v_L(x_i)). Thus r_s is invariant under all the defect shifts and is constant on each residue class mod g.

Now lift a basis of W_0/π_K W_0 adapted to the flag W_s/π_K W_0, 0≤s≤e. It is an S-basis of W_0 consisting of r_s vectors of valuation exactly s in Λ, for s=0,…,e−1. If a_1≤…≤a_r are those valuations, the fixed map has matrix B diag(π^(a_i)) for an integral B invertible over L. Consequently
```
B R^r / (B diag(π^(a_i))R^r)  injects  R^r / (B diag(π^(a_i))R^r).
```
The first module has elementary exponents a_i. An injection of finite DVR modules cannot decrease the count of exponents ≥k for any k, as seen by applying π^(k−1) to their π^k-torsion. Hence d_i≥a_i individually. In any interval [qg,(q+1)g−1] there are exactly r/m of the a_i. This gives the asserted sorted floor and length. The arithmetic step is not an equality of separate Smith lists: it is periodicity of **one fixed-space filtration** under all the field-repaired arms.

## When the floor is attained

For the sharp construction use x=π^g, κ=θ(x)/x, and the [explicit companion carrier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/964845d72278383c79a0e30cadd164f06999a0f8/notes/ramified-scalar-seam-smith-budget-20261215.md) for the class g in dimension m; repeat it r/m times. If G is its cyclic-shift arm, choose q_i with g q_i≡j_i mod e. The element x_i/x^(q_i) has valuation divisible by e, so dividing by a K-unit-or-uniformizer power gives u_i∈R× with θ(u_i)/u_i=κ_i/κ^(q_i). Then G_i=u_i G^(q_i) has the required scalar, and these arms commute. The fixed valuations on each copy are exactly 0,g,…,e−g. To realize the profile with contributions in a different class b mod g, twist F on a copy by θ(π^(−b))/π^(−b); it shifts those fixed-basis valuations to b,b+g,…,b+e−g and does not change the commutator scalars. Take any required number of copies of each twist.

For necessity of the full profile in the tame case, the adapted basis above has B invertible already over R. Write w_i=π^(a_i) v_i. On reduction mod π, the inertia generator θ^f (f the residue degree) acts on the v_i through F^f with eigenvalue (θ^f(π)/π)^(−a_i). The [tame inertia character](https://openmaths.org/courses/NT-LOC/NT-LOC-09.html) has order e, so unequal a_i have distinct eigenvalues. For fixed a_i=s the reduced v_i are independent over k_K by the adapted flag. They are also independent over k_L: F induces a residue-semilinear automorphism with the same scalar eigenfactor on all these vectors. If a shortest residue dependence is normalized to have first coefficient 1, applying F and subtracting forces all coefficients to be fixed by the residue automorphism, thus in k_K. This is impossible. Therefore the full list is independent mod π and the Smith exponents are exactly the adapted valuation list.

## A uniform upper limit in the wild case

If the different of L/K is π^d R, then every fixed-section Smith exponent is at most d, independent of the marked scalar defects. Let α_i and β_i be trace-dual K-bases with the α_i an S-basis of R; β_i lie in π^(−d)R. Orthogonality of the embedding matrices gives sum_i β_i σ(α_i)=1 for σ=1 and 0 for every other Galois element. For v∈Λ this implies
```
v = sum_i β_i sum_(j=0)^(n−1) F^j(α_i v).
```
The inner sums belong to Λ^F. Multiplying by π^d proves the inclusion π^dΛ⊆RΛ^F. This upper limit cannot be improved uniformly across carriers: for the regular permutation-semilinear action on R^n, invariant vectors are the tuples of Galois conjugates of elements of R. Its fixed map is the embedding matrix of an integral basis. The inverse is the transpose of the trace-dual embedding matrix, whose smallest entry valuation is −d. Thus its largest Smith exponent is d, including when all G_i are identities and every scalar seam defect is trivial.

So the scalar valuation marks give a sharp obligatory floor, while genuine wild descent may have additional integral cost. Neither property should be inferred from commuting adjoints alone.
