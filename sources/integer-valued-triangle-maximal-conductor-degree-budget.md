# The maximal conductor at degree d and the cost of its second prime layer

Use the [sharp prime-power degree theorem](https://github.com/eliottcassidy2000/math/blob/188fa08c3a66bf14490dbf40f60b885e5b917607/research/integer-valued-triangle-sharp-all-prime-power-conductor-degrees.md). At degree at most d the attainable stabilized conductors are **exactly the divisors** of
```
C_d = product_p p^max{e>=0: p^(e−1)[1+e(p−1)]<=d},
```
where the zero exponent is admitted by convention. In particular there is one polynomial attaining all local maxima at once. Beyond this exact answer, the improvement on the naive lcm bound has a clean asymptotic:
```
log lcm(1,...,d) − log C_d
   = (1−1/sqrt(2)) sqrt(d) + o(sqrt(d)).
```
Equivalently log C_d = θ(d) + sqrt(d/2) + o(sqrt(d)), with θ(x)=Σ_{p<=x}log p. Writing θ(d) rather than d in the second statement is essential; ordinary prime number theorem error at d does not justify a sqrt(d) correction to d.

## Price the layers separately

For each prime power condition p^(e−1)[1+e(p−1)]<=d the lower bound is necessary. Conversely any divisor of C_d is realizable by summing the separate pure-prime-power phases in the same variable, at degree the maximum, not the sum. This is the simultaneous part of the cited theorem. The degree-dependent maximal conductor is therefore a divisibility maximum, not merely a maximum in size.

The e=1 condition is exactly p<=d, the entire first Chebyshev layer. For e=2 the upper endpoint is
```
p <= (1+sqrt(1+8d))/4 = sqrt(d/2)+O(1).
```
All e>=3 conditions imply p^e<=d, so their total contribution is at most Σ_(e=3)^floor(log_2 d) θ(d^(1/e)) = O(d^(1/3) log d), by the elementary Chebyshev bound θ(x)=O(x). The corresponding first two layers of log lcm(1,...,d) are θ(d)+θ(sqrt(d)), with the same bound for its higher layers. Subtract to cancel θ(d) exactly; apply the prime number theorem only at the two square-root endpoints. This proves the asymptotic and identifies the second digit as the leading lost term. In particular log C_d~d despite a genuine nonsquarefree deficit in the lcm estimate.

This is a height comparison for the exact polynomial conductor only. It does not provide a height inequality for general absolute-shtuka data.
