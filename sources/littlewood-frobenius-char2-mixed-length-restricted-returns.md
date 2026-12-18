# Mixed strings require returns restricted to the named kernel

For characteristic-two self-adjoint pencils the [homogeneous diagonal depth](littlewood-frobenius-char2-homogeneous-diagonal-depth.md) becomes a list when lengths are mixed. All unrestricted diagonal returns can agree while the pencil does not descend symplectically. The exact unmarked local repair is to restrict each return to `ker N^m` for the named Jordan lengths m. This is an operational translation of [Hesselink's index-function classification, Theorem 3.8](https://pure.rug.nl/ws/files/3439006/1979MathZHesselink.pdf), not a new nilpotent-orbit classification.

On a primary space with N=A−λ, record
```
χ(m)=min { n≥0 : B(x,N^(2n+1)x)=0 for every x∈ker N^m }.
```
For fixed m the nonzero tests form an initial segment: a witness at n+1 gives a witness at n by replacing x with Nx, which stays in the kernel. In characteristic two these quadratic functions are additive, since B is alternating and N is self-adjoint. Their vanishing on a kernel is therefore equivalent to vanishing on any basis of that kernel. This is a finite matrix test with no enumeration of field points. It reads Hesselink's χ because `B(N^(n+1)x,N^n x)=B(x,N^(2n+1)x)`.

Only m equal to a present Jordan length needs to be read. Indeed, decompose orthogonally into homogeneous constituents. To see such a decomposition exists, at maximal length l use the nondegenerate form `B(x,N^(l−1)y)` on V/ker N^(l−1). A nonzero diagonal entry splits off a nondegenerate longest cyclic string. If the form there is alternating, a paired choice splits off two longest strings. Their complements are N-invariant; repeat. A homogeneous constituent of length l and top index h contributes exactly `max(0,h−max(0,l−m))` at m, by restricting to `t^max(0,l−m)V` in its ring model. The full χ is the maximum of these contributions. Equivalently, if L is the set of present lengths,
```
χ(m)=max_(l∈L) max(0, χ(l)−max(0,l−m)).
```
The equality holds because the translated ramps from the constituents give one inequality, and every ramp is nondecreasing with slopes between zero and one, giving the other.

With the Jordan columns, equality of this finite register on Frobenius-conjugate primary spaces is sufficient by Hesselink's theorem over the algebraic closure. For an actual finite-field model, at one representative per eigenvalue orbit choose an orthogonal homogeneous decomposition. Each homogeneous matrix has a prime-field nilpotent normal form from the preceding note. Reuse it at every root of the orbit polynomial, or use it over the root field and take the trace pairing. Hesselink's criterion verifies that the resulting conjugate primary spaces match the given ones. The construction concerns existence in a new internal symplectic frame, not the cross-prime gluing of a prescribed frame.

## Sharp example: unrestricted returns forget the short string

Use a conjugate quadratic pair of eigenvalues. In each primary space put one cyclic length-four string with ring form [1], giving unrestricted index 2. On the two length-two strings use the hyperbolic ring form on one side and the diagonal form diag(1,1) on the other. Both are allowed because the displayed ring diagonals give zero top coefficient on all self-pairings. The Jordan type is (4,2,2) on each side. The long string masks every unrestricted diagonal test: j=1 and j=3 both occur on either side and all higher odd returns vanish. But on ker N² the long string contributes zero, while the two short strings contribute index 0 or 1. This is a dimension-16 Frobenius failure that even the *entire* unrestricted return list misses.

The dimension is minimal. An eigenvalue orbit that fails has at least two primary spaces and each symplectic primary space has even dimension. Below eight in each primary, the only mixed case with a length-four string and a variable possible length-two part would need two length-two strings, already totaling eight. A single length-two cyclic string must be nondegenerate after the orthogonal decomposition and has forced index 1. The remaining partitions below eight are homogeneous, involve only lengths one/two, or have a paired length-three component filling the primary space. Their unrestricted index determines the entire restricted list.
