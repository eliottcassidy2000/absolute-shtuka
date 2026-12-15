# The first divided-jet composition carry fits in the original Roth terminal caps as an outer read

This joins three different results: [Riemann’s divided graph jets](https://github.com/eliottcassidy2000/math/blob/5180cfe988692b7f141be296536dc467646d6144/research/absolute_shtuka_roth_all_order_divided_graph_jets_sharp_bounded_transport_20261215.md), [the isolated vertical returns](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3d1fb9645842803e2a169c2cde353c80881246a/sources/fermat-roth-compensated-derivative-restricted-power-ladder.md), and [Kaczynski’s actual terminal unit in the new second-stage intersection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26b3ad05867960da73e0d038eda322dbc094b777/sources/project11-roth-first-carry-mark-fits-actual-terminal-rows.md). The new result is **membership of marked outer response polynomials**, at unchanged caps; it is not invariance of the original rows under the full divided operators.

## First failure of scalar composition and the marked correction

Let a_i(t)=1+V^i[t] be a curve of Witt units, 0≤i<n, and define J_(i,j) by coefficient extraction on the compensated action
```
 (X,Y,Z) ↦ (a_i(t)X,Y,Z+F(a_i(t)X,Y)−F(X,Y)).
```
Use the scalar composition law h=t+s+ts for i=0, and h=t+s for i>0. In the two-parameter ring modulo (t,s)^(p+1), the ratio a_i(t)a_i(s)/a_i(h) is exactly
```
 1+V^(i+1)[C_p(t,s)],     C_p=(t^p+s^p−(t+s)^p)/p mod p.
```
At the last visible index i=n−1, V^n is zero and there is no defect.

For the head curve, a_0(t)a_0(s)=1+[t]+[s]+[ts]. The difference from 1+[h] has zero head; its next ghost, after dividing by p integrally, is (t^p+s^p+(ts)^p−h^p)/p. Terms involving ts have total degree above p in that difference, and every higher Witt component has total degree at least p² by homogeneity in the inputs t,s,ts and h. Dividing by a_0(h) cannot alter the degree-p vertical displacement. For i>0, the product of the two V^i terms is p^i V^i[ts] and starts in total degree 2p^i>p; the difference between their sum and V^i[t+s] is the same Witt addition carry shifted up by i. This proves the ratio formula in both cases.

Thus for a,b≥0 with a+b<p the scalar rule is exact. At a+b=p with 0<a,b<p,
```
 J_(i,a) J_(i,b) − [t^a s^b] Σ_(j=0)^p h(t,s)^j J_(i,j)
       = ((−1)^a/a) T_(i+1).
```
Here T_(i+1) is the isolated compensated derivative at index i+1. Its coefficient is −binom(p,a)/p=(−1)^a/a mod p, which is never zero. The base parameter rule is forced by the first active coordinate, so changing its higher scalar coefficients cannot remove this marked vertical move. This identity is about a *mixed* divided coefficient; neither the pth divided jet by itself nor a formal pth power of a scalar-parameter derivative substitutes for it. As a check, the 149 mixed coefficients for primes 2 through 31 agree by direct integer binomial extraction.

## Keep the old unit and buy only the outer marks

Work under the source parameter/slack hypotheses in the unit construction cited above. In particular that construction uses an internal ordinary cap k′=k−d−1, and the new second-stage intersection has discounted reserve at least 3dλ. Let P₀ be the same powered-head polynomial, a unit at the candidate point. Its original branch representations place it in the **intersection**, with no need to use the exported sum with the preceding stage. If a polynomial Q has ordinary weight ≤d and discounted weight ≤d(1+s)λ, then P₀Q can be inserted by multiplying each displayed **outer** multiplier by Q, without changing any stage-one element or relation. The ordinary inner reserve d+1 and the discounted reserve cover this product. This is the same exact membership operation as the earlier carry mark, with a different class of outer factors.

Take Q to be any single coordinate response of X,Y,Z under a jet of order l of the i-th compensated curve, provided l p^i≤P=p^(n−1). It meets those bounds. In fact the input changes are slot-homogeneous. In the output increment, a term of ordinary Witt binomial index r arises from powers of V^i[t] and starts in Witt position ≥i. There `(V^i[t])^r=p^(i(r−1))V^i[t^r]`; at position k≥i every contributing Witt-coordinate monomial of the increment consumes at least p^(k−i) units of parameter degree, and has input homogeneous weight d p^k. Witt addition homogeneity then gives ordinary extra weight at most (d−1)l p^i/P and discounted extra weight at most κλ l p^i/P, by the same digit-slot ledger as the head curve. This argument applies to successive moves as well: sum the costs for the two coefficient orders. A single Z coordinate starts with ordinary weight ≤1 and discounted weight ≤(d(1+s)−κ)λ, so the outer factor after the coefficient extraction has ordinary weight ≤d and discounted weight ≤d(1+s)λ. The bounds for input coordinates are even smaller.

For every i≤n−2 the first mixed defect has effective budget p·p^i≤P. Therefore each single-coordinate mixed response on the left of the composition formula, each scalar-model term, and the isolated response on the right is readable in the **actual original second-stage intersection** by comparing the evaluations of P₀Q and P₀. In particular at coordinate z_(i+1) this reads g^(p^(i+1)), and all the corresponding triangular higher-coordinate responses are also admitted. This is a statement about marked polynomials expressible with the source outer multipliers; it does not assert that the original source evaluated these new polynomials, that a particular derivative value is nonzero, or that applying the operator to an *arbitrary original terminal element* stays inside the original bounds. It keeps the same axes, prime and evaluation point and uses no input digit specialized to zero.

## Boundary of deobfuscation

The new read retains both the labels and the first compositional higher-digit defect. It gives a concrete packet to compare with vertical Smith directions before inverting either axis. There is still no prime-independent set of actual selector rows, no common bounded-height lattice across primes, and no absolute shtuka constructed.
