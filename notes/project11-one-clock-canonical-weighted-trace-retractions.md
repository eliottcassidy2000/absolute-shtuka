# One marked additive clock supplies every weighted trace in its tower

[Euler's coherent retractions](https://github.com/eliottcassidy2000/math/blob/92cfe335fbca912ce7d0b018d2893e94868fdbbf/research/project11-witt-tower-weighted-trace-one-coherent-mark.md) use a compatible family of trace-one weights. For the [additive clock tower](https://github.com/eliottcassidy2000/math/blob/6a2dc8b60b011a2a0d94d4e4860ccc3c2042252f/research/project11-witt-additive-clock-all-precision-phase-refinement.md), the family can be recovered from **one marked clock**, with no additional freely chosen weight at each stage.

Let O_m=W(F_(p^(p^m))), O_0=Z_p, and σ the absolute Witt Frobenius. Let Z be a supplied compatible clock with σZ−Z=1 and reductions Z mod p^m in O_m/p^m. Take z_m to be its canonical truncation to the first m Witt coordinates, embedded in O_m; take z_0=0. Put

```
D_m = (z_m−z_(m−1))/p^(m−1) ∈ O_m,
τ_m = σ^(p^(m−1)).
```

Since τ_m fixes z_(m−1) and moves z_m by p^(m−1) modulo p^m, the residue of D_m satisfies τ_m D_m−D_m=1 mod p. In particular the p residues of its relative conjugates are distinct, so D_m generates the relative extension and its first p powers give an integral basis. Let f_m be its monic minimal polynomial.

## The exact weighted read

For a base anchor a∈O_(m−1), set
```
w_m(a) = f_m(a) / ((a−D_m) f'_m(D_m)),
E_m(a)(x) = Tr_(m/m−1)(w_m(a) x).
```
Both denominators are units: the residue of D_m has degree p over the preceding field, and its conjugates are distinct. The numerator is also a unit. For every polynomial g of degree less than p with coefficients in O_(m−1),

    E_m(a)(g(D_m)) = g(a).

Indeed, the p conjugates of the weight are exactly the Lagrange interpolation coefficients at a. Thus E_m(a) is a trace-one weighted retraction. At a=0, it is coefficient extraction in the named D_m basis. Its weight has the explicit residue 1−D_m^(p−1): write f_m(T) mod p as T^p−T−β, use f'_m=−1 and D_m^p−D_m=β in the residue field. This does not assert that a fixed weight can simply be embedded into the next layer.

Choose a=0 at every level. Multiplying these trace-one weights along the tower yields Euler's compatible family. The reductions z_m are already fixed by the one supplied clock, so the resulting reads require no independent trace-one choices. They compose and extend by continuity on the completed tower. The same applies if the anchors are supplied by a fixed rule in the old field. At one level the p evaluations at anchors 0,…,p−1 give an integral Vandermonde inverse for the entire degree-<p packet.

## Exact boundary: no multiplicative descent

This retraction behaves like evaluation on products whose total degree in D_m is below p. At total degree p the first correction is forced. For g,h of total degree exactly p and leading coefficients b,c, polynomial division by f_m gives
```
E_m(a)(g(D_m)h(D_m)) − g(a)h(a) = −bc f_m(a).
```
For b,c units this already fails in residue. No amount of additional Witt precision repairs it. Thus low-degree polynomial packets in the supplied clock coordinate descend with no loss; applying the retraction to a rational quotient or an inverse without reducing it into that basis is not justified. In particular this does not yet descend [the normalized singular-pair trace test](https://github.com/eliottcassidy2000/math/blob/2e9ecc354b1179392b0dfacdeb5559ae226ce71a/research/project11_shift_residual_witt_traces_exact_anchoring_and_singular_pair.md) on arbitrary tower-valued donors or recover Frobenius equivariance. This is a local clock construction, not identification of the Lean-selected pivot or cross-prime gluing.
