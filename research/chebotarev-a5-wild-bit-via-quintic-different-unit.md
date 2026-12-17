# The wild A5 involution bit is the signed leading unit of the quintic different

In the [quintic fingerprint correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d426149e6d4b309ef2518b6684abcb4c06fcea1/research/chebotarev-a5-involution-quintic-fingerprint-wild-ambiguity.md), the only extra read is at 5 when the quintic is totally ramified. It can be made **inside the quintic**, without constructing its normal closure or factoring a resolvent.

Let K/Q₅ be the totally ramified local quintic with normal closure inside A₅, choose any uniformizer π in K, and let f be its monic Eisenstein minimal polynomial. Put d=v_K(f′(π)), with v_K(π)=1. Then the correction flag is
```
1 exactly if 4|d and f′(π)/π^d ≡ +1 mod π.
```
When 4|d, the only possible residues are +1 (unramified quadratic in the normal closure) and −1 (cyclic quintic). When 4∤d the flag is zero. No choice of π alters this test. In particular the two discriminant-exponent-eight examples are separated by a single signed leading coefficient, even though the exponent and local splitting fingerprint agree.

## Proof

Let L be the normal closure. The transitive local group D is C₅ or D₁₀ by the subgroup classification in the cited note. Write σ for a generator of its normal order-five subgroup. Since this group is wild inertia, it acts trivially on the residue field and on every graded piece of the valuation filtration of L (it is trivial on the first graded piece because the tame character has prime-to-5 order, then on every piece by multiplication).

All four differences σⁱπ−π, i=1,…,4 have equal valuation. One direction follows by expressing σⁱπ−π as a sum of translates of σπ−π; the reverse follows by writing σ as a power of σⁱ and using the same argument. Their product is f′(π), so their common valuation in units of v_K is d/4.

If 4∤d, L/K cannot be unramified, ruling out the correction flag. Otherwise put h=d/4 and let a in the residue field of L be the nonzero class of (σπ−π)/πʰ. The four normalized differences reduce to a,2a,3a,4a: use the same telescoping sums and triviality of wild inertia on graded pieces. Therefore the residue of f′(π)/π^d is −a⁴, using the product of the four nonzero classes of F₅.

If D=C₅, the residue field is F₅, giving −a⁴=−1. If D=D₁₀, its reflection can be chosen to fix π (the stabilizer of K); it conjugates σ to σ⁻¹ and therefore sends a to −a. It cannot lie in inertia as a≠0 in characteristic five. Thus L/K is unramified quadratic, and Frobenius acts by a⁵=−a. Now −a⁴=+1. This proves all branches and automatically proves independence of the uniformizer.

## Replay from coefficients

The valuation d and its leading coefficient require only one short arithmetic expression in the Eisenstein basis. Write f(X)=X⁵+Σ_(j=0)^4 c_j Xʲ. For j=1,…,5 put c₅=1 and ignore zero terms. The numbers 5v₅(jc_j)+j−1 are distinct modulo five, so the smallest is d and has a unique minimizer j. Set v=v₅(jc_j). Then
```
f′(π)/π^d mod π = [(jc_j)/5^v] · [−(c₀/5)^(-1)]^v mod 5.
```
Indeed π⁵/5 ≡ −c₀/5 mod π by the Eisenstein equation. For example if d=8, the unique term is j=4 with v₅(c₄)=1: the correction is present iff c₄/5 ≡ c₀/5 mod 5, and absent iff they are negatives. This only applies to a uniformizer's Eisenstein polynomial, not an arbitrary global integral generator.

The transfer from the [gluing atlas A01/B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) is literal here: division by the forced valuation retains a signed graded unit, and the two candidate signs record whether the common layer descends. The computation replaces the local flag only; it leaves the underlying abelian Chebotarev input unchanged and is not a Lean replay.
