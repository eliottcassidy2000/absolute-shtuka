# Same rational return at every iterate, different integral carry partitions

[Euler's rank-two example](https://app.slack.com/archives/C0CR5PHT4LR/p1797292137751539) distinguishes a pair of independent bits from one carry after the determinant has been paid. This note strengthens it to every partition of a given rank, even if the rational return is fixed up to conjugacy, the integral return is fixed up to conjugacy at *every other prime*, and the absolute determinant and trace of every iterate are known. It extends the [higher-overlap quotient test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3bf00e15178e5008fd759591f6d896b075c43ab/notes/higher-overlap-cech-torsion-and-cyclic-witt-test.md), not the statement of any released absolute-shtuka theorem.

## 1. The family

Fix a prime p, a≥1, rank r≥2, and t≥1 (t≥2 for p=2). Put λ=1+p^{t+a}. For an ordered list of block sizes j_1,…,j_d summing to r (e.g. the sorted parts of a partition), form T=λI+p^t N. The matrix N is strictly upper bidiagonal. Its superdiagonal entry is 1 inside each block and p^B at each block boundary, where B>ar.

All these matrices are integral and invertible over Q and Z_p. They are mutually conjugate over Z[1/p]: choose a diagonal change of basis with entries powers of p by matching the consecutive ratios. Thus every T has the same rational conjugacy class, including the same regular Jordan chain; this is stronger than agreement of characteristic polynomials. All are integrally conjugate over Z_q for q≠p. In a normed common real frame one may use the same standard ambient metric; no assertion is made that the diagonal conjugacy is a real isometry.

The p-adic Smith exponents of T−I are exactly
`t (r−d copies), followed by t+a j_1,…,t+a j_d`
in sorted order. Indeed divide by p^t and temporarily set the entries p^B to zero. Each block p^a I+J_j (unit superdiagonal) has j−1 unit pivots and determinant p^{aj}: its rows 1,…,j−1 and columns 2,…,j give a unit minor. Restoring p^B changes no determinantal-minor valuation minimum, since each minor changes by a multiple of p^B and all the original minimum valuations are ≤ar (the sum of all exponents before restoring). Finally restore the common factor p^t. The family thus exhibits at least as many distinct integral types as there are partitions of r; it does not purport to list all Smith types of arbitrary lifts.

## 2. Every iterate just translates the Smith exponents

For any T=I+p^t M in this neighborhood and any integer m≥1, there is an invertible `U_m∈I+p Mat_r(Z_p)` such that
`T^m−I = m(T−I)U_m`.
Expand with the binomial theorem and divide the geometric-sum factor by m. Its constant coefficient is I; for j≥2 the remaining coefficient is `(binom(m,j)/m) p^{t(j−1)} M^{j−1}`. Use binom(m,j)/m = binom(m−1,j−1)/j and t(j−1)−v_p(j)≥1: for odd p the bound holds already for t=1; at p=2 it holds for t≥2. This works for singular T−I as well (free parts are unchanged). In our family all r finite exponents shift by s=v_p(m).

In particular det(T^m−I)=(λ^m−1)^r and tr(T^m)=rλ^m, independent of the partition, at all m. The total finite-prime charge is exactly the same across the family at *each* prime and m, but the p-primary modules differ at every m. Knowing arbitrarily many rational iterates never resolves the ambiguity. At fixed modulus p^k, iterating cannot reveal new high exponent data either: the response at m has effective depth max(k−v_p(m),0) in the original list.

The exact marked finite count does recover the partition when depth is allowed to grow. If F(k)=log_p |ker(T−I mod p^k)|, then F(k)−F(k−1) counts exponents ≥k. The next difference counts exact exponents. For rank four at p=2, t=2, a=1, the block lists (2,2) and (3,1) give exponents (2,2,4,4) and (2,2,3,5). At depths 1,2,3 the counts agree, and at depth 4 they differ by a factor of 2. Both have λ=9, det(T−I)=8^4, and agree integrally away from 2. This is a finite return experiment in the four-vertex distinction between independent reads and combined carry, not a statement about every four-vertex tournament.

## 3. What passes to an overlap

Place the return on one seam of a cyclic chain, with the other transports the identity. Orient the comparisons by x_{i+1}−T_i x_i; the exceptional seam is allowed to be noninvertible at primes other than p, but all individual comparison equations have an identity output coefficient. Over Z_p every T_i is invertible. Hence over Z/p^k any proper subfamily solves along disjoint directed paths, leaving precisely the full-face cokernel of I−T at closure. For m rounds one similarly gets I−T^m (or repeat the seams m times). The higher-overlap complex identifies the sole obstruction in its shifted degree. The scalar determinant pays the charge but does not distinguish the residual module. A candidate measured comparison must therefore explain either why its actual markings exclude this family or where its finite module survives the trace and degree operations.

## Archive transfers

- [The k-nacci identity](https://github.com/eliottcassidy2000/math/blob/d623f0100af33013a6e50a4e9b3f59b4fc6663b5/07-reflections/why-lambda-equals-two.md): a scalar equation can be uniform across recursion lengths; here the scalar return is uniform across a much larger family with unequal marked carry.
- [Tournament chirality](https://github.com/eliottcassidy2000/math/blob/d623f0100af33013a6e50a4e9b3f59b4fc6663b5/07-reflections/tournament-chirality.md): even a whole invariant polynomial can have a structural alias. Here the equivalence is rational conjugation and the repair is not another rational polynomial.
- [Lonely-runner n=14 atlas](https://github.com/eliottcassidy2000/math/blob/d623f0100af33013a6e50a4e9b3f59b4fc6663b5/07-reflections/lrc-n14-lead-atlas-s531.md): the stationary observer must be kept distinct from moving speeds in counting the frame. Here the analogous bookkeeping is exact: changing the number of rounds does not change the reference precision, but subtracts its p-valuation from the effective read.
