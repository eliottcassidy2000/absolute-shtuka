# The residue-degree gcd controls the sharp Witt probe budget

Source edge: [P.M56484, lines 103–119](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L103-L119), read as NumberFieldPrimeSelectionBound in the [teaching edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L155-L192). As in the [finite norm bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e2fd3791424c6b4d48971f07584ead2e88e90bc/sources/heraclitus-project11-number-field-witt-norm-two-digit-certificate-20261215.md), we study a local diagnostic of the stock of actual maps, not the existence of a prime satisfying the Lean vanishing condition. At this wake the reading edition still has blob eec4499dc48977c817bf5b5d5d294f9dff7cd911.

**Claim.** Assume p unramified and known, with g primes of residue degrees f_1,…,f_g above it. Consider arbitrary F_p residue-multiplicity vectors of the d named embeddings, with their total known. The number of principal-unit probes 1+p b, with product observed modulo p², needed to recover the full vector is exactly g−1 when gcd(f_1,…,f_g)=1 and exactly g otherwise. This is optimal for **linear recovery of the whole residue vector**, not asserted optimal merely for accepting/rejecting the all-ones bank or recovering every unbounded integer list.

## Physical tests are equivariant maps

Let L=lcm(f_i), E=F_(p^L), and let T act on E as Frobenius, and on the embedding labels of each place by one cyclic step. A principal-unit product reveals, in its first nontrivial digit, the sum of the residue values weighted by multiplicity. Accordingly a test is an F_p[T]-linear map
```
M = direct_sum_i F_p[T]/(T^f_i−1) → E,
```
because increasing the embedding index applies Frobenius to the result. Conversely such a map is determined on each cyclic summand by the image of its first label, an element fixed by T^f_i and hence in F_(p^f_i). These elements can be prescribed as the residues of b independently by CRT, after identifying each residue field via its first embedding. Thus every module map is a physical principal-unit probe. By the finite-field normal basis theorem, E as a Frobenius module is F_p[T]/(T^L−1). The known-total restriction sends the desired injectivity question to H=ker ε, where ε:M→F_p adds coefficients of every label.

## When the prime packets cannot share a probe

The fixed vectors of M have basis the g per-place constant vectors. If p divides every f_i, they are all in H. One copy of E has a one-dimensional fixed space, so at least g probes are needed. If a prime ℓ≠p divides every f_i, extend scalars to an algebraic closure and choose a primitive ℓ-th root λ. Each summand has a one-dimensional λ-eigenspace, all of which is killed by augmentation because λ≠1. A copy of E again has just one λ-eigenline. So at least g probes are necessary whenever the gcd is greater than one. The g separate normal-basis tests give the matching upper bound.

## When the total buys exactly one probe

If the gcd is one, at least one f_i is prime to p. The fixed vectors then meet H in dimension g−1, which gives the lower bound. For the matching upper bound, split all modules by the irreducible factors φ of T^L−1. A nontrivial φ≠T−1 occurs in at most g−1 of the summands: if it occurred in all, a root would have order dividing every f_i and would equal one. For each φ independently, give the present summands separate slots in g−1 copies of E. Their φ-parts embed because their exponents are no higher than those of the common cyclotomic module.

For φ=T−1, choose an anchor place with p∤f_i. Its primary piece is then a simple one-dimensional summand, and augmentation there is nonzero. Drop that summand and embed the other g−1 parts in the separate target slots. Augmentation is zero on nontrivial φ-parts, so on H the missing simple coordinate is uniquely recovered from the known checksum. CRT combines these per-factor choices into actual module maps on M, hence into g−1 actual residue probes. This includes g=1,f_1=1, in which case the checksum alone recovers the vector.

Example: two unramified places of degrees two and three can share one probe after the total is given. Two degree-two places cannot; at odd p their common −1 mode is invisible to the total, and at p=2 both constant vectors lie in the checksum kernel instead. The obstruction depends on residue degree data, not on labeling a formal norm product.

The source level that remains open is its arithmetic choice of p and the terminal null-filtration vanishing. This result addresses exactly how many local linear observations are needed to lift an unordered list of residues to named multiplicity data, and establishes no transport across different primes.
