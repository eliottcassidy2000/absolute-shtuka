# All-prime asymptotic phase diagram for the Witt dimension gate

The [depth-three switch theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md) gives the exact first degree at which prime 2 is worst. The leading slope 11/3 belongs to a full sequence: at depth three every prime is uniquely worst in a nonempty interval of limiting cutoff ratios, and this holds at every fixed depth ≥3.

## Statement

Use r+1 weights 1,p,…,p^r per slot, r≥2, and put P=p^r. Let A_p count the two-slot nonnegative solutions of total weighted degree eP; let R_p additionally require the first slot to have weight <νP. Write x=ν/e, f(s)=s^r(1−s)^r, I=∫₀¹f and F(x)=∫₀ˣf/I. Then, for 0≤ν≤e,
```
R_p/A_p = F(x) + f(x)/(2e I) · [(1−2x)Σ_(j=0)^r p^(−j) − p^(−r)] + O_r(e^(−2)).
```
The error is uniform in the prime. The worst prime for A_p/R_p maximizes the displayed score, for any fixed ratio interior to one of the phases below and all sufficiently large e.

For consecutive primes p<q, set a=1/p, b=1/q, and
```
d_(p,q)=(a^r−b^r)/(Σ_(j=1)^r (a^j−b^j)).
x_(p,q)=(1−d_(p,q))/2.
```
As x increases from 0 to 1/2, the maximizer takes the values 2,3,5,7,… in that exact order. Consecutive phases meet at x_(p,q); all interior points classify uniquely. At r=2, the switch is x_(p,q)=pq/[2(pq+p+q)], or e/ν=2+2/p+2/q. Thus the three first degree/cutoff slopes are **11/3, 46/15, 94/35**. This is a leading-order result and does not say which prime wins exactly on a switch line at finite degree.

## Uniform counting proof

Write W(t) for the first-slot count and S=Σ_(j=0)^r p^j. For each weight u=p^j use
```
(1−z^u)^(−1)=(Σ_(0≤k<P/u) z^(ku))/(1−z^P).
```
The numerator now enumerates tuples of remainders, each weighted remainder in [0,P). Because the weight-one remainder is uniform mod P, each residue class t mod P has the same count K/P of remainder tuples (K=∏_(j=0)^r P/p^j). For a uniform such tuple conditional on total remainder R≡t (mod P), W(t) equals (K/P) times the conditional expectation of binom((t−R)/P+r,r). This is the ordinary polynomial binomial: if t−R<0, then (t−R)/P is an integer in [−r,−1], so the polynomial vanishes.

Set v=t/P. Expanding the binomial uniformly for bounded R/P gives
```
W(t)/((K/P)/r!) = v^r + b(t mod P)v^(r−1) + O_r((1+v)^(r−2)),
b(j)=r[(r+1)/2−E(R/P | R≡j mod P)].
```
The mean of b over a full period is rS/(2P), since each remainder coordinate of weight u has mean (P−u)/2. The oscillating part of b contributes only O_r(P e^(2r−1)) to the product sum: on each full residue block subtract the mean of the slowly varying polynomial, and bound its variation by its derivative on that block. The last incomplete block in A is one endpoint term with one factor W(0), which also fits the error. This establishes uniformity even when p grows with e.

Sum W(t)W(eP−t) first on 0≤t<νP and then on 0≤t≤eP. The top-degree Riemann sum on the strict interval has endpoint correction −f(x)/(2eP) after normalizing; hence the last p^(−r) term. The averaged first correction integrates g(s)=s^(r−1)(1−s)^(r−1). The identity
```
[(1−2s) f(s)]' = r g(s) − (4r+2) f(s)
```
reduces the difference of corrections in the ratio to (1−2x)f(x). All remaining terms after division are O_r(e^(−2)).

## Why there are no skipped primes

Let L(a)=a+…+a^r. The function a^r as a function of L(a) is strictly convex: its derivative r a^(r−1)/L'(a) is strictly increasing on (0,1/2], since the reciprocal is (1/r)Σ_(j=1)^r j a^(j−r), strictly decreasing. The score is, apart from a common constant, (1−2x)L(a)−a^r. Thus adjacent primes have strictly ordered crossing parameters from the slopes of the successive chords of a strictly convex curve. No intermediate vertex can be skipped. The parameters d_(p,q) decrease to zero as p grows. On a fixed interior phase there is a positive score gap even against all arbitrarily large primes: the limiting score is 1−2x, and a small positive a improves it when x<1/2 and r≥2. Uniformity of the expansion promotes that strict score gap to a statement about the actual discrete ratio for large e.

This classifies a dimension-count obstruction at arbitrary fixed depth. It does not supply the geometric comparison or an absolute shtuka construction.

## Two exact boundaries

**Depth two (r=1).** For t=qp+j the one-slot number is q+1. The combined contribution from the entire q-block to the two-slot sum at degree ep is (q+1)[p(e−q)+1]. Thus R_p/A_p at 1≤ν≤e increases strictly with p: its derivative has the sign of the difference between the mean of e−q for q<ν and that for all q, both with weights q+1. Consequently the worst ratio is approached at primes tending to infinity, never at one prime. This is an exact depth distinction: the succession of finite prime phases starts at depth three.

**Half cutoff (any depth).** At e=2ν, reflection of t about νP gives R_p=(A_p−W(νP)²)/2 exactly. The prime infimum of A_p/R_p is 2, and is not attained. In fact W(T) counts the r higher-weight coordinates with weighted sum ≤T. Rounding those coordinates down after dividing by 2 gives W(T)≤2^r W(floor(T/2)). There are at least νP indices t with both t and 2νP−t ≥floor(νP/2), so A_p≥(νP)W(νP)²/4^r. For fixed ν this forces W(νP)²/A_p→0 as p increases. The centered reflection proves the endpoint statement directly, where the first-order phase gap vanishes.
