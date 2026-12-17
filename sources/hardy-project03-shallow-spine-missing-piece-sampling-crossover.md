# The shallow-spine coupling has an exact missing-piece crossover

In the [Poissonized Ewens coupling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e96bcb264632d930b9a2be352549b99730831719/sources/project03-shallow-spine-poissonized-ewens-and-quantitative-pd.md), sample N=1+Poisson(c)+Bernoulli(c/(c+2)) labels from P∼PD(0,2), then retain the observed pieces and renormalize to Q_c. Now sample m more labels from P. Let L be how many land in pieces unseen in the first bank, and K how many distinct unseen pieces those labels cover.

Given N=n, L has the beta-binomial law with m trials and parameters 2,n. Given L=l, the fresh labels have the Ewens(2) partition of l and hence K is its cycle count. In particular
```
P(L=0 | N=n) = n(n+1)/[(n+m)(n+m+1)].
```
This is the success probability of a specific coupling, not the total variation distance between the unmarked m-sample experiments.

## The linear-size crossover

If m/c→a>0, then for 0≤t,v≤1
```
E[t^L v^K] → (1+a)^(-2) (1−a t/(1+a))^(-2v).
```
Consequently K is asymptotically Poisson with mean 2 log(1+a), and each fresh cluster independently contributes a logarithmic-series number of labels:
```
P(cluster size j) = [a/(1+a)]^j / [j log(1+a)], j≥1.
```
Thus the missing label count is asymptotically negative binomial of shape 2, while the number of missing pieces is Poisson. The probability any fresh label sees an omitted piece tends to 1−(1+a)^(-2). When m=o(c) this failure probability tends to zero (use m E[R]), and when m/c→∞ it tends to one. When m is of order c, sample counts can expose omissions even though the ranked-mass Wasserstein distance is O(1/c).

## Proof

From the gamma-process posterior, the unseen mass R is Beta(2,n), independent of the normalized seen masses and of the unseen internal PD(0,2) frequencies. Equivalently this follows from the Ewens seating rule: on each new draw the chance of choosing the unseen group is its current weight divided by total weight, with initial group weights 2 and n. Each visit to the unseen group then follows a separate Ewens(2) seating rule, with its own initial mass 2. This proves the conditional laws and the zero-hit formula from the beta integral.

As N/c→1, cR converges to Gamma(2,1), by the representation of a beta variable as a ratio of two independent gamma variables. For m/c→a, the binomial conditional law therefore converges to Poisson(aG) mixed by G∼Gamma(2,1); its probabilities are (l+1)(1+a)^(-2)[a/(1+a)]^l. Given L=l the Ewens cycle pgf is (2v)_l/(2)_l. Summing the probabilities against that pgf gives the displayed bivariate formula. Factoring its logarithm as a Poisson generating function proves the independent logarithmic-series cluster sizes. The m/c→∞ assertion follows directly from the zero-hit formula and N/c→1.

This separates sampling omissions from transportation of the limiting masses and does not transfer to finite Lean or arithmetic realizations.
