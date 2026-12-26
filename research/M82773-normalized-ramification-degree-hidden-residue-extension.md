# M82773: the normalized ramification index can be hidden until arbitrarily high named degree

## Source comparison

[Original M82773 lines 717–938](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L717-L938) and [reading edition lines 724–945](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L724-L945) were compared directly. This is a named source crosswalk, not a fresh Lean compilation.

- w770264/v949032/v040221 = placeRing/ControlData/reduce2: a valuation ring, its residue field, and a totalized residue read, zero on elements outside the ring. The latter is not a global ring homomorphism.
- w070328 = liesOverWithRamification: e>0 and w(φx)=e v(x) for all elements of K, where both orders are normalized Z-valuations.
- w505952 = exists_nonzero_order_image: for a finite extension, a normalized nontrivial valuation upstairs restricts nontrivially. If every nonzero base coefficient had valuation zero, a minimal polynomial of an upstairs uniformizer would have nonzero constant term of valuation zero and all other terms of positive valuation, contradicting its vanishing.
- w143867 = lies_over_unique2: evaluating the two candidate normalized restrictions at their uniformizers proves e|e' and e'|e, hence equality; then all orders coincide.
- w286440 = lies_over_of_uniformizer_order: divide upstairs integer order by e once every such order is a multiple of e and a named element attains e. Multiplication, ultrametric inequality, surjectivity and triviality on constants are checked before building the IndexSet.
- w171239 = exists_range_eq_approxClosure: choose the least positive attained order e, use Euclidean division with b^(−floor(w(a)/e)) to force every order divisible by e, then invoke the construction and uniqueness.
- w321903/w543140/w650735/w567534/w802534: membership is nonnegative order (or zero field element); extension respects it, induces a local ring homomorphism, and therefore a residue field map commuting even with the totalized reduce2.

The proof is about a whole field's value group, not gcd of a chosen finite generator menu. The following exact example quantifies this distinction.

## Arbitrary delay with all divisors of one fixed extension degree

Let k be any field, let D,N≥2, let e run over positive divisors of D. In the same field L=k(t,z), t,z algebraically independent, fix the t-adic valuation w, normalized by w(t)=1,w(z)=0. Its residue field is k(z). Embed the abstract rational function field K=k(U,V) using
```
U ↦ t^D,
V ↦ t^(DN) + t^(DN+e) z.
```
These are algebraically independent: over k(t), V is a nonconstant linear polynomial in z. L=K(t), and t has irreducible monic minimal polynomial X^D−U (Eisenstein at U over k(V)[U]); hence every extension has the same degree D and the same named uniformizer minimal polynomial, with constant coefficient of upstairs order D.

**Claim 1.** All restrictions have the same literal upstairs valuations on every nonzero polynomial of total degree <N in U,V, and hence on every nonzero rational function whose numerator and denominator both have degree <N. In fact for f=Σ c_ij U^i V^j,
```
w(f)=D min_{c_ij≠0}(i+Nj).
```
Each monomial has leading coefficient 1 before the scalar c_ij. Since 0≤i<N, the integers i+Nj are distinct for distinct pairs; the unique lowest term cannot cancel and its leading coefficient is independent of e. For ratios the valuations subtract, and when the order is zero the upstairs residue is the ratio of the two minimal coefficients, also independent of e. Positive order gives residue zero; negative order gives zero under totalized reduce2. Thus the whole bounded-degree order-and-residue bank agrees, not just a list of generator values.

**Claim 2.** The true normalized ramification index is e. Indeed replace the second generator by W=V−U^N=t^(DN+e)z. The orders of all monomials in U,W are multiples of e. Even tied monomials at their lowest order cannot cancel because distinct W-exponents yield distinct powers of transcendental z. Rational function orders are therefore all multiples of e. The gcd of D and DN+e is e (and attained by a Laurent monomial via Bezout). Claim 1 therefore fails to recover the actual least positive order for any e<D at a fixed degree cap r<N. The first degree at which distinct e are distinguished is **exactly N**, by V−U^N itself with order DN+e.

**Claim 3.** The residue extension is also completely variable but the product stays D. Write f=D/e. A Laurent monomial U^i W^j has order zero iff Di+(DN+e)j=0, so j is a multiple of f. Leading terms of polynomials of equal order have z-exponent differences divisible by f, and ratios of equal order leading terms lie in k(z^f). Conversely the zero-order ratio
```
W^f / U^(Nf+1)=z^f
```
exhibits the entire lower residue field k(z^f). Its inclusion in k(z) has degree f, in any characteristic (possibly inseparable). Hence [L:K]=e f=D. Arbitrarily many divisors can be hidden behind identical initial finite valuation data and the same one uniformizer polynomial. The arithmetic comparison cannot be reconstructed merely by lowering a chosen generator gcd or increasing jet precision without permitting the missing degree.

This is an exact two-variable local model. It does not give absolute shtuka existence or contradict the source, which quantifies over all field elements and chooses the actual least positive order.

## Three archive lenses

- [Named Newton polynomial degree/ramification trade](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/ramanujan_project04_named_newton_polynomial_degree_ramification.md): pure slope observations need a named preprocessing degree. Here degree is needed even to distinguish value groups, rather than just labels.
- [Multi-place Newton barcodes](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/01-canon/theorems/THM-3152-multi-place-newton-degree-barcode-and-euclidean-flag-census.md): common finite slope data has separate degree capacity and omitted zero-coordinate mass; here all initial slope data agree.
- [Sharp second triangle conductor degree](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/integer-valued-triangle-sharp-second-conductor-degree.md): one precisely located cancellation changes a conductor. Our first cancellation is V−U^N, with arbitrary cutoff N rather than a fixed prime formula.
