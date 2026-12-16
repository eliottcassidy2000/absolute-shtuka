# Sharp spectral distortion on the full Grassmannian and logarithmic Frobenius probes

The [six-fixture spectral repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e6f1bcbeab3ba3b40ba6fe9c7eff1e70f770b0c/notes/frobenius-six-fixture-sharp-spectral-distortion-and-log-probes.md) avoids assuming that a rank metric is squared Hilbert. A different surrogate works on **every** r-plane over the finite field of size Q. Its distortion is exactly
```
D(Q,r) = r (1-Q^(-1))/(1-Q^(-r)).
```
This is optimal for both squared Hilbert and weighted cut distances on the full Grassmannian whenever the ambient dimension is at least 2r. In particular it gives logarithmic probes for arbitrary Frobenius charts of any fixed raw rank, not just charts drawn from one finite fixture alphabet. The factor grows with raw rank; it is not dimension-free for arbitrary charts in the completed lattice.

## Projective-point cuts

Write d(U,V)=2k if their intersection has rank r-k. Map each plane to the indicator of its projective points and use the squared Euclidean distance. This is also a literal sum of cuts and equals 2(Q^r-Q^(r-k))/(Q-1). Divide by (Q^r-1)/(r(Q-1)). The resulting distance is noncontracting by concavity in k (it agrees at k=r), and the maximum ratio is at k=1, giving D(Q,r). The map is equivariant under any semilinear map of the ambient field, because these permute the projective points.

## Sharp lower bound from the matrix chart

Work in a 2r-dimensional summand and use graphs of all r-by-r matrices. Their distance is twice rank of the difference. If a squared-Hilbert surrogate has distortion D, average it over translations of the matrix chart and left and right invertible changes of frame. Its rank profile h is still noncontracting, with distortion D. In particular h(1)<=2D and h(r)>=2r.

A translation-invariant squared-Hilbert metric on a finite abelian group has nonpositive nontrivial Fourier coefficients, by applying conditional negative semidefiniteness to each character. Since h(0)=0, it is therefore a nonnegative sum of terms 1-Re chi. Averaging under changes of frame groups the nonzero characters by their dual rank j. Write rho_j(k) for the real mean character value on rank-k matrices, so h(k) is a nonnegative sum of the profiles 1-rho_j(k). Fix a nontrivial additive character of the field and use chi_A(M)=chi(tr(A M)).

For rank one, represent M=u v^t with u and v uniform nonzero. Summing over v gives Q^r-1 when Au=0, and -1 otherwise. Thus
```
rho_j(1) = (Q^(2r-j)-2Q^r+1)/(Q^r-1)^2.
```
In particular this decreases with j. At full rank,
```
rho_j(r) = (-1)^j Q^(j(j-1)/2) / product_(i=0..j-1)(Q^r-Q^i).
```
For completeness, use kernel Möbius inversion: the indicator of ker M=0 is the sum of mu(K)=(-1)^dim(K) Q^binom(dim(K),2) over K contained in ker M. This formula for mu follows by expanding product_(i=0..d-1)(1-Q^i x) using the Gaussian binomial recurrence and setting x=1. Over all M vanishing on K, the character sum is zero unless im A is contained in K, when it is Q^(r(r-dim K)). Summing over the subspaces K containing im A and using the same product identity yields the displayed full-rank mean after dividing by |GL_r|.

Since Q^r-Q^i>=Q^i for 1<=i<r, all |rho_j(r)|<=1/(Q^r-1), and the minimum rho_j(r) is attained at j=1. So all generators satisfy
```
(1-rho_j(1))/(1-rho_j(r))
  >= (1-rho_1(1))/(1-rho_1(r))
  = (1-Q^(-1))/(1-Q^(-r)).
```
It follows that 2D >= h(1) >= (D(Q,r)/r) h(r) >= 2 D(Q,r). Every weighted cut metric is squared Hilbert, so the same lower bound applies to cuts.

## One logarithmic bank for arbitrary fixed-rank Frobenius charts

Let Frobenius have order dividing n, let f(s)=d(X,Frob^s X), and form g(s) by the scaled projective-point embedding. The orbit is acted on by an orthogonal permutation, so g(s) has a nonnegative cosine-energy decomposition. Choose a bank of ceil(8 log(2n)) shifts with all nontrivial cosine averages <=1/2; independent uniform shifts and the elementary bounded-variable tail bound give existence by the union bound. The bank is independent of both X and the ambient dimension. Then
```
nearest descended rank distance <= avg_all f
  <= avg_all g <= 2 avg_bank g <= 2 D(Q,r) avg_bank f.
```
The first inequality is the [orbit-median bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/daf0049d9b6cefc80f466dca01eb330164ce678a/notes/completed-frobenius-fixed-locus-and-rank-median.md). Conversely every displacement is at most twice the nearest descended distance by the triangle inequality. At rank two the sharp embedding distortion is 2Q/(Q+1), giving the one-sided repair factor 4Q/(Q+1); the corresponding bound for a direct sum of preserved rank-two blocks also follows by addition. The embedding distortion is sharp; no claim is made that the probe factor itself is sharp. This estimates repair cost at one prime, not construction of the repair or cross-prime descent.
