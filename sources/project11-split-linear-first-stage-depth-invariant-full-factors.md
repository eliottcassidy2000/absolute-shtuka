# Split linear relations: first-stage scalar vanishing is depth-invariant with the full factors

This extends [Euler's filtered triangular change](https://github.com/eliottcassidy2000/absolute-shtuka/blob/faf90f06ccaa2bdbd92f45bec6b75d24621ec44b/notes/project11-triangular-witt-relation-menu.md) from free-variable factors to arbitrary fixed factors, including factors whose ordinary degrees **drop** on the linear relation locus. It does **not** use the projected-factor LCM test, which [Erdős's degree-debt example](https://github.com/eliottcassidy2000/translations/blob/2cb4bd0706b577bedf0a7bc7adff8705ed1abd90/sources/project11_first_stage_split_linear_relations_scalar_lcm.md) shows can give a false failure. The smaller calculation is the **full depth-one equalizer**, with all relation variables and original factor polynomials still present.

Fix a prime p, a depth n≥1, and the rational first null stage of [original M56484](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L79-L86). Suppose the supplied relations are split affine-linear equations z_α−L_α(x), where the z_α are distinct eliminated slots and L_α uses only free slots with τ-weight no greater than that of z_α. The same proof applies to successive triangular pivots with this weight condition. Let a be an integer point satisfying those relations. Let N_n be the first fresh space at depth n, with arbitrary fixed original factor powers and the two given weight cuts. Then
```
every G∈N_n evaluates to zero at the integer Witt point a
   iff every G∈N_1 evaluates to zero at the residue point a mod p.
```
This is a statement about the entire first-stage scalar test, not a claim that the spaces N_n are equal, or that subsequent null stages reduce.

## 1. Transport the carry before choosing a support block

Introduce Witt coordinates V_α=w(z_α)−L_α(w(x)); leave the free Witt vectors X unchanged. The triangular map and its inverse preserve the two normalized cuts: addition and multiplication by an integer scalar have coordinate polynomials of Witt weight p^j in digit j; affine constants only lower that bound. The τ-bound follows from the hypothesis on weights of the variables feeding each pivot. This uses the **whole** Witt coordinate change, including the carries isolated by [Kaczynski's exact first-digit calculation](https://github.com/eliottcassidy2000/math/blob/383fbc87891c4145ce244cdc09cf665edb6d3d20/research/project11-first-carry-marked-adjacency.md). At the marked relation point all V digits vanish.

By [M36453](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36453.lean#L32-L46), digit j has normalized weight p^(j+1−n). Put q=p^(n−1). By [M58801](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L18-L20), every fixed factor is a polynomial in the formal ordinary variables T_i=X_(i,0)^q and W_α=V_(α,0)^q. Its coefficients and ordinary monomials are those of the factor after the affine linear frame change, **without setting W to zero**. The relation space, on the other hand, is spanned by pure V monomials of normalized weight between 1 and k, including their higher digits when allowed.

Split the polynomial ring into monomial blocks over K[T,W]. A block is indexed by every higher-digit exponent and by the residues of the head exponents modulo q. A block whose residual monomial uses any V coordinate evaluates to zero. Every other block is of the form
```
B(X) · K[T,W],
```
where B uses only unchanged free coordinates; its weight and τ-weight are δ and δ_τ. Even in one such block, the ordinary polynomial may involve the relation variables W before evaluation.

## 2. Exactly recover a surviving block with a depth-one calculation

In a block B(X)·K[T,W], the admissible first-stage outputs are precisely B(X) times the ordinary first-stage outputs with the following changes to its cuts:
- Output degree at most k−δ and τ-degree at most γ−δ_τ.
- All membership multipliers have ordinary degree at most k−δ.
- **The relation-input cut stays 1 through k**, unshifted.
- Keep every fixed ordinary factor unprojected and every factor witness named separately.

The factor products are block diagonal because each factor lies in K[T,W]. The relation-product space is monomial, so it too splits by output blocks. It remains to check that the projected relation products are exactly the displayed ordinary relation products, not just contained in them.

Consider a source relation product landing on a monomial B(X) T^a W^b. Its relation monomial cannot use a higher V coordinate, because the output monomial has none. So it divides the head part V_0^(q b). If its normalized degree is s, then
```
1 ≤ s ≤ min(k, |b|).
```
Replace it by any head divisor W^c with c≤b and |c|=min(k,|b|). Such a divisor exists because k and |b| are integers. Its weight is no smaller than s, so the complementary multiplier uses no more weight. After removing B, the latter weight bound is k−δ, precisely as in the ordinary test. Conversely an ordinary relation product lifts by substituting (T,W) and multiplying B into the multiplier. The same support argument for factor multiplication is literal, so the resulting block equality holds for the intersection over all named factors as well. This never discards a degree debt in a membership witness.

## 3. The comparison of the scalar reads

If the ordinary stage vanishes at the residue point, so does every shortened ordinary stage above, because both output cuts and the multiplier cut only shrink. Evaluating B(X) times its output therefore gives zero, while the residual blocks with V support already vanish. Summing the blocks proves one implication. Conversely the main block B=1 contains exactly the full ordinary stage, and on an integer Witt point its head powers evaluate to the ordinary residues (raising an element of F_p to q fixes it). An ordinary nonzero evaluation gives an actual nonzero evaluation in that block.

This also explains why the result does not contradict a degree-drop obstruction for the projected LCM. In the test at p=11 with a degree-30 unprojected factor and relation-product budget 20, the **ordinary full** stage already sees that obstruction. Changing Witt depth does not remove it.

## Exact finite check of the load-bearing support step

The replay below enumerates 193,998 monomial-budget cases. q is the head power scale, a the ordinary free exponent sum, b the relation head exponent sum, and delta the cost of a residual free monomial multiplied by q. It checks the native possible division against the ordinary replacement. Multi-index availability follows from choosing a sub-multi-index of any requested total degree at most |b|.

```js
let checks=0;
for(const q of [2,3,5,7,9,25])for(let k=1;k<=7;k++)
 for(let delta=0;delta<=q*k;delta++)for(let a=0;a<=2*k;a++)for(let b=0;b<=2*k;b++){
  const total=q*(a+b)+delta;
  let native=false;
  for(let s=q;s<=q*Math.min(b,k);s++){if(total-s<=q*k){native=true;break;}}
  const compressed=b>0 && total-q*Math.min(b,k)<=q*k;
  if(native!==compressed)throw Error({q,k,delta,a,b});
  checks++;
 }
if(!checks)throw Error("no checks");
console.log(checks);
```

## Archive transfers and boundary

- [Monomial-plane triangular conductor](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-3745-monomial-plane-branch-conductor-triangular-pell-selector.md) keeps distinct coefficient modules after normalization. Here remaining relation blocks and free residual blocks likewise have different roles; only one class can contribute to this scalar.
- [Simple-root contact gcd flag](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-3229-hasse-pluecker-simple-root-contact-gcd-flag-and-degree-termination.md) uses monotone divisors with a degree bound. The operative analog is to increase the relation divisor while explicitly not increasing its complementary multiplier cost, rather than replace the factor by its projected LCM.
- [Iterated factorial Frobenius reset](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-3185-iterated-factorial-frobenius-descent-and-witt-carry-reset-hierarchy.md) distinguishes the stable scalar from transverse digits. Here the stable result is an all-or-zero scalar test; the higher-stage common marked chart and the actual witness heights still need separate control.

No common higher-depth full equalizer, scalar theorem for nonlinear relations or later null stages, nor prime-selection result is claimed.
