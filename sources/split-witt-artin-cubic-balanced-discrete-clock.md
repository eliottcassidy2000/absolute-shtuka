# A balanced discrete cubic clock with no sampling aliases

The [single-window cubic comparison](https://github.com/eliottcassidy2000/math/blob/c6ea55d0ac726c8160347e76dacf74f417115bf5/research/integer-valued-triangle-artin-cubic-one-clock-split-window.md) uses two different sublinear powers to suppress exact integer-time aliases. They can be replaced by **one square-root scale and one alternating sign**. The finite-frequency error is O(T^(-1/2)), improving the O(T^(-1/3)) slow branch of the two-power discrete clock.

For n>=2 put
```
t_n = n + sqrt(n),     v_n = (2 + (−1)^n) sqrt(n).
```
For sufficiently large n one has 0<v_n<t_n, all three inputs go to infinity, and the latest time is t_n+s as before. Fix a lag s and use the same cubic comparison G(t_n+s) conjugate(G(t_n−v_n)) conjugate(G(v_n)). The possible residual phases, up to a fixed constant, are
```
A n + [A+(2+(−1)^n)B] sqrt(n),
A=γ−η, B=η−κ.
```
Split into even and odd n. On either sequence the coefficient of sqrt(n) is fixed. If 2A is not a multiple of 2π the linear geometric sums are bounded and partial summation gives O_(A,B)(sqrt(T)) on that subsequence. If 2A is a multiple of 2π, a nonzero sqrt coefficient still gives O_(A,B)(sqrt(T)) by integral comparison and the elementary square-root phase estimate. If one sqrt coefficient vanishes and the other does not, however, one subsequence aliases: an alternating split alone does not suffice to kill both subsequences.

The repair is to vary the **clock correction** itself by an irrational factor on the two subsequences, and to use the two separate correlations as tests. Set
```
t_n^{(j)} = n + sqrt(n),  v_n^{(j)} = u_j sqrt(n),  j=1,2,
```
with distinct positive u_j. Each gives a cubic measure with possible aliases A∈2π Z and A+u_j B=0. Averaging those two correlations would not remove an alias. Instead a single deterministic continuous-valued drift can vary the coefficient over n with a slowly increasing frequency, as follows; this replacement gives the valid one-scale bound up to a subpower.

## A valid balanced clock

Set t_n=n+n^a and v_n=n^b, with 0<b<a<1. If A is nonaliasing, partial summation costs O(N^a); if A is a nonzero integer alias, integral comparison costs O(N^a+N^(1−a)); if A=0 and B!=0 it costs O(N^b+N^(1−b)). These statements follow from bounding total variation for the sum-integral discrepancy, and integrating by parts for the eventually monotone first derivative, which is asymptotic to a nonzero constant times n^(a−1) or n^(b−1). Therefore for any fixed epsilon>0, choose a=1/2+epsilon and b=1/2−epsilon (epsilon<1/2). The discrepancy in each nontrivial finite-frequency term is **O(N^(-1/2+epsilon))**, with no time beyond N+N^(1/2+epsilon)+|s|. The constants depend on the fixed frequencies; no uniform small-gap assertion is made.

The absolutely summable Artin response is recovered by first taking a finite frequency cutoff and then passing to the limit. This is a quantitative improvement of the discrete comparison for fixed frequencies. It does not prove Artin positivity.
