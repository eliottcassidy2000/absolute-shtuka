# An effective depth for the first logarithmic mark

The [infinite local overlap calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c206bd4085f35b2103aed04429c3541b3c19707/research/gauss-project03-infinite-local-logarithmic-overlap-frobenius.md) gives the eventual exact first-mark ideal p^j, but by compactness does not give a cutoff. The same first torsion layer gives an explicit one: **for every prime p and grade j≥1, it is enough to take**
```
N >= 3 p(p−1) j.
```
For a jet integral in both T and U=log(1+T) through degree N, with grades 1,…,j−1 zero, the leading coefficient is then divisible by p^j. The bound is sufficient, not claimed optimal. The ideal is attained at the same depth by ((1+T)^p−1)^j, whose U coefficients are integral. This is local finite-jet stabilization, not absolute descent.

## Quantitative torsion descent

Represent the jet by H(T) and F(U), both integral polynomials of degree ≤N, with H(T)−F(log(1+T)) vanishing through degree N. On the closed disk of radius p^(−1/(p−1)), write v for the additive Gauss valuation. Every log term of order n has valuation n/(p−1)−v_p(n)≥ n/[p(p−1)], since v_p(n)≤n/p. Products retain this linear-in-degree lower bound, so
```
v(H(T)−F(log(1+T))) ≥ (N+1)/[p(p−1)].
```
The disk is stable under all translations T↦ζ(1+T)−1 with ζ^p=1, and the logarithm is invariant under those translations. For the polynomial average H_bar=(1/p)Σ_ζ H(ζ(1+T)−1), the ultrametric inequality therefore gives
```
v(H−H_bar) ≥ (N+1)/[p(p−1)] − 1.
```
Although expressed by division by p, the average is integral: in the basis (1+T)^i it simply retains the terms with p dividing i. Thus H_bar=G(S) with integral polynomial G, where S=(1+T)^p−1.

Substitute T=exp(U)−1 on any strictly smaller U disk with valuation radius c>1/(p−1). Its Gauss norm is at most the U radius, since v_p(n!)≤(n−1)/(p−1). Bound coefficients after substitution and then let c decrease to 1/(p−1). For i≤j the difference between the U coefficients of H and H_bar has valuation at least
```
(N+1)/[p(p−1)] − 1 − i/(p−1).
```
With the stated cutoff this is greater than 2j−1, so the integer-valued valuation is at least 2j. The formal U coefficients of H through N equal those of F by the original jet congruence. Consequently the nonconstant coefficients of H_bar in degrees <j are divisible by p^(2j), and its degree-j coefficient is congruent to the original mark modulo p^(2j).

## Prevent contamination from lower grades

Write H_bar=G(exp(pU)−1). For 1≤i<j compute the coefficient g_i of S^i by substituting U=log(1+S)/p. The coefficient of S^i in log(1+S)^k has valuation at least −v_p(i!), by the signed Stirling formula. Thus each nonconstant coefficient of H_bar that can contribute to g_i loses at most i+v_p(i!)≤2i−1 digits in this substitution. Keep the contribution to [U^j] rather than demanding p^j of g_i itself. The loss bound k+v_p(i!)≤i+v_p(i!) gives
```
v_p(g_i) ≥ 2j−i−v_p(i!).
```
The p-integral series exp(pU)−1 has **every** coefficient divisible by p, so its i-th power restores i digits. As v_p(i!)≤i−1<j, the contribution of each i<j to the grade-j mark is divisible by p^j. For i=j, only the linear coefficient of exp(pU)−1 is used; this is p and gives a factor p^j outright. Terms i>j cannot contribute. Thus the grade-j mark of H_bar, and hence the original mark, is divisible by p^j.
