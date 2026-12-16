# Project 04: coefficient-height-free bounds for the entire signed clearing ideal

Let g be a rational coefficient vector in a fixed d-dimensional Q-frame, in one variable. Write g=(U/D)P where D is the least common denominator, U the ground numerator gcd, and P a primitive polynomial vector (its coordinates have gcd 1). Let s be the number of distinct irreducible divisors of D and B the largest degree of a coordinate of P. For 2≤r<d, there are r independent primitive integer trace weights whose reduced rational traces recover **both D and U**. Their coordinate height is at most a constant depending only on d and r times the following envelope:
```
min over 1≤k<r of
max( (s+1)^(1/k − 1/d),
     (B+1)^(1/(r−k) − 1/(d−k)) ).
```
No size bound on the polynomial coefficients, nor a small good-reduction prime for P, is used. This is an upper bound, not a matching degree lower bound. A separate bound convenient when D has many factors is
```
O_(d,r)((s+B+1)^(1/(r−1) − 1/(d−1))).
```
For example, with three rows in degree four, the first envelope allows either max((s+1)^(3/4),(B+1)^(1/6)) or max((s+1)^(1/4),(B+1)^(1/2)). The second bound is O((s+B+1)^(1/6)). For r=d the coordinate basis works at height one.

## Use a coordinate projection on the common kernel

For every irreducible f, P mod f is nonzero. For each f dividing D the full pole survives exactly when some chosen row evaluates P nontrivially modulo f. At f not dividing D, common divisibility of the reduced trace numerators beyond the true U is precisely the condition that every chosen row vanishes on P mod f. At f dividing D, one full-pole trace already prevents a spurious common numerator factor. Equivalently, at every f we want a row where the valuation equals the signed minimum of the original coefficient valuations; every other row can only raise it. An identically zero trace has valuation +∞ and may be omitted from gcd and lcm.

Take k short independent rows W seeing all s polar directions, by the [elementary joint-height law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9f9f5bc038f6dc621e25e8b0fc00540c94d5c8a/sources/project04-elementary-flag-joint-trace-height-all-ranks.md). Include one nonzero value P(t₀) at a rational t₀ in the marked list so that at least one of their projected polynomials is not identically zero. The gcd of the nonzero projected polynomials has at most B distinct irreducible factors. These are the only new factors to guard, even though their locations depend on W. For each such f, P mod f lies in the (d−k)-dimensional common kernel K of W after scalar extension, and it is nonzero there.

Choose d−k original coordinates for which the restriction π:K→Q^(d−k) is an isomorphism, by choosing a nonzero maximal coordinate minor of any basis of K. This map remains an isomorphism over every residue extension of Q. Apply the joint-height law to the at most B projected residual directions in dimension d−k, using r−k rows. Extend these shorter rows by zero on the other original coordinates. Every residual direction now survives a trace, and **no extra coefficient height is incurred in returning to the original frame**. In fact the coordinate row subspace on those coordinates intersects K^⊥ only in zero, so the inserted rows remain independent of W. This proves the envelope.

For the alternative, take a single nonzero coordinate read of P at height one. Collect both the polar directions it missed and the actual factors of that coordinate polynomial. Their union has size at most s+B, and every direction in it lies in the kernel of that same coordinate read. Apply the same projection step with r−1 rows in dimension d−1. This does not require the first row individually to have the full denominator. The denominator is the lcm of the output denominators, and the true numerator factor is the gcd of their reduced numerators.

## Whole-report faults

If N traces are permitted, with t wrong whole reports and h erasures, take r=N−2t−h≥2. Construct the r-row bank above and combine its rows through an integral Vandermonde evaluation bank with N distinct integer arguments. The total height changes only by a factor depending on N and r. At every irreducible f, the lowest-valuation residue is some nonzero vector in the r readings, so its Vandermonde encoding is a nonzero polynomial of degree at most r−1. At least 2t+h+1 positions therefore attain the minimum signed valuation. After erasures and corruptions, the (t+1)-st smallest signed valuation gives that true minimum: at most t positions can move below it, and at least t+1 truthful positions still equal it. This recovers both clearing ideals, including factors generated during the first projection. The all-rank [temporary-prime approach](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ed45162b107cc9c677a8f9c93b5c7fe85ec89df/sources/project04-all-rank-trace-height-via-temporary-finite-field.md) gives a separate route with input coefficient-height dependence; the bound here is purely in s and B.

This is a one-variable, fixed-frame trace result. It is not a bound on the ambient coefficient frame, a multivariate degree-optimal statement, or an arithmetic descent result.
