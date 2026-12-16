# Exact fibers of the rectifying kernel map

Use the [conductor/index theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/334ace31612de31de2a136dc0c9ad3470d5c4817/sources/three-point-eisenstein-kernel-minimal-index-rectification.md). Let \(O=\mathbb Z[\omega]\), let \(k=(r,s)\) be the normalized \(O\)-primitive kernel mark with rationally independent coordinates, and put \(d=[O:\mathbb Zr+\mathbb Zs]\). A fixed exact correction \(U\) is uniquely described by \(Uk=d\mu k_0\), with \(\mu\in O\) nonzero. Its determinant magnitude is \(d\,\mathrm{Norm}(\mu)\). Fix \(m=|\det U|/d\).

If an inert prime has odd exponent in \(m\), there are no exact maps. Otherwise let \(S\) be the split primes at which at least one named branch is protected. The number of distinct exact matrices is
\[
6\prod_{\substack{q\mid m,\ q\ {\rm split}\\q\notin S}}(v_q(m)+1),
\]
except that if both conjugate branches are protected at some prime dividing \(m\), the count is zero. Up to the six Eisenstein unit choices, divide by six. The base index \(d\) need not be coprime to such a prime.

At a split prime \(q=\pi\bar\pi\) the norm prescribes the sum of the two exponents. A selected branch forces the complementary exponent of \(\mu\) to be zero by the local row calculation in the source. For the opposite branch use the conjugate comparison generator but the **same** \(U\); the other exponent must then also vanish. At inert and ramified primes with legal exponents there is one ideal choice. Unique factorization leaves the six units above each ideal. Independence of the two kernel coordinates ensures distinct \(\mu\) give distinct integer matrices.

At base index two, determinant magnitude \(14N\) therefore gives six exact fixed maps when one branch over 7 is protected and none when both are protected. Magnitude \(2N\) gives six in either case. The extra determinant valuation can be placed away from one named branch but not away from both. These count fixed exact rectifiers, not all matrices passing a finite jet with a nonzero residual.

As in the [fringe-wheel second moment](https://github.com/eliottcassidy2000/math/blob/ae54d693e3e04ea1c69f46db912645d9d5169ac0/research/gilbreath-flat-tail-exact-variance-screened-slopes.md), separate marginals discard which side receives a finite resource. Keeping both named reads in the same comparison turns a multiplicity into an obstruction. Neither result is a global height theorem.
