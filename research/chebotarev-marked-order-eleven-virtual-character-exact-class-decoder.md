# One virtual character recovers every marked order-eleven class count

The [PSL₂(23)/PSL₂(89) ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c89cc43f41d710386989124777aada4ac4742ec/research/chebotarev-order-eleven-psl2-23-89-exact-cyclic-ledger.md) shows why any number of ordinary permutation splitting types fails to distinguish the five inverse classes. There is a different, exact observable that retains them: twist the cyclic fixed-field permutation character by one faithful rank-one character, subtract the untwisted character, and keep the real cyclotomic value. This also removes the identity class automatically.

## General decoder

Suppose H=⟨σ⟩ has odd prime order ℓ in a finite G and each conjugacy class of σ^j meets H in exactly {σ^j,σ^(−j)}. Set m=(ℓ−1)/2, let ζ be primitive of order ℓ, and set χ(σ)=ζ. Write T=|C_G(σ)| and t=T/ℓ. The centralizers of all nonidentity elements of H agree, since each generates H. Use
`ψ = Ind_H^G χ − Ind_H^G 1`.
The [induced-character formula](https://ebooks.karbust.me/Mathematics/Jean-Pierre%20Serre%20-%20Linear%20Representations%20of%20Finite%20Groups%20%281977%29%20%5B978-1-4684-9458-7%5D.pdf#page=39) sums once over the conjugators, divided by ℓ. Thus ψ vanishes at identity and off the conjugate union of H, and takes t(c_j−2) on the j-th inverse class, with c_j=ζ^j+ζ^(−j). This is not a permutation character.

Let N_j count unramified rational-prime Frobenii in these classes through a fixed cutoff, or more generally count any finite multiset of group elements. The marked sum X=(Σψ)/t is in K=Q(ζ+ζ⁻¹). The *exact* inversion is

    N_j = Tr_K(c_j X)/ℓ,
    N_total = −Tr_K(X)/ℓ.

Indeed Tr_K(c_j)=−1 and Tr_K(c_i c_j)=ℓδ_ij−2, by expanding the two products and summing the primitive roots. Consequently Tr_K(c_j(c_i−2))=ℓδ_ij. No independent total count and no subtraction of identity primes are needed. For ℓ=11, t=1 on PSL₂(23) and t=4 on PSL₂(89).

## Sharp distance when all embeddings are measured

The Gram matrix for c_j−2 is ℓ(I+2J), where J is the all-ones matrix. Thus changing the count vector by any integer d changes the embedding-vector squared norm by
`ℓ (Σ d_j² + 2(Σ d_j)²)`.
For ℓ≥5 the minimum nonzero squared distance is exactly 2ℓ, attained by moving one object from one class to another. If the total differs, the squared distance is at least 3ℓ, attained by a single insertion. Thus at ℓ=11 the sharp uniform nearest-vector radius is √22/2 (strict inequality on error), in units after division by t. The midpoint of two minimum-distance vectors gives the sharp obstruction. The direct trace decoder also certifies rounding whenever |Tr(c_j E)|<ℓ/2 for every j; this test is not the same as a single real-embedding error guarantee.

Proof/replay can use only integer exponent arithmetic: for a nonzero residue a the sum of ζ^(ua) over u=1,…,ℓ−1 is −1, while for a=0 it is ℓ−1. For real elements the trace over K is half that full trace. This checks the orthogonality and the entire Gram matrix without floating-point embeddings.

## Scope and archive transfers

This is one exact *field-valued* sum, not one real number measured to fixed precision and not five counts from an ordinary splitting type. A twisted Artin Euler observation or a named cyclic Frobenius may supply the necessary phase; a bank of untwisted permutation resolvents cannot. The formula acts on base-prime character values. It does not equate those values with undifferentiated prime-power sums in the cyclic fixed field, remove ramified contributions without marks, or improve the abelian estimate.

The [ramified Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) insists on retaining the phase before a power or order projection, and [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) separates exact injectivity from a physical error model. Three archive draws: [April cyclotomic order marks](https://github.com/eliottcassidy2000/math/commit/f5b9c05fb952335b32d78706784f83bef0835dc9) distinguish evaluating a root expression from merely naming its length; [the hypergeometric cyclotomic-basis test](https://github.com/eliottcassidy2000/math/commit/7adba7e02fcf226d2edbc63de63e7a7712c699cc) emphasizes why a numerical PSLQ match is not an exact basis identity; [October polygon Kloosterman moments](https://github.com/eliottcassidy2000/math/commit/78d53e19921b243c39ff7e6770b5d29d8c12ed41) use a signed character mark rather than the unlabeled walk count. None supplies a prime-distribution estimate.
