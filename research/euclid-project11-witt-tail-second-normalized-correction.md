# Project 11: the second normalized correction of the scalar Witt tail

This follows [Neményi's fixed point](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291db12fd69981ec7dd26455975bfd5c3e16e067/research/nemenyi-project11-witt-tail-unique-p-adic-limit.md) and [Erdős's first correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecee5e9d905fce833eab22938fa061bcc58e6bd/research/erdos-project11-witt-tail-first-normalized-correction.md). Take the Witt digits c_i of p^a, L=log(c_a), limiting tail x, and first correction C, with c_(a+r)=x+p^r C+o(p^r) in the p-adic convention. At p=2 the logarithm kills the sign, as in the earlier papers. There is a further asymptotic

    lim (c_(a+r) − x − p^r C)/p^(2r) = B,
    B = −(L³/6 + (C²/2) Σ_(s≥1) (p^s−1) x^(p^s−2)/p^(2s))
           /(1 + Σ_(s≥1) x^(p^s−1)/p^(2s)).

At odd p with L≠0 the second correction has exact valuation 3 v_p(L)−v_p(6). **At p=2, for every a≥2 the second correction has exact valuation 14.** Thus, after removing the constant and first correction, the next nonzero digit eventually occurs at depth 2r+14. The two putative valuation-11 contributions cancel. For a=1 in the binary chart, L=x=C=B=0. This concerns the full scalar translation chart, not an arbitrary restricted chart or global descent.

## Derivation and convergence

Let T=p^r and insert x+C T+B T² into the normalized ghost recurrence of the two prior notes. In the s-th delayed term substitute T/p^s before taking the p^s power. The normalized pivot is (1−exp(LT))/T; at order two its contribution is −L³/6. The coefficient of B from the s-th delayed power is x^(p^s−1)/p^(2s), and the quadratic coefficient in C is (p^s−1)x^(p^s−2)/(2p^(2s)). This gives the displayed formula.

For a convergence check set Y_r=x+C p^r and D_r=(c_(a+r)−Y_r)/p^(2r). Use m=2 at odd p and m=4 at p=2; all Y_r and sufficiently late c_(a+r) have valuation ≥m. The binary assertion for a≥2 is shown below and follows for the late digits from convergence to x; when a=1, convergence to zero suffices. For delayed indices r−s in this tail, factor the difference of the two p^s-th powers. After division by p^s p^(2r), the coefficient of D_(r−s) has valuation at least m(p^s−1)−3s, which is ≥1 and tends to infinity. For each fixed s it converges to x^(p^s−1)/p^(2s). The finitely many earlier digits not satisfying the m-bound make a vanishing contribution, since they still have valuation at least 2 and their exponents grow exponentially with r. The pre-pivot sum likewise tends to zero after division by p^(2r), by its previous bound with one more r subtracted.

The residual obtained by inserting Y_r alone is bounded after division by p^(2r), and converges to the negative numerator displayed above: constants and first-order terms cancel by definition of x,C. For the quadratic and higher terms in Y_(r−s)^(p^s), after scaling, a uniform coefficient valuation bound is m p^s−3s, so the large-s tails vanish uniformly. The fixed-point constants and first-order terms omitted by s≥r also vanish after scaling, by exponential growth of p^s. The recursion therefore first bounds all D_r below in valuation (use the minimum of the finitely many initial valuations and a uniform bound for the residual). Then, starting from this uniform lower bound, induction on precision gives D_r→B: the coefficients gain one digit, the high-s tail disappears at any fixed precision, and the bounded residual has the computed limit. This establishes an asymptotic, not just a formal coefficient calculation.

## The binary cancellation

The pre-pivot ghost identity gives v_2(c_(a−h))≥h by induction. In the three positions nearest the pivot, contributions from earlier positions vanish at the indicated precisions, yielding

    c_(a−2) ≡ 4 mod 32,
    c_(a−1) ≡ 2−c_(a−2)²/2 ≡ −6 mod 128,
    c_a ≡ 1−c_(a−1)²/2−c_(a−2)^4/4 ≡ −81 mod 256.

Hence L/16≡13 mod 16 by the logarithm of 81=1+80 (its first two terms suffice here). In particular v_2(x)=v_2(L)=4. Let D1=1+Σ x^(p^s−1)/p^s, the denominator for C in the first correction. Then D1²≡1 mod 16. In the second-correction numerator, s≥2 terms contribute only at valuation ≥17; combine the pivot cubic and s=1 quadratic as

    (L³/6) × (1 + 3L/(16 D1²)).

The second factor is 8 mod 16, and v_2(L³/6)=11. The denominator for B is a unit, giving 14. At odd p the quadratic terms are strictly higher in valuation than L³/6 using v_p(x)=v_p(L)≥2 and v_p(C)=2v_p(L).

Direct modular checks using the ghost replay of Erdős at r=26 and 36 agreed to precision p^23 for primes 2,3,5,7 and a=1,2,3. For p=2,a=2, B≡2,768,896 mod 2^23, or B/2^14≡9 mod 16. The lesson for the older [Witt long-jet digit persistence](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/witt-clock-digit-loss-lp-persistency.md) is that apparent leading coefficients in two named paths must be added before asking for the first observable digit.
