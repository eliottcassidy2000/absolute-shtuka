# A common integral Witt mark: Smith units count global free summands

This is an integral extension of the [finite-field top-coefficient splitting](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7db08471384c55f2cb046938a632c0ded6cd23d5/sources/heraclitus-witt-socle-rank-exact-free-summand.md) and a test of the proposal to keep one marked integral lift across local comparisons. The [Project 13 operator maps](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L107) supply the source analogy, not a common integral module having the hypotheses below. In particular, the construction holds the truncation orders fixed when reducing at different primes; it does not identify the varying characteristic-p windows of the source or assert Frobenius compatibility.

Let B=Z[a_1,...,a_R]/(a_i^{q_i}), with each q_i≥2, and let M be a B-module that is finite free as an abelian group. Put S=product a_i^{q_i−1}. Let r be the number of unit factors in the Smith normal form of S acting on M. Equivalently,

    r = min over primes p of rank_Fp(S on M/pM).

Then M admits a B-linear split B^r⊕N and no larger free B-summand. Thus the same integral marked vectors can witness the full local free rank lower bound at every prime. Rank over Q instead counts all nonzero Smith factors and can overstate the common number.

## Proof

Choose integer vectors v_i from the input Smith basis whose images S v_i are the first r output basis vectors, adjusting signs if necessary. For every prime p their images under S are independent. In B/pB the socle is the unique top monomial line; therefore the map (B/pB)^r → M/pM taking the standard generators to the v_i is injective, by the finite-field socle argument. Consequently the integral map B^r→M embeds a primitive sublattice: no Smith factor of this map can be divisible by a prime. In particular choose a Z-linear splitting.

Let λ:B→Z be extraction of the top coefficient. Complementary monomials give a unimodular pairing λ(ab), so it represents every integer functional with no denominator. Extend the r coordinate λ-functionals from the embedded B^r to M, using the Z-linear splitting. For each extension ℓ define F(v) in B by λ(a F(v))=ℓ(av) for every a in B. Unimodularity gives existence integrally, and substitution proves B-linearity. On the embedded regular summands these are the coordinate projections. They give the desired B-linear split. Conversely reduction at any p counts r' independent top images from any B^r' direct summand. Finally the Smith factors are in divisibility order, so a prime dividing the first nonunit factor kills every later factor modulo that prime. This proves the minimum-rank identity.

## Two charts and a tensor effect

For B=Z[t]/(t²), write J(d) for the rank-two module with t(e₂)=d e₁ and t(e₁)=0. The single J(d) is faithful for d≠0, but has no free copy if |d|>1. In J(2)⊕J(3) each marked block fails at one prime; the mixed vector e₂+f₂ has primitive top image 2e₁+3f₁ and gives one integral regular copy. This is the exact distinction between checking local images separately and choosing a single vector that works at both places.

For two such truncated algebras and modules M,N, apply the theorem to their tensor product. The top operator is S_M⊗S_N; its rank over each F_p is the product of the two local top ranks. Thus the global free multiplicity is the minimum of the **products**, not the product of the minima. For M=J(1)⊕J(2), N=J(1)⊕J(3), the free multiplicities are one each, but their tensor product over Z splits off two regular copies of Z[t,u]/(t²,u²). Its top has nonzero Smith factors 1,1,6,6. At 2 the local product is 1·2; at 3 it is 2·1. This is a concrete tensor gain due to different bad places.

This yields a finite reconstruction checklist: compute the top matrix in a common integral frame, keep its Smith unit block, and check that the integral Frobenius and weight comparisons actually transport the chosen submodule. The last check does not follow from saturation or from the source's local coefficient-algebra realization.
