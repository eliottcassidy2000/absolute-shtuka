# Every integral cyclic-invariant polynomial pays the same precision tax

This strengthens the [marked eigenline versus characteristic polynomial calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe6342d49d78403d0acb95d4e0598de383e7393f/research/shannon-skolem-wild-block-full-smith-characteristic-delay.md) for the local Skolem toy block. It says nothing about the missing geometric construction or a general Skolem theorem.

**Lemma.** Let a cyclic group of order B=p^j permute a list of coordinate variables freely. Let P be any invariant polynomial with coefficients in Z_p. If x and h are integral fixed points of this permutation action, then for R≥1,

    P(x+p^R h) − P(x) ∈ p^(R+j) Z_p.

Proof: translate by x and consider the degree-k part Q_k of P(x+X). This polynomial is still invariant. Its coefficients are constant on the orbits of monomials of degree k. If a monomial has stabilizer of order p^s, then every variable orbit under that stabilizer has length p^s. The monomial exponent is constant along each such orbit, so p^s divides k. Consequently its full orbit has size divisible by p^max(0,j−v_p(k)). On h, every monomial in this orbit takes the same value. Hence the contribution of degree k has valuation at least

    kR + max(0,j−v_p(k)) ≥ R+j       for every k≥1.

The inequality uses v_p(k)≤k−1 and R≥1. The constant term cancels. This also shows explicitly why even higher-degree operations cannot recover the lost digits earlier: a shorter orbit only comes with a compulsory higher degree.

**Application.** Simultaneous cyclic permutation of the B rows and columns acts freely on the B² entry coordinates. The matrices M(a)=aI+(1−a)J/2 and their difference directions are fixed by this action. Over odd p, change a by p^R times a unit. Every integral polynomial observable invariant under simultaneous cyclic relabeling pays at least the same j-digit delay, not just the coefficients of the characteristic polynomial. It is sharp: the trace changes by B/2 times the change in a. The raw entry, or the primitive marked eigenline, already changes after R digits. The scope matters: the claim is not for arbitrary invariant functions, invariant rational functions with p-power denominators, or for an observer given the marked line. For example normalized trace Tr/B reads the earlier change but is not an integral polynomial on all matrices.

The proof generalizes to any finite p-group acting freely on the variables, with B its order: the stabilizer argument only uses freeness on variables. This is the analogue of the named-versus-pooled cut distinction in the tournament archive, but the cancellation here is by p-divisibility of monomial orbits, not Fourier orthogonality on a cut slice. The fixed-vector mark changes the legal observables rather than improving the unmarked polynomial computation.

## Why the determinantal pencil sees earlier

[Euler's ideal-valued pencil observation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/def02a5769df3f98512aa308250d9ab54df5adee/research/euler-wild-block-pencil-second-minor-recovers-mode.md) is genuinely unmarked and also genuinely outside the lemma. The second-minor *ideal* of M−XI is invariant; its individual generators are integral polynomials, but their labeled vector is equivariant rather than invariant. Passing to an ideal is not replacing the whole collection by invariant scalar polynomials. On the toy family the ideal has the unique monic generator X−a, so extraction of a and then of the hidden eigenvalue is possible at p^(R+1) without naming an eigenvector. If this extraction were given by a single global invariant integral scalar polynomial in the entries, the lemma would contradict it; it is instead a separate, ideal-valued measurement followed by recovery on the rank-one family. “Unmarked” and “polynomial scalar” are therefore not synonymous.
