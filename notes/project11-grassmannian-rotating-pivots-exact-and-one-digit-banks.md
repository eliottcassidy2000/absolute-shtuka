# A shortened return can make every residue quotient uniquely optimal

This generalizes [Hadamard's rotating rank-one pivots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d780cb01edf5f46ad4a51a5e6419d2c31ade2999/notes/project11-rotating-shortened-pivots-no-common-smith-basis.md). Work over a DVR R with uniformizer π and finite residue field F_q. Take a return domain R^d, a primitive rank-r other edge, and the same shortened-target model. A fixed split quotient f:R^d→R^r saves length len(R_n^r/f(K_n)), where K_n is the integral preimage of the shortened return kernel at precision n. Let U be the r-dimensional span of the rows of f mod π.

Choose **any finite sequence** W_i of r-dimensional subspaces of the residue dual. The clock below has:
```
precision 2i−1:  saving = r(i−1) + dim(U intersect W_i)
precision 2i:    saving = ri for every quotient.
```
Thus the optimum at odd precision names exactly U=W_i, irrespective of the higher digits of the quotient. In particular one can force a repair bank to contain every point of the residue Grassmannian Gr(r,d), not just the coordinate subspaces of a basis.

## Construction with one extra block resetting the whole domain

In the target, add independent marked and reset blocks for each i. The marked block has r coordinates: lift a basis of W_i to linear forms, multiply all by π^(i−1), and let incoming-tree shortening kill π^(2i−1) in each target coordinate. The reset block has d coordinates: use the usual coordinate forms times π^i, and kill π^(2i) there. As in the rank-one construction, a diagonal incoming leaf realizes each specified ideal.

More explicitly, a coordinate with multiplier π^a and killed level b requires its linear form to vanish modulo π^max(0,min(n,b)−a). At time 2i−1 every condition outside the i-th marked block has exponent at most i−1. The previous full reset block already imposes all coordinates modulo π^(i−1) (trivially for i=1). The i-th marked block alone adds the W_i conditions at exponent i. At time 2i the i-th full reset forces all coordinates to exponent i, and no other block has larger exponent. Thus
```
K_(2i−1) = π^(i−1) { x : x mod π belongs to Ann(W_i) },
K_(2i)   = π^i R^d.
```
At an odd precision, f(K_n) contains π^i R^r. At the next layer up, the annihilator of the image of Ann(W_i) under f mod π has dimension dim(U intersect W_i); this is simply the subspace of f's row space that vanishes on Ann(W_i). Counting the resulting one-digit quotient gives the formula. At later precisions after the final reset, that last kernel persists; no extra obstruction is hidden in the tail.

## Permit a small approximation: an exact bank threshold in dimension 2r

Run the full clock over all r-spaces W. A bank of quotient rows U_1,…,U_m has worst loss from the optimum equal to the largest value of min_j (r−dim(U_j intersect W)). So approximation is not selecting a common diagonal form: it is precisely a covering question in the named Grassmannian.

When d=2r, the least number of bank entries that brings the loss below r is **exactly q+1**. Fewer entries allow a common complementary r-space W. To prove this, build W one dimension at a time while keeping its intersection with each U_j zero. At a step with current k-space S, k<r, avoid the union of U_j+S. These are proper subspaces. At most q proper subspaces cannot cover F_q^(2r): each has at most q^(2r−1) elements, and they all contain zero. The greedy construction therefore finishes.

For the upper bound take the pencil of all q+1 r-spaces between a fixed (r−1)-space and a fixed (r+1)-space. Any W of dimension r meets the larger space nontrivially, and its nonzero intersection vector belongs to some pencil member. This yields a bank of loss at most r−1. Exact optimality (loss zero) still requires every r-space. For instance at q=2,d=4,r=2, **three** quotients keep the loss at most one, but **35** are necessary for zero loss. The pencil construction is a residue witness for approximation, not a shared optimal integral pivot.

Archive checks: [the punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) also distinguishes partial protection from covering every marked direction; [the hidden-lift comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) likewise keeps a named residual subspace rather than just its rank; and [the realized-gcd cover atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/erdos25-fractional-realized-gcd-core-cover.md) uses a different cover problem where available cores matter, not an equality of problems. This is a local cyclic module model, not an assertion about the source-selected comparison or the infinite prime array.
