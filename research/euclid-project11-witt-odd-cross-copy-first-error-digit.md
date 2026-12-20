# Odd-prime cross-copy Witt contrast: exact first error digit at every depth

[Heraclitus's aligned-tail theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96dba020702cfefc1c3b37bf6673d6368833abd3/research/heraclitus-project11-witt-aligned-tail-cross-copy-isometry.md) gives an error of valuation at least J+r. For odd p its exact valuation is **J+r+p−1**, and after dividing out that power of p the leading digit is the negative of the limiting contrast's leading digit.

Use the source's notation C_r(a), x(a), log pivot ℓ(a), J=J(a), and write δ=x(a+1)−x(a), η_r=C_r(a+1)−C_r(a)−δ. Put e=p−1. Then, for every a,r≥1 and odd prime p,
    
    ΔC_r ≡ (1−p^(r+e)) δ   (mod p^(J+r+e+1)),
    v_p(η_r)=J+r+e.

The same signed law holds for a versus any b>a with J=J(a), by telescoping and strict increase of J. This is an exact finite-depth scalar statement, not an assertion about the geometric descent or which restricted probes detect it.

## Proof

From the [pivot recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d590ee7dc664265bc798c02d97794da3423b3bdd/research/heraclitus-project11-witt-copy-count-pivot-and-unit-mode-quadratic-precision.md), only the h=1 term contributes to the pivot at order p^e. Thus ℓ(a)≡−p^e mod p^(e+1). The fixed-point equation gives x(a)≡+p^e mod p^(e+1) and δ≡−Δℓ mod p^(J+1). In particular v_p(Δℓ)=J. Use the ghost recurrence and notation Φ_s(z)=z^(p^s)/p^s from the aligned-tail paper.

First, each single-chart error C_j−x has valuation ≥j+2e. The pivot error ψ_j(ℓ)+ℓ starts in valuation j+2e. Each pre-pivot term has valuation ≥h(p^(j+h)−1)−j≥j+2e; this is checked at h=j=1 and both margins increase. Omitted fixed-point terms s≥j have valuation e p^s−s≥j+2e. On p^e-integral inputs the polynomial difference Φ_s(y)−Φ_s(z) gains at least e(p^s−1)−s≥s digits. These four estimates induct from j=1.

Now induct on r for the signed law. In the pivot error the degree-two term contributes
     
    −p^r Δℓ (ℓ(a+1)+ℓ(a))/2
      ≡ p^(r+e) Δℓ ≡ −p^(r+e)δ  (mod p^(J+r+e+1)).

For degree k≥3 the additional valuation relative to J+r+e is at least (k−2)(r+e)−v_p(k!)≥1. All remaining contributions cost at least J+r+e+1:

* Paired pre-pivot terms have the source's lower bound J−e h(h+1)/2−h+h p^(r+h); subtracting J, its minimum margin above r+e grows with r,h, with h=r=1 already strictly positive. The extra unpaired pre-pivot term at h=a+1 has bound h(p^(r+h)−1)−r. To compare it with J+r+e, use J=e h(h+1)/2+h−1, first at r=1 with p^(h+1)≥1+(h+1)e+binom(h+1,2)e², and then monotonicity in r.
* For a matched delay j=r−s, the term containing η_j gains at least e(p^s−1)−s≥s+1, so its valuation is ≥J+r+e+1. The mixed difference in δ and C_j(a)−x(a) is divisible before the p^s denominator by their product, times p^(e(p^s−2)). Its valuation is ≥J+r+e p^s−2s≥J+r+e+1.
* For an omitted delay s≥r both limit inputs have valuation e and equal unit mod p. Lifting the exponent on the units gives valuation exactly J+e(p^s−1) for their Φ_s contrast. This is ≥J+r+e+1.

This leaves the single quadratic pivot digit with no possible cancellation. The estimates deliberately distinguish odd p from the binary case, where the same separation fails at early depth.

## Exact replay

Take the JavaScript replay in the aligned-tail paper. For p=3,5,7,11, a=1,…,8, depths 1,…,16, use K=J+16+22 in both the ghost and fixed-point replays and check, after computing d and e (the latter named e in that code), that

    v(e+(Y-X)*p**BigInt(r+Number(p)-1),p) >= J+r+Number(p).

All 512 signed digit checks pass. At p=2 the same experiment instead sees zero extra digits at depths 2 and 3, so the odd-prime result is not a uniform improvement across all primes.
