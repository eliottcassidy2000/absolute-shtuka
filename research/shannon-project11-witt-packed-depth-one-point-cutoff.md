# Packing depth-one Witt lanes makes point transport cheaper

The single-lane point-retraction comparison leaves a different question: can several lanes share one field coordinate? Yes. Let q=p^f, Q=q^e, and use m unit-weight depth-one coordinates with 1≤m≤e. At the full target cutoff (any N>m(q−1)), the sharp strict source cutoff for a point retraction F_Q^m→F_q^m is

    1 + Q − Q/q^m.

This is true even if arbitrary set retractions are allowed rather than additive ones. It can beat the coordinatewise relative-trace cutoff 1+m(q−1)Q/q. The proof is about finite polynomial actions, not integral descent.

## Lower bound: the smallest fiber

Full target cutoff means all polynomial functions on F_q^m are readable, including single-point indicators. A surjective point retraction has a fiber of size at most Q^m/q^m. Its indicator on F_Q^m is a nonzero polynomial function with at least Q^m−Q^m/q^m zeros. A polynomial in m variables of total degree L<Q, not identically zero, has at most L Q^(m−1) zeros on this grid: this is the usual root-counting induction, separating the leading coefficient in the last variable. Thus the smallest fiber needs degree at least Q−Q/q^m. Taking the strict source cutoff gives the asserted lower bound.

## Upper bound: pack then decode

Choose F_q-linearly independent α_1,...,α_m in F_Q and set S=Σ_i α_i F_q. Choose an F_q-subspace K complementary to S in F_Q. Its root polynomial P_K(z)=∏_(u∈K)(z−u) is q-linearized of degree q^(e−m)=Q/q^m. One elementary induction starts with P_{0}(z)=z and uses

    P_(K+F_q v)(z) = P_K(z)^q − P_K(v)^(q−1) P_K(z)

for v outside K. Hence P_K maps S bijectively onto its full image and kills K. For source x, pack the coordinates into z=Σ_i α_i x_i, take P_K(z), and decode back to the unique tuple in F_q^m with that image. This is an additive retraction: on a target tuple the packed value already lies in S. Every target function, after decoding, is a univariate function on q^m points and interpolates in degree at most q^m−1. Composing with P_K and the packing linear form gives total degree at most (q^m−1)Q/q^m, as required. No subfield of order q^m inside F_Q is necessary: only an m-dimensional vector subspace is used.

Example: q=2, Q=4, m=2 gives sharp strict source cutoff 4, not the coordinatewise cutoff 5. Pack x+αy for α∈F4\F2. The four binary tuples have distinct images, so their complete point register needs only cubic interpolation. This is different from same-cutoff splitting of the operator algebra: it explicitly transports translation points, at the cost of mixing lanes.


## Arbitrarily many lanes: pack in blocks

For general m, write m=ae+b with 0≤b<e. The exact strict source cutoff is

    1 + a(Q−1) + Q − Q/q^b.

For the upper bound, partition the lanes into a full batches of e and one batch of b if b>0. The construction above uses a single field coordinate per batch. Tensor products of indicator functions for the batches give all target functions and cost at most the sum of their individual degrees. The empty residual batch has zero cost.

For the lower bound, reduce a polynomial in each variable to degree <Q, which never increases total degree. If its lexicographic leading monomial has exponents u_i, then its support on the grid has at least ∏(Q−u_i) points. To see this inductively, the leading coefficient, as a polynomial in the remaining coordinates, is nonzero on at least the product of their factors; for each such choice the first coordinate has at least Q−u_1 nonzeros. At fixed bound on Σu_i, the product is minimized by packing exponents to Q−1 and leaving at most one remainder: if 0<u≤v<Q−1, moving one unit from u to v lowers the product of their two factors. Thus at total degree a(Q−1)+t, 0≤t<Q−1, support is at least Q^(m−a−1)(Q−t), with the full endpoint interpreted as support one. Comparing this bound with the smallest fiber's size Q^m/q^m proves exactly the stated threshold, including b=0 by stopping on the block endpoint. The upper-bound packing is still additive, although the lower bound allowed arbitrary retractions.
