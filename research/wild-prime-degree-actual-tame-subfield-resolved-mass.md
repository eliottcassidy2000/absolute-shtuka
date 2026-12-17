# Field mass resolved by the actual tame subfield, not just its Frobenius order

The [different-norm radical](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e4e6a4b6ac7798ff9582edd774e409508f5003a/research/wild-prime-degree-tame-closure-from-different-norm.md) and the [coset-resolved mass](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a9cc664f8b9b47a27c136334a932094fa1d9ecfa/research/wild-prime-degree-frobenius-resolved-field-mass.md) also give exact counts with the **actual tame subfield** prescribed inside a fixed algebraic closure. Distinct embedded tame fields in this statement are distinct as F-isomorphism classes as well, since they are normal over F. These are local refinements of the classical mass calculation; compare [Dalawat's prime-degree refinements](https://www.numdam.org/item/BSMF_2012__140_4_599_0/).

Let F have residue size q and odd characteristic p in the residue field. Put m=p−1. For a nonterminal different exponent d=pv+j−1, set g=gcd(m,d), e=m/g, and
```
A = (q−1) q^(v−1)/m .
```
Fix f dividing g and a marked Frobenius multiplier ξ of order f in μ_g. Write s=gcd(e,f). Then:

* Exactly **e/s different tame subfields** occur at this fixed d and ξ.
* For each such tame subfield, the field class mass with both it and ξ specified is **s A**.
* After forgetting ξ but keeping f, the number of possible tame subfields is **e ∏_(ℓ|s)(1−1/ℓ)**, with the product over prime divisors ℓ. Each receives field mass **A φ(ef)/φ(e)**, split equally over its φ(f)/φ(s) compatible marked multipliers.
* Ordinary field counts equal these masses except in the cyclic case e=f=1, when one multiplies by p.

The terminal case in mixed characteristic is more rigid: at d=p e₀+p−1 the single deterministic coset is accompanied by **one actual tame subfield**, and it receives all the q^e₀ weighted mass.

## Retain the full Kummer coordinate before quotienting

Fix a base uniformizer ϖ. Let N(-f'(π))=ϖ^d C, with C a base unit, and set θ=bar C^((q−1)/m)∈μ_m. The Kummer class in F^×/F^(×m) is precisely the valuation class d mod m and the residual coordinate θ: principal units are m-th powers by Hensel, and the residue power map identifies k_F^×/(k_F^×)^m with μ_m. The marked multiplier previously retained is only ξ=θ^e.

In a nonterminal cell the leading Eisenstein coefficient residue is uniformly distributed and independent of the constant term residue. In the different norm formula
```
bar C = [(-1)^p c₀/ϖ]^d · (-U)^p,
```
this makes θ uniform on all m choices, not only its image ξ. Each full Kummer class at the prescribed d therefore has weighted field mass A by the same coefficient probability and uniformizer Jacobian as in the cited mass proof.

Two radicals generate the same tame field T precisely when their classes generate the same cyclic subgroup. This also follows without a separate classification theorem: inside T two generators that are radicals are eigenvectors for the cyclic Galois group with faithful characters, so their ratio after raising one to the corresponding coprime exponent belongs to F. The class (d,θ) has order ef, since the valuation order is e and θ^e has order f. Fixing its valuation coordinate d while keeping T means powering by an element k∈(Z/ef)^× with k≡1 mod e. There are φ(ef)/φ(e) choices, by surjectivity of the reduction on units. Fixing ξ as well requires k≡1 mod f, leaving exactly ef/lcm(e,f)=s choices, all automatically units. There are e possible θ over a fixed ξ. This proves the first two assertions; grouping the eφ(f) full classes by their φ(ef)/φ(e) generators gives the third.

At the terminal cell, write c₀/ϖ=B₀ and v_F(p)=e₀. The dependence on -bar B₀ in bar C vanishes modulo m-th powers: its total exponent is d−p e₀=m. Thus the Kummer class itself is fixed, not merely ξ, which gives the stronger terminal assertion.

## Examples and scope

* Over Q₅ at d=6 we have m=4, e=2, g=2, A=1. The trivial marked coset has **two separate tame ramified quadratic fields**, one degree-five field over each. The nontrivial marked coset has **one tame quartic field** carrying both degree-five fields. The difference is invisible if one lists only order of wild inertia.
* Over Q₇ at d=9 we have m=6, e=2, g=3, A=1. For either primitive order-three marked multiplier there are **two** tame fields of degree six, one degree-seven field for each prescribed (tame field, multiplier). Each of those two tame fields occurs with both primitive marks.
* The d=12 Q₇ case in the earlier mass note has e=1, so specifying the marked multiplier already specifies the tame field. The coarser coset ledger is sufficient **only in that special case** (or when e=s in the given stratum).

These are exact local field counts, not global realizations or estimates for actual number fields. The analogous archive moves are the [matched quotient mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-divisor-resolvent-bank-digit-redundancy.md), the [wild leading-unit decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/213bea1a7fff95d7b03c8711111efa6e3ecd4233/research/chebotarev-a5-wild-bit-via-quintic-different-unit.md), and the [quotient versus named orbit distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (B07). Here each quotient removes a different piece: ξ forgets a part of the Kummer class, while forming T forgets a choice of generator. Their common fiber is exactly gcd(e,f).