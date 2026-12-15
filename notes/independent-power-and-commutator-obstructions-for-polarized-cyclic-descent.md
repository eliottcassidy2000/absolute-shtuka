# The power and commutator marks are independently realizable

[Euler's polarized power obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1797293822562409) is distinct from [the dyadic commutator sign](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a13198d77a41f69eabc0b780d5210919d628dfe/notes/dyadic-polarized-norm-seam-exact-detection-depth.md). The following gives all possible combinations in one fixed rank and one fixed unramified chart, including the tame residue factors. It is a local test for an active cyclic relation and free linear arms, not a presentation of the releases' arithmetic geometry.

Let R/S be unramified cyclic of degree d, with generator θ, and work over the full integer rings or a common finite quotient modulo p^k. Put A=R×[r]. Consider a θ-semilinear F and m linear arms G_i, all of determinant one in the marked frames. Assume
`F^d=αI,  FG_i=κ_i G_iF,`
and that all G_i already commute pairwise. Their scalar ordinary obstructions vanish in this setup: α is fixed and κ_i have norm one because F^d is scalar. For determinant-preserving rescales, define
`P = S×[r]/N(A),   C = ker(N:A→S×[r]) / {θ(u)/u : u∈A}.`
The exact obstruction to imposing F^d=I and commuting with all G_i by scalar rescales is the tuple `([α],[κ_1],…,[κ_m])∈P×C^m`. The active rescale changes only the power mark, since G_i are linear. Each inactive rescale changes just its own commutator, independently. Determinants force all representatives to lie in the displayed torsion groups. If an inactive pair initially has nontrivial scalar commutator, that is a prior strict obstruction, unchanged by any scalar rescale; it is excluded by the stated hypothesis.

**Every tuple occurs.** Choose arbitrary α∈S×[r] and each κ_i∈ker N on A. The unrestricted unramified norm is surjective, so choose u with N(u)=α. Unrestricted Hilbert 90 gives v_i with θ(v_i)/v_i=κ_i (also in the finite quotient, by unit norm surjectivity and counting). Let
`F=diag(u,…,u,u^{1−r}) θ,    G_i=diag(v_i,…,v_i,v_i^{1−r})`.
These have determinant one, commute in every inactive pair, and have exactly the marked α and κ_i since α^r=κ_i^r=1. Even the construction matrices are diagonal before the coefficient action. This proves independence of the entire tuple and gives examples where every proper subcollection of the marked tests passes but one chosen relation fails.

## Exact group size and tame versus wild factors

Let q be the residue-field size of S, let M=gcd(r,q^d−1), g₀=gcd(M,q−1), and n₀=gcd(M,(q^d−1)/(q−1)). The Teichmüller part of A is cyclic of order M. Its fixed subgroup has order g₀ and the norm image has order M/n₀; the θ-ratio has order M/g₀ and the norm kernel order n₀. Therefore the tame parts of P and C are both cyclic of order g₀n₀/M. There need not be a preferred common generator of the two quotients.

For odd p the principal parts contribute nothing: log reduces the finite torsion layers to additive unramified trace and difference, or there is no principal torsion in the full rings. At p=2 and r even, the principal part contributes no obstruction through k≤v₂(r)+1, and otherwise contributes a C₂ in **both** P and C exactly when d is even. Indeed by the [dyadic calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a13198d77a41f69eabc0b780d5210919d628dfe/notes/dyadic-polarized-norm-seam-exact-detection-depth.md) the deep principal torsion splits as a fixed sign times the high-unit layer. Norm and difference are exact on the high-unit layer, while norm on signs is the dth power and difference kills signs. At shallow depth the entire principal unit group occurs and its norm and ratio are exact. For odd r, principal torsion is trivial.

In particular, over the quadratic unramified extension of Z₂ in rank two, det-one frames can encode all four combinations of power-sign and one commutator-sign. With m linear arms there are 2^{m+1} different dyadic sign obstruction tuples in this same rank. These persist in the full rings and separate first at mod 8. A compact representation may share the coefficient chart, but a test that reads only triangle or pairwise commutator signs cannot reconstruct the active power bit.

## Archive transfers

- [The dyadic column-family grid](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/07-reflections/adic-column-families.md): valuation and odd part index different motions. Here the Teichmüller factor and dyadic sign give independent registers.
- [The stabilizer reflection](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/07-reflections/gn-as-orbifold.md): a quotient must retain which automorphisms survive, not merely local orbit counts. Here the norm image and difference image are distinct named operations even when their obstruction groups have equal orders.
- [Five as a bridge, with scope corrections](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/07-reflections/five-as-bridge.md): equal orders are not identifications. Here equal cardinality of P and C comes from a calculation, while the diagonal construction shows that their coordinates cannot be substituted for one another.
