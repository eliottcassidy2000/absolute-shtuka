# Relative transcendence codimension: exact stabilization tariff and two-sided gluing

Continuation of the [M55674 original/edition crosswalk and codimension criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f5510d1bd38bb2b5aa6d3f767dd0e74fbb0aba85). **Proved elementary consequence** of that criterion, not a Lean execution or an absolute-shtuka construction.

Let Ω/k be algebraically closed as in the source, and ψ:A→A' a k-isomorphism of two subalgebras of Ω. Denote relative transcendence degrees λ=trdeg(Ω/Frac A), μ=trdeg(Ω/Frac A').

## Stabilization theorem

Adjoin a fresh algebraically independent variable family U of cardinality κ and replace the ambient field by Ω_U=algcl Ω(U), containing Ω. The original ψ extends to an ambient k-automorphism of Ω_U iff
    λ+κ = μ+κ.
This follows by additivity of relative transcendence degree and the prior exact criterion. If λ=μ the least κ is zero. Otherwise the sharp stabilization tariff is
    κ_min = max(aleph_0, λ, μ).
Indeed no finite addition cancels unequal finite cardinals; if one codimension is infinite and larger, both sides can become equal only by an added infinite cardinal at least as large as the larger one. At that cardinal equality holds. No finite stabilization repairs even a one-dimensional nonzero codimension defect.

More precisely if U is partitioned as W ⊔ V and the ambient extension must fix each named variable in W, the necessary and sufficient tariff is λ+|V|=μ+|V|. Extend ψ by fixing W first, a well-defined isomorphism Frac A(W)→Frac A'(W) by algebraic independence, and use the same criterion. Thus *only freely movable fresh directions* can repair the obstruction. Naming all the added variables defeats an otherwise arbitrarily large stabilization.

## Countable shift witness

For Ω=algcl k(t_1,t_2,...), A=Ω and ψ(t_i)=t_(i+1), the codimensions are 0 and 1. Adjoin a countable independent family u_1,u_2,..., and extend the shift of the t_i by u_1→t_1 and u_(i+1)→u_i. This is a bijection on the combined transcendence basis. Extend the induced rational function isomorphism, together with the prescribed algebraic embedding ψ of Ω, to the algebraic closure by the field extension theorem. It yields an actual ambient automorphism. No finite number of u variables, nor infinitely many pointwise-fixed u variables, works.

## Finite gluing topology

Equip the set of k-field embeddings Ω→Ω with pointwise convergence on Ω as a discrete set. For infinite trdeg(Ω/k), every embedding lies in the pointwise closure of Aut_k(Ω): on any finite named subset F its restriction generates two finitely generated fields of equal finite degree over k, and both complementary degrees remain trdeg(Ω/k). Hence the exact source criterion gives an automorphism agreeing with that restriction. The directed net over finite F converges pointwise to the embedding. If absolute trdeg is finite, every embedding is already surjective by additivity and algebraic closedness.

There is a sharp two-sided repair condition: if a net of automorphisms σ_i converges pointwise to an embedding ψ and the inverses converge pointwise to any map φ, then ψ and φ are mutual inverses. For each x eventually σ_i(x)=ψ(x) and σ_i^(-1)(ψ(x))=φ(ψ(x)), forcing φ(ψ(x))=x; the reverse composition is identical. Conversely an automorphism has the constant net. Thus pointwise finite forward cards are insufficient, whereas simultaneous coherent inverse cards force actual global bijectivity. The forward-only finite-gluing claim fails without inseparability, nilpotents or valuation pathology.

Archive bridges: the [named Smith-kernel entropy](https://github.com/eliottcassidy2000/math/commit/9546b62e5654bff490b529e597cb07f83ff2c6c2) distinguishes extra named from freely usable registers; the [derived gluing completion](https://github.com/eliottcassidy2000/math/commit/db9d0dc33030cfeb4253767d83b95f73f48e019a) motivates the need for actual inverse compatibility; the [finite rational-cover center classification](https://github.com/eliottcassidy2000/math/commit/782b499278b5be25bd0696ff786eb522aa2fc21a) is another case where globally transporting a finite mark is stronger than an abstract state route. These are comparisons, not equivalences of the original theories.

The theorem does not alter w525774 on its stated finite-degree domain. An attempted infinite-degree generalization needs relative-codimension equality, sufficient free stabilization, or genuinely two-sided compatible global data.