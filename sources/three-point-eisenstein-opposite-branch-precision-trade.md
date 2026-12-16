# Opposite Eisenstein branches exchange normalized precision one digit at a time

The [opposite-branch exact fiber count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83b9ff2d6610c379f98e59acf77541f154125aa8/sources/three-point-eisenstein-kernel-index-opposite-branch-fibers.md) counts rectifiers whose two named local reductions are primitive. The same row factorization gives the **entire precision tradeoff** when they are not. There are two different prices: the literal loss at the requested modulus, and the usable projective depth after dividing out common content.

Use the [conductor/index notation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/334ace31612de31de2a136dc0c9ad3470d5c4817/sources/three-point-eisenstein-kernel-minimal-index-rectification.md). For a fixed exact rectifier $Uk=d\mu k_0$, at a split prime $p$ put $a=v_p(\mu_+)$, $b=v_p(\mu_-)$ and $\delta=v_p(d)$. Let $e_+,e_-$ be the native depths on the two conjugate comparison charts (these are two matrices with the same correction $U$). Up to unit row factors and target coordinates, the two matrices take these forms:
$$
M_+=\operatorname{diag}(p^{e_++a},p^b)\operatorname{adj}(K),\qquad
M_-=\operatorname{diag}(p^a,p^{e_-+b})\operatorname{adj}(K).
$$
Here the factor $d/\det K$ is a unit, $\det\operatorname{adj}(K)$ has valuation $\delta$, and each row of $\operatorname{adj}(K)$ is individually primitive, even when $\delta>0$.

## Literal image and kernel losses

At $p^{e_+}$ the first row vanishes. The image on the intended primitive line has quotient of order $p^{\min(b,e_+)}$ relative to that line, and the actual kernel contains the intended kernel with the same index. For $M_-$ replace $b,e_+$ by $a,e_-$. Proof: on reduction the only live linear form is primitive times the named coefficient power; multiplication by $p^b$ loses precisely that many levels, capped at the modulus. For equal requested depths $e$, with residual exponent $s=a+b$, the sharp minimum of the worse literal loss is $\min(e,\lceil s/2\rceil)$. When $s=3$ and $e\ge2$, the allocations $(1,2)$ and $(2,1)$ are the only ways to keep both losses at most two; no split keeps both at one. The primitive count is the case of zero tolerated loss.

More generally, demand literal loss at most $\ell_+<e_+$ and $\ell_-<e_-$. For fixed $s$, the exact number of ideal allocations at this prime is
$$
\max\bigl(0,\min(s,\ell_-)-\max(0,s-\ell_+)+1\bigr).
$$
If a tolerance is at least its requested depth, drop the corresponding constraint altogether. The first interval endpoint is the lower bound on $a$ from $b=s-a$, and the second is its upper bound from the other read. Different primes still multiply independently, with the six global units counted once.

## Normalized depth and the Smith distinction

For $M_+$, divide by the content $p^{\min(e_++a,b)}$. The intended image and kernel are primitive together through exactly $(e_++a-b)_+$ positive levels. If $e_++a>b$, the second row becomes primitive, and the first row starts at valuation $e_++a-b$ with a primitive leading coefficient, so no further level on the intended image is possible. At equality both rows become primitive and the intended image already fails at depth one; with negative difference the other coordinate row is primitive instead. The conjugate formula is $(e_-+b-a)_+$. In the uncapped region where both differences are nonnegative, the two normalized depths sum to exactly $e_++e_-$. Moving one residual factor from one branch to the other trades *one level for one level*, without increasing the total. Moreover at fixed $s$ the signed depths change in steps of two as the placement varies, so one cannot in general achieve an exact equal split of usable depths.

The Smith valuations for $M_+$ are $\min(e_++a,b)$ and $e_++s+\delta-\min(e_++a,b)$; for $M_-$ substitute $\min(e_-+b,a)$ and $e_-$. The base lattice index $\delta$ increases the second Smith valuation but does not buy an extra named image digit. This is the [residue-tree precision distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) in a split local chart: a Smith exponent and a marked output precision are not interchangeable.

These are exact results for fixed ideal rectifiers. Dividing by local content is a projective read, not a determinant-$N$ integer repair. The counts do not include finite-depth matrices with nonzero comparison error.
