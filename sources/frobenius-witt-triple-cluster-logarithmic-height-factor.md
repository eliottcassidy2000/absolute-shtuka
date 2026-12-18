# A triple cluster forces an additional depth factor

The [single-pair estimate](https://github.com/eliottcassidy2000/math/blob/68df836df221a83329564c1792b2587a55949e40/research/frobenius-witt-residual-euler-product-homogeneous-height-bound.md) sees only an exponential scale in the collision depth. With at least four jet slots, a triple cluster can already force an additional depth factor relative to its inverse Vandermonde scale. The critical three-node theorem with only two jet slots does not have this enhancement.

Use the critical three-mark model with even d>=4 and g=3d/2. At a finite place let three integral nodes be congruent modulo pi^c, c>=1. Translate their shared center to 0 (the coefficient change is integral unimodular). Write the vector test polynomial F(z)=Σ A_j z^j, with independently Haar-uniform A_j in O^3. For each h=0,...,c, use the disjoint coefficient event
```
v(A_0)>=c+h,  v(A_1)=h,  v(A_2)=0,
```
where v is the minimum coordinate valuation. This lives on the primitive shell because A_2 is primitive. Every clustered evaluation is divisible by pi^(c+h): the constant and linear terms meet the cutoff, and 2c>=c+h controls all higher terms. The event has Haar mass (1−q^(-3))^2 q^(-3(c+2h)). The three inverse-square evaluation factors together are at least q^(6(c+h)); all other integral node factors are at least one. Each h therefore contributes at least the same (1−q^(-3))^2 q^(3c). Summing the disjoint events proves
```
κ >= (c+1)(1−q^(-3))² q^(3c).
```

If all three pairwise differences in the cluster have valuation c and all other projective brackets are units, then v(Δ)=3c. For example take 0,pi^c,2pi^c with sufficiently many distinct residue classes outside the cluster. Thus no depth-independent upper bound κ<=C(q,d)|Δ|^(-1) can hold for this model. After projective normalization, the same inequality gives a lower bound (c+1)(1−q^(-3))² q^(-3c(β−1))/K(q) on the local residual factor. It does not assert that this lower bound is sharp or that the residual factor grows.

The finite-depth version retains the same bound for the primitive increment once the report precision reaches 2c: truncation no longer cuts any of the displayed lower bounds. The mechanism is the family of distinct coefficient valuations that pay exactly the same net cost. It is a local height contribution, not an absolute-shtuka height estimate.
