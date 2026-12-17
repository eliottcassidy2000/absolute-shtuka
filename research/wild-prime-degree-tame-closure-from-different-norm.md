# One Kummer radical of the different norm recovers the marked tame closure

The [wild A5 unit test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/213bea1a7fff95d7b03c8711111efa6e3ecd4233/research/chebotarev-a5-wild-bit-via-quintic-different-unit.md) generalizes to all separable totally ramified extensions of prime degree p over a nonarchimedean local field F of residue characteristic p. In addition to the abstract inertia and residue degrees, the same calculation constructs the actual maximal tame subfield by one radical. The affine shape and degree-p classification over Q_p are classical; compare [Awtrey–Edwards, Corollary 4.2 and Theorem 5.2](https://facstaff.elon.edu/cawtrey/ae-dihedral.pdf). Here is a direct common-frame proof using any Eisenstein uniformizer, also over a finite residue field of arbitrary size q.

Let K/F be the extension, π a uniformizer with monic minimal polynomial f, and L/F its normal closure. Write G=Gal(L/F), P for its wild inertia subgroup, and T=L^P. Then, as an actual subfield in the chosen algebraic closure,

    L = K( (-f'(π))^(1/(p−1)) ),
    T = F( N_(K/F)(-f'(π))^(1/(p−1)) ).

The choice of radical does not matter since F contains μ_(p−1). Put d=v_K(f'(π)), D₀=gcd(d,p−1), and U=overline(f'(π)/π^d) in the residue field of F. Then the tame ramification index of L/F and its residue degree are

    e_t = (p−1)/D₀,     f_res = ord_{F_p^×}((-U)^((q−1)/D₀)).

More precisely the element in the order computation is the multiplier of arithmetic Frobenius **modulo tame inertia**, after identifying the quotient by raising multipliers to e_t. Thus the test preserves the Frobenius generator in that quotient, not just its order. In particular |G|=p e_t f_res and |I|=p e_t.

## The marked unit before projection

The permutation representation on the p embeddings of K is faithful. The ramification index of L/F is divisible by p, so its normal wild inertia is nontrivial; since a p-Sylow subgroup of S_p has size p, P=C_p and is transitive. Thus G lies in the affine normalizer of P, with point stabilizer H=Gal(L/K) injecting via its conjugation multiplier χ into F_p^×. The usual tame character and graded-piece facts can also be read in [Serre, Local Fields](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Serre-Local.pdf).

Fix a generator σ of P and write y=σπ−π. Its valuation agrees with that of each σ^iπ−π (use telescoping translated copies of each difference to bound the other). Moreover (σ^iπ−π)/y reduces to i mod the maximal ideal: wild inertia acts trivially on the common graded piece. Multiplying over i=1,...,p−1 gives f'(π)/y^(p−1) ≡ −1, by Wilson's identity. For p=2 the same residue identity holds and the radical is trivial. Thus -f'(π)/y^(p−1) is a principal unit, with a unique (p−1)-st root in the principal units by Hensel. Multiply y by that root, giving α∈L with α^(p−1)=−f'(π).

For h∈H the ratio h(α)/α is a (p−1)-st root of unity and its reduction is χ(h): that is the graded conjugate difference ratio, since h fixes π. The ratio is therefore χ(h) in its Teichmüller lift. It is faithful on H, proving L=K(α). Now take β=∏_(i=0)^(p−1) σ^i(α). It is fixed by P, and β^(p−1)=N_(K/F)(−f'(π)). Conjugating the product by h permutes the factors and multiplies every factor by χ(h), so h(β)=χ(h)^p β=χ(h)β. Hence β generates precisely T, with the same character rather than an unmarked order.

## Divide the forced valuation, then descend the remaining multiplier

Let ϖ be a uniformizer of F and C=N_(K/F)(−f'(π))/ϖ^d. Since K/F is totally ramified, the valuation of the norm here is d. The Kummer radical β has valuation d/(p−1); after unramified base extension the unit C has its (p−1)-st roots, so the denominator of that valuation in lowest terms is exactly e_t. Put ζ=β^(e_t)/ϖ^(d/D₀). Then ζ is a unit and ζ^(D₀)=C. If h lifts the arithmetic residue Frobenius of T/F, reducing h(ζ)/ζ gives χ(h)^(e_t)=barζ^(q−1)=barC^((q−1)/D₀). This quotient multiplier has order exactly f_res because χ is faithful on the tame quotient and its inertia subgroup has order e_t.

Finally N(π)=(-1)^p c₀ for the constant term c₀ of f. Therefore barC is the product of [(-1)^p c₀/ϖ]^d and (-U)^p in the residue field. The first factor disappears after raising to (q−1)/D₀ because D₀ divides d; on μ_(D₀) the p-th power is the identity. This proves the claimed direct coefficient read without computing the norm or constructing L.

## Short replay and an entire family of missing grades

For f=X^p+Σ c_j X^j, put c_p=1. The unique minimum of p v_F(jc_j)+j−1 over nonzero derivative terms equals d, since these valuations occupy distinct classes modulo p. At its minimizing j, set v=v_F(jc_j). Then
```
U = [(j c_j)/ϖ^v] · [−(c₀/ϖ)^(-1)]^v   in the residue field.
```
For K over Q_p, the family X^p+a p X^(p−1)+p, with a a p-adic unit, has d=2p−2 and U=a mod p. Thus the closure is unramified beyond the original wild extension, and f_res=ord(-a mod p). **Every divisor of p−1 occurs at the same different exponent.** At p=7, choosing a=6,1,5,2 gives residue degrees 1,2,3,6 and closures of orders 7,14,21,42 respectively, all with d=12. This is a literal graded-unit discrimination, not an analogy to group labels or to elliptic torsion.

At p=5 in the A5 case this specializes to the signed bit: a nontrivial unramified multiplier has order two, and when the tame index is one it occurs exactly for U=+1. The construction is local and supplies no new global Chebotarev estimate or Lean replay.

Archive transfers: [Tate thickness A04 and the missed signed direction B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) separate the valuation from its leading unit; [the cyclic order-eleven ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c89cc43f41d710386989124777aada4ac4742ec/research/chebotarev-order-eleven-psl2-23-89-exact-cyclic-ledger.md) distinguishes a residue degree from the marked generator; and [the common-overlap cut](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) keeps the same graded coordinate until the norm descends it. Here the norm is taken on the one actual radical, not on independently chosen local traces.