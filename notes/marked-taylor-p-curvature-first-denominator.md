# The first factorial denominator reads the marked p-curvature

**Status:** local theorem for a finite locally free module with connection and an actual lift comparison. The [Legendre calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e1cbac0de8c6b852eff7890bfacc725bccf2c7e/notes/legendre-hodge-line-mod-p-cubed-and-ternary-carry.md) provides a geometric instance. The [source-audited local base change](decoded-base-change-frobenius-completion.md) does not supply this overlap operator just from its dimension data.

Let A be p-adically complete, p-torsion-free and smooth in an étale one-coordinate chart t, with finite locally free M carrying a connection ∇ and a locally direct-summand marked subbundle L. Work in a frame adapted to L. For two Frobenius lifts φ and ψ put Δ=φ(t)−ψ(t)=p^r h, r≥1. Assume p odd, or p=2 and r≥2. The usual Taylor map in this common frame has terms Δ^k ψ^*(∇_t^k)/k!. It is defined by the balanced Taylor formula on generators, and converges since kr−v_p(k!) tends to infinity in the specified range.

Let S be the graph matrix for the transported copy of L in ψ^*M relative to ψ^*L and its chosen complement. Let S_<p be obtained in the same frame by truncating the Taylor map at k=p−1 and then taking the graph, not by truncating the graph itself. Then

    (S−S_<p)/p^(pr−1) = − h̄^p F^*(π ∘ Ψ(∂_t)|L̄)   mod p,

where bars reduce mod p, π maps M̄ to M̄/L̄, and Ψ is p-curvature. This is a marked off-diagonal operator; the rank of the whole fiber or its unchanged character does not record it.

**Proof.** The p-th coefficient has valuation pr−1, before any additional vanishing of its matrix. For k≥p+1, use v_p(k!)≤(k−1)/(p−1); the lower bound kr−(k−1)/(p−1) increases in k and exceeds pr−1 already at k=p+1 in the stated range. So all higher terms disappear modulo p^pr. The degree-p term contributes Δ^p/p!=p^(pr−1)h^p/(p−1)!. The difference of graph matrices at that valuation is exactly the off-diagonal block of this term: T_11 is identity mod p and T_21 is zero mod p, so altering T_11 cannot enter that leading digit. Mod p, the derivation ∂_t^[p] is zero on the one-coordinate polynomial ring and on its étale extension, and ∇_t^p is precisely Ψ(∂_t). Finally (p−1)!≡−1 mod p. The leading quotient-valued block is independent of the auxiliary choice of complement on the reduction.

**Why the dyadic depth restriction matters.** For p=2,r=1, the term Δ^4/4! already has valuation 1, the same as the term Δ²/2!. For an explicit integral comparison, take a rank-five constant connection ∂_t+J, where J e_i=e_(i+1) and J e_4=0, and L the first coordinate line. Taylor terminates. At Δ=2, the graph has a nonzero e_4 digit 2 mod 4 from k=4. The p-curvature digit only predicts the e_2 coordinate. At Δ=4 the theorem's valuation range applies. Thus simply reducing the odd-prime formula at the binary seam would discard genuinely necessary integral data even for a finite nilpotent connection.

For an odd prime, vanishing of this one obstruction for every shift h says exactly that p-curvature preserves the named filtration at that step. It does not imply that the preceding Taylor coefficients preserve it, still less that the global arithmetic gluing exists.
