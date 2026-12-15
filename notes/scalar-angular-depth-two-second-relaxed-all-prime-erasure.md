# Second-relaxed angular erasures at every odd prime, depth two

For B=(Z/p²)², p odd, use the **transpose convention**, with conductor weights on the input columns of the angular map of weight j, 1≤j≤p−2. Set k=p−1−j. Allow a change p x at each shallow (order-p) mark and y at each deep (order-p²) mark; these are two digits earlier than their singleton thresholds p³ and p². A coordinate is primitive if its normalized change x or y is nonzero modulo p. Count all nonzero changed coordinates, not only primitive ones.

* If a shallow mark changes primitively, the exact minimum support is **p+k+1=2p−j**, even if deep marks also change primitively.
* If a deep mark changes primitively, the exact minimum is **p(k+2)=p(p+1−j)**, even with arbitrary shallow marks.
* A third relaxation has no primitive coordinate at either depth (with allowances normalized by the reciprocal inverse). Equivalently the unweighted reciprocal matrix has no primitive kernel modulo p³.

At p=3 these give 5 and 9, the [direct ternary calculation](https://github.com/eliottcassidy2000/math/blob/8fbc48bd9dbe1ba7ab2120d4a5af3df6be981e52/research/ramanujan_angular_ternary_second_relaxed_erasure_threshold.md). At p=5, j=1 gives 9 and 25; j=3 gives 7 and 15.

## Reciprocal block conditions

As in the [first-relaxed calculation](https://github.com/eliottcassidy2000/math/blob/86f8c2e5e9d91c3247a0a42e61409b12d4c114a5/research/ramanujan_angular_balanced_first_relaxed_erasure_distance.md), apply the angular inverse and remove the conductor factors from its columns. Let A be its elementary matrix of weight k on the p+1 parents. On a sibling fiber the deep-to-deep matrix D is the cyclic convolution by the Teichmüller values of x^k, using value zero at x=0 and allowing a constant chart unit. If y_P is the p-vector on that fiber and s_P is its coordinate sum, the exact normalized equations are

    A s = 0 mod p²,
    D_P y_P = −(A x)_P · 1 mod p².

The two mixed blocks are the elementary matrix pulled back from mothers and children; the shallow-to-shallow block is zero because the pairing of two order-p marks at ambient depth two is trivial. The reciprocal elementary matrix A' has weight j; A'A and AA' are p times units (using the alternating identification). Modulo p the columns of A are degree-k homogeneous power evaluations on P¹, so the kernel has exact distance k+2 by interpolation.

Let ζ be a primitive p-th root and π=ζ−1. The Gauss value of D at ζ has valuation p−1−k in π-units. Expand the Gauss sum in π; coefficients below p−1−k vanish mod p by the sum of powers over the residue field, and the coefficient at p−1−k is a unit. In particular, evaluating the constant-right-side equation at ζ shows that y_P(ζ) is divisible by π^(p−1+k). Modulo π^(p−1), the cyclic vector y_P therefore reduces to a constant vector mod p: the identification F_p[T]/(T−1)^(p−1) has exactly the constant all-ones vector as the kernel from F_p^p. Write y_P=z_P·1+p w_P. Since 1(ζ)=0 and p has valuation p−1, w_P(ζ) is divisible by π^k. Thus Σ w_P=0 mod p. In particular s_P/p ≡ z_P mod p.

The sum of the second equation also shows Ax ≡0 mod p; let τ=Ax/p mod p. On a fiber with τ_P≠0, reducing D_P w_P=−τ_P·1 modulo p gives a nonzero constant all-ones vector. In the cyclic algebra F_p[T]/(T−1)^p the multiplier D_P is a unit times (T−1)^(p−1−k), by the same expansion (or by the binomial-moment calculation). Consequently w_P has exactly order k in T−1. A polynomial whose first k binomial moments vanish has at least k+1 nonzero coefficients: any k distinct exponents give independent columns by Vandermonde. If z_P=0, this is a support bound on y_P; if z_P≠0, all p entries of y_P are already primitive. Hence **every nonzero coordinate of τ costs at least k+1 deep marks**.

## Sharp deep case

If any deep coordinate is primitive, z is nonzero. The equation A s=0 modulo p² gives A z=0 modulo p, so at least k+2 sibling fibers have all p entries primitive. Attain the bound with x=0 and y_P=z_P·1 for a minimal elementary kernel word; then D_P y_P=0 exactly and s=pz.

## Sharp shallow case: a rational zero bound

If x has a primitive entry, τ is nonzero: the reciprocal identity gives x equal to a unit times A'τ modulo p. Suppose τ has support size h. On P¹, away from those h marked directions, the entries of A'τ are, up to unit factors from the choice of coordinates, a sum of h terms c_i/ℓ_i^k, with distinct projective zeros for the linear forms ℓ_i and all c_i nonzero. This uses j=p−1−k and evaluation at units in the field, not an identity of rational functions ℓ^j=ℓ^(−k) over characteristic zero.

The numerator over a common denominator is homogeneous of degree k(h−1) and is not identically zero: at a pole only its corresponding numerator term survives. At most k(h−1) nonpole directions can annul it, and at most h further zeros lie at the marked poles themselves. Thus x has at least p+1−k(h−1)−h nonzero entries mod p (a negative bound is harmless). The h active fibers cost at least (k+1)h deep entries. Adding gives p+k+1.

For equality choose τ supported at one parent, and take x to be the corresponding reciprocal column with the exact scalar such that Ax=pτ. This x has exactly p nonzero coordinates. In the one active fiber put y=p w, choosing w mod p to be the coefficient vector of a scalar multiple of (T−1)^k. Its k+1 entries are nonzero, its sum is zero mod p, and D_P w ≡−τ_P·1 modulo p after adjusting the scalar. All other fibers vanish. This attains p+k+1.

## Why a further modulus digit cannot retain a primitive coordinate

Replace p² by p³ in both block equations. Summing the second gives Ax divisible by p², so the elementary reciprocal identity forces p|x. The same cyclotomic argument now makes y_P constant mod p, with s_P/p still congruent to its common residue. The first equation and its elementary reciprocal imply p²|s, so each common residue is zero. Thus p divides every normalized coordinate. Further relaxation cannot produce a primitive kernel.

This proof concerns marked scalar angular matrices. It is not a claim about the released Lean projective endpoint.
