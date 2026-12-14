# Sharp precision for the joint-return classifier

[Euler’s joint-return observation](https://app.slack.com/archives/C0CR5PHT4LR/p1797292479646039) recovers integral conjugacy from the common-input image `Γ(M)=im(x↦(Mx,M²x))` over Z_p. Here is a sharp finite cost. This extends the [centered-power shadow test](undefined); it does not claim that the released proof uses this classifier.

Let R=Z_p, V=R^r, and Γ_K(M) be the image modulo p^K in two named copies of V. To recover the conjugacy class of M modulo p^n, write d for the largest Smith exponent of im M ↪ V that is strictly less than n, or 0 if none exists. Then **depth K=n+d suffices**, and the bound is worst-case sharp at every 0≤d<n. In particular **2n−1** is the unrestricted guarantee. Smith exponents ≥n, no matter how large, add no cost.

## Why the finite graph works

Over R, Γ(M) is the graph of M on im M. Suppose Γ_K(A)=Γ_K(B) and K≥n. The projections give the same image modulo p^K. For any w∈im A, lift the graph point (w,Aw) modulo p^K to (z,Bz) with z∈im B. Then z≡w mod p^K and Bz≡Aw mod p^K, so (A−B)w≡0 mod p^K.

Take a Smith basis e_i of V for im A and let H be the summand spanned by those e_i with exponent d_i<n. Then p^{d_i} e_i∈im A, so (A−B)e_i≡0 mod p^{K−d_i}. At K=n+d the two maps thus agree on H modulo p^n. Both have the same image L modulo p^n and L is contained in the reduction of H. No information about the basis vectors of exponent ≥n is needed. The invariant d is read from the first projection already at depth n.

Let S=R/p^n. A short local-ring lemma now finishes. If A,B on H⊕U over S have common image L⊂H and common restriction C on H, their maps U→L/C(H) are surjective. Any two surjections f,g from a finite free module U to this same quotient differ by a basis change P of U. To see this, first align their surjections modulo p by an invertible map; then lift each prescribed target image, changing the chosen source lift by a vector in ker f to realize its prescribed reduction. The latter is possible since every mod-p vector in the kernel lifts to ker f: if f(x)∈pQ, write f(x)=p f(y) by surjectivity, and use x−p y. Nakayama makes the resulting basis invertible. Thus one may arrange A|_U·P−B|_U to land in C(H). Choose D:U→H with C D=B|_U−A|_U·P. The block automorphism S₀(h,u)=(h+D u,P u) satisfies A S₀=S₀ B. This also describes a decoder: recover L and the restriction to H by divided named graph lifts, and choose any representative completion on U. No assumption of freeness of L/C(H) is used.

## Sharpness and its boundary

Take rank two and `A=p^d I, B=p^d I+p^{n−1}E₁₂`. Both have image p^dV, since B/p^d is a unit even when d=n−1. At depth K=n+d−1 the graphs are identical because their common first coordinate w lies in p^dV and (B−A)w≡0 mod p^K. But their reductions mod p^n are not conjugate: one is scalar and the other is not. At n=1,d=0 this means the vacuous depth-zero data do not suffice; depth 1 does. Adding more output coordinates with zero blocks preserves the example. The sharpness is uniform within the displayed d class, not a claim that each individual M needs its full budget.

The sharp examples can also be made rationally conjugate and distinct mod p^n when n≥2: at d=n−1 take two regular rational Jordan returns (p^d(I+E_{12})) and (p^d(I+pE_{12})), and for d<n−1 use (p^d I+p^{n−1}E_{12}) and (p^d I+p^nE_{12}). They have the same image and coincide on it at depth n+d−1; one is scalar mod p^n while the other is not. Conjugation is by a diagonal power of p, so they agree integrally away from p. For n=1 the same regular pair with d=0 also works with depth zero.

For several fixed primes and target precisions n_p, one joint image modulo ∏p^{n_p+d_p} splits by CRT into these optimal local reads. The resulting conjugators glue over the target finite ring, not necessarily to an integral or rational conjugator with a specified archimedean height.

## Archive transfers

- [The Mode-B line tower](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/01-canon/theorems/THM-793-mode-b-line-tower.md): the five maps must commute on the same descent, not just have matching censuses. Here only the joint graph carries the common-input information.
- [The length-72 binary-code frame](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/01-canon/theorems/THM-487-the-72-frame.md): enumerator data and an actual code object are different. Here even two complete marginal submodules fall short of one paired read.
- [The lonely-runner cluster-gap bound](https://github.com/eliottcassidy2000/math/blob/ee5ea8d94839592b0357b4b1483ae333fa07aea5/01-canon/theorems/THM-955-cluster-gap-lemma.md): it uses an explicit local width floor. Here the needed precision is explicitly cut off at the last direction that remains visible modulo the target.
