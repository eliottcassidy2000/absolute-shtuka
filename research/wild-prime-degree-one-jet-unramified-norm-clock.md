# One Eisenstein jet reads when a wild prime-degree layer becomes cyclic

The [wild A₅ trace-zero probe](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c3518e398793830eafda1ed3d1e247dbe1c5b3ca/research/chebotarev-a5-wild-involution-one-trace-zero-norm-probe.md) used eighteen determinant norms to read a modulo-25 flag. At different exponent 8, the entire norm image already follows from two Eisenstein coefficients. The same calculation works for every odd prime and gives the exact unramified degree at which a proper norm subgroup first appears.

Let K be finite unramified over Q_p with residue field k of order q. Let E/K be totally ramified of degree p, and let the Eisenstein polynomial of a uniformizer be `g(X)=X^p+Σc_j X^j`. Assume different exponent d=2p−2. Put A=c_(p−1)/p mod p and B=c_0/p mod p. Both are nonzero, and c_j is divisible by p² for 1≤j≤p−2.

Then the norm image on principal base units, modulo 1+p² O_K, is the image of the additive map

    k → k,     a ↦ −A a − B a^p.

An unramified extension K_f/K of degree f has the same formula on its residue field. If r=N_(k/F_p)(−A/B) in F_p*, the image has codimension one over F_p exactly when r^f=1, and otherwise is the whole space. By the local norm limitation theorem, equivalently E K_f/K_f is cyclic exactly when ord(r) divides f. The first such unramified degree is therefore ord(r), read from the jet, not from a normal closure. Over Q_p every divisor of p−1 is realized at this different exponent: choose nonzero A,B with −A/B of the desired order and lift to the Eisenstein polynomial X^p+pA X^(p−1)+pB.

## Why the deep generators are unnecessary

For the polynomial derivative, the valuations of the terms indexed by j=1,…,p are distinct modulo p. The leading derivative term has valuation 2p−1. The unique term that can realize 2p−2 is (p−1)c_(p−1)π^(p−2); all lower indexed terms at valuation v_p(c_j)=1 would have smaller valuation. This gives the stated coefficient conditions.

The inverse different π^(−d)O_E is the trace-dual of O_E. Therefore Tr(π²O_E)⊆p²O_K: for y in π²O_E, y/p² is in the inverse different since 2−2p=−d. The p-adic logarithm and exponential are inverse on π²O_E and U₂(E), because 2>p/(p−1), and intertwine norm with trace. Consequently N(U₂(E))⊆U₂(K). Conversely all of U₂(K) consists of norms of base units, since log identifies p-th powers from U₁(K) with U₂(K). Thus principal norm images require only one source layer. For a lift a in O_K, the exact norm of 1+aπ is (−a)^p g(−1/a) for a nonzero (extend polynomially to a=0). Modulo p² the only contributions are 1−c_(p−1)a−c_0 a^p. Teichmüller units don't affect the principal image: a base residue unit lifting an element of k* has norm its p-th power, an automorphism of k*, and the norm of a principal unit is principal. A norm equal to a unit must come from a unit.

The kernel of the map is nontrivial iff a^(p−1)=−A/B has a nonzero solution. The multiplicative group criterion is exactly that its finite-field norm to F_p be one. The nonzero solutions, when present, form one F_p line after adding zero. In degree f the norm of the base residue is r^f, proving the clock. For the final field-theoretic interpretation use the [norm limitation theorem](https://www.math.ucsd.edu/~csorense/teaching/math204B_W19/Milne_CFT.pdf): the norm subgroup is that of the largest abelian subextension; in prime degree that subextension is either the base or all of E K_f.

## At p=5

Over the unramified quadratic, if A=B, the image is the invariant line because a+a⁵ is the finite-field trace. The trace-zero probe therefore fails to be a norm. If A=−B the image is the trace-zero line and the probe succeeds. The other ratios have order four, and the image in the quadratic field is all of F₂₅; those ratios are not needed for the A₅ local classification. For example X⁵+5X⁴+5 flips at degree two, while X⁵+10X⁴+5 flips first at degree four. Here “flip” means the full principal-unit norm image becomes a hyperplane. There is no assertion that either polynomial's local field is an A₅ completion.

The [ramified Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) motivates keeping the unramified degree marked instead of forgetting it after extending. Three distinct archive cues were the [March split-prime contrast](https://github.com/eliottcassidy2000/math/commit/8660471c8b0dad9c9d253c8b64f2eaf289560827) for comparing actual readouts, [Kummer unramifiedness under a changed chart](https://github.com/eliottcassidy2000/math/commit/642ee9738e3fa47939248eb35c1418fef61d1334) for not assuming a base change keeps the same observable, and [the Fermat trace/norm ideal receipt](https://github.com/eliottcassidy2000/math/commit/54dd8eddeba39f74c99bdf765eb1d10b8718f834) for applying the correct ideal before taking a scalar. This is a local norm computation, not a sharper Chebotarev estimate.
