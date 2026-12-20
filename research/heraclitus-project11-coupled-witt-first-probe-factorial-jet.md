# The first Witt coefficient has a factorial jet even on coupled higher lanes

The [earlier nonflat result](https://github.com/eliottcassidy2000/math/blob/0f7ea40df0c2bea243ebfc9118058ceadb4f2432/research/project11-minimal-nonflat-additive-witt-precision-quotient.md) handles independent additive coordinates. This extends the **first-coordinate, order-one probe** to a genuinely coupled Witt lane of arbitrary Witt length d. It does not retain the higher-order probes or assert the full coupled mixed-characteristic comparison.

The source is Project 11 [M44118.lean, lines 267–322](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L267-L322): `w047974` identifies coefficient extraction, `w794605` makes the first-coefficient triangular, and `w240751` gives its Leibniz law. We use the same integral Witt addition polynomials before reduction mod p^N, not a mixed-characteristic claim from Lean. The [external reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged.

## Exact nonflat quotient

Let R=W(F_q)/p^N. Retain evaluation at all q^d coordinatewise Teichmüller lifts of W_d(F_q) and the order-one coefficient δ of translation by [t]=(t,0,…,0). At a named point a, index observations by k≥0 and set
```
Y_k(f)=δ^k f(a),       e_k=v_p(floor(k/p^(d−1))!).
```
The smallest compatible quotient is the product over named points of the following finite algebra of observation sequences:
```
Y_k ∈ p^e_k R independently,       (δY)_k=Y_(k+1),
(Y·Z)_k=Σ_(i=0)^k binom(k,i)Y_i Z_(k−i).
```
If e_k≥N the slot is zero. The kernel of the retained probe is exactly the ordinary point functions R^(q^d). The exact composition length is
```
q^d p^(d−1) Σ_(b≥0) (N−v_p(b!))_+
 = q^d p^(d−1) [(p−1)N²/2 + O_p(N log(N+2))].
```
In W₂(F₄) at N=2 this means four free R slots and four R/2 slots at each of sixteen points, total length 192. Keeping a single infinitesimal direction does not make the underlying Witt coordinates independent.

## Proof

The common kernel of all named δ^k observations is a stable ideal: δ is a derivation, and its iterated Leibniz rule proves the product assertion. Every compatible stable ideal is contained in it. Move any named point to the identity by Witt translation, which commutes with δ. Over the fraction field of W(F_q) the ghost coordinates linearize Witt addition. The order-one coefficient of [t] changes only the first ghost to first order, so the flow of δ from the identity has ghost coordinates (t,0,…,0). The k-th derivative at t=0 of f along this flow is exactly δ^k f(0).

In Witt coordinates the flow has x_j=c_j t^(p^j), c₀=1, with
```
c_j=−p^(−j) Σ_(i<j) p^i c_i^(p^(j−i)).
```
Inductively v_p(c_j)=−(p^j−1)/(p−1): under the earlier valuations the summand of least valuation is uniquely i=j−1, since consecutive valuations change by 1−p^(j−i−1)<0 before that index. A monomial of Witt weight k=Σ a_i p^i has only one nonzero observation candidate, whose valuation is v_p(k!)−Σ a_i(p^i−1)/(p−1). The smallest such valuation comes from minimizing Σ a_i. Greedy carrying minimizes it: use base-p lower digits and as many p^(d−1) units as needed. Legendre's formula then gives exactly e_k. This greedy monomial realizes the entire ideal p^e_k R in slot k, and homogeneity separates all slots. Although the flow coefficients are rational, the evaluated derivatives are integral, as is also clear from the integral derivation defining them.

Each local ideal contains every sufficiently large power of every translated Witt coordinate, because e_k tends to infinity. In the original coordinates its radical is therefore the named point modulo p, and the named-point ideals are pairwise comaximal. CRT makes all local observation sequences independent. The stated multiplication is the derivative product rule; the shift shows the exact kernel. Counting the number of consecutive k with the same floor gives the length; replacing v_p(b!) by b/(p−1)+O_p(log(b+2)) and summing the resulting linear profile gives the quadratic term. Exact integer recurrence and coin-optimization checks covered 6,000 weights for p=2,3,5 and d=1,…,4.

This is one local infinitesimal direction over a fixed prime. It supplies neither cross-prime gluing nor a construction of the unpublished absolute object.
