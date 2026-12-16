# Marked Gram determinants retain every integral Smith boundary

The [complete-clock Smith calculation](complete-clock-smith-fibers-and-prime-power-erasure-weights.md) and the [paired projective clocks](projective-pairs-all-minimum-banks-antipodal-smith.md) distinguish a free cut from a torsion direction. Here is a Gram-matrix dictionary that extends to any rectangular marked comparison, including several winding axes, and gives a compact determinant evaluation test at a chosen prime.

Let A be an integral matrix with m named physical rows and n named variables. Give each row its own weight x_i and each variable its own weight y_j. Set X=diag(x_i), Y=diag(y_j). Consider
```
P(t) = det(I_n + t Y A^T X A).
```
The coefficient of t^k x_S y_T, for |S|=|T|=k, is exactly det(A[S,T])². Indeed expansion of the determinant into principal minors gives the y_T factor; Cauchy–Binet on each such minor separates the row subsets. Consequently the content of the homogeneous t^k coefficient is Δ_k², where Δ_k is the gcd of the integer k-minors of A. The highest nonzero grade is the rational rank r. Set Δ_0=1; the entire list of nonzero Smith factors is Δ_k/Δ_(k−1), k=1,…,r. This is reconstruction of the Smith profile, not reconstruction of the signs of individual minors.

Erasing rows is exactly setting their weights to zero. For a single normalized winding and a connected survivor, the top content is the square of the winding gcd. For an arbitrary survivor matrix one may keep its root and all recorded coordinates, without manually eliminating isolated components: missing grades and nonunit content distinguish free rank loss from torsion. Two independent sets of weights are needed in this argument, since marking rows alone would still sum different column minor squares in each coefficient.

## Why an ordinary numeric Gram determinant is the wrong integral read

Take two forward triangular rings joined at one common vertex. Their normalized winding is one on each ring. With one root removed, the matrix (incidence, normalized carry) has five columns and six rows. Omitting any single edge leaves a connected spanning unicycle of winding one, so all six top minors have absolute value one and the named rows span integrally. Setting both marker sets to one gives det(A^T A)=6. That scalar vanishes modulo 2 and modulo 3 even though there is no torsion at either prime. The exact multivariate coefficient content is 1: it detects the lattice, not an accidental sum of counts.

## A small generic local read instead of expanding the polynomial

Let p be a prime and retain r as above. Lift independently sampled uniform weights from F_q (q a power of p) to integers of an unramified local extension, with their stated residues. Let b_k be the coefficient of t^k of the evaluated P(t). Always v_p(b_k)≥2v_p(Δ_k). After division of the formal coefficient by p^(2v_p(Δ_k)), at least one monomial coefficient is a unit. Thus, over F_q, its reduction is a nonzero polynomial of degree 2k. The elementary polynomial zero bound gives
```
Pr[v_p(b_k) > 2v_p(Δ_k)] ≤ 2k/q.
```
In particular a single evaluated marked Gram determinant returns **all** local Smith valuations with probability at least 1−r(r+1)/q. This is a local finite-precision claim: smaller coefficients must be read to sufficient p-adic precision to distinguish zero from the claimed valuation. Taking the smallest valuation across repeated evaluations cannot understate the truth. A larger residue field addresses finite-field cancellation; it does not change the underlying integer lattice or choose a different graph. The statement works even at a prime dividing the clock length when A is built from the normalized comparison rows before reduction.

This transfers the graph distinction between winding witnesses and parity-only erasure into a bidirectional Gram/Smith dictionary. It does not construct an absolute shtuka or supply a global positive intersection form.
