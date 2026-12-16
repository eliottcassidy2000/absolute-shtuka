# Project 04: an elementary moving-factor sieve for the entire signed clearing ideal

Write a rational coefficient vector as g=(U/D)P in a fixed d-dimensional Q-frame, in one variable. Here D is the least common denominator, U is the ground numerator gcd, and P is a primitive polynomial vector. For 2≤r<d, there are r independent primitive traces recovering **both D and U**, with height
```
O_(d,r)((E+1)^((d−r)/((r−1)(d−1)))).
```
Here E may be taken as the **smallest number of distinct irreducible factors in any nonzero coordinate of P**. In particular E is at most the smallest degree of a nonzero coordinate, and at most the largest degree B. There is no dependence on the number of poles or the size of the polynomial coefficients. For r=d the coordinate basis has height one.

This gives the same degree-only exponent as the [projective-curve and short-flag method](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1d005e066ee13b2d430e4bd0e0f6b7a91c4387f/sources/heraclitus_project04_projective_numerator_curve_joint_trace_height.md), by a different elementary mechanism: **a projection that loses a genuine pole must create a zero of that same projected primitive numerator**. Thus one finite list of actual factors catches both faults. There is no sharpness claim for the degree or E exponent.

## Conditional completion after any named first bank

More generally, fix k independent integer rows of height at most H₀, with 1≤k<r, provided at least one of the projected polynomials is not identically zero. Let G be the gcd of the nonzero polynomials obtained by applying those rows to P, and E the number of its distinct irreducible factors. Complete the prescribed bank to r independent rows with maximum height
```
O_(d,r)(max(H₀, (E+1)^(1/(r−k) − 1/(d−k)))).
```
The first k rows do not have to see all poles. The estimate depends on the actual first gcd, which can be much cheaper than a bound from polynomial degrees. Normalize gcds of row coordinates without changing valuations or rational span if primitive weights are required.

At any irreducible f of Q[T], P mod f is nonzero. If f does not divide G, some first row is nonzero on that vector: its signed valuation is exactly v_f(U)−v_f(D), the smallest possible. This applies equally to factors of both clearing ideals and to irreducibles dividing neither. Thus **only** the E factors of G need additional protection, including any genuine pole the first bank missed.

For each f dividing G, the nonzero vector P mod f lies in the common kernel K of the first k rows, after scalar extension to Q[T]/(f). Choose d−k original coordinates for which π:K→Q^(d−k) is an isomorphism, by selecting a nonzero maximal coordinate minor of a basis of K. It remains invertible over every residue extension of Q. Apply the [elementary joint-height law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9f9f5bc038f6dc621e25e8b0fc00540c94d5c8a/sources/project04-elementary-flag-joint-trace-height-all-ranks.md) to the E projected marks in dimension d−k, with r−k rows. Extend them by zero on the other coordinates. This adds no coefficient-height cost. The coordinate row subspace used for those extensions intersects K^⊥ only in zero, so the inserted rows remain independent of the first bank. Every irreducible now attains its true signed minimum in some trace. Taking the lcm of reduced denominators and the gcd of reduced numerators recovers D and U. An identically zero trace has valuation +∞ and may be omitted.

For the universal bound, take as the first read a nonzero coordinate whose factor count is least. A short non-coordinate read can be better if it cancels high-degree terms. For instance, for P=(T^B,T^B+T,T^B+1) with B≥2, the height-one row (−1,1,0) leaves only the factor T, and the third coordinate sees the missing value there. Two height-one rows suffice for both clearing ideals independently of B and independently of the denominator.

## Whole-report faults

If N reports are permitted, with t wrong whole reports and h erasures, put r=N−2t−h≥2. Construct the r-row bank above and combine its rows through an integral Vandermonde evaluation bank with N distinct integer arguments. The height changes only by a factor depending on N and r. At every irreducible f, the lowest-valuation residue in the r readings is a nonzero vector, so its Vandermonde encoding is a nonzero polynomial of degree at most r−1. At least 2t+h+1 positions attain the signed minimum. After erasures and corruptions, the (t+1)-st smallest signed valuation gives that true value: at most t reports can move below it, and at least t+1 truthful reports still equal it.

This is a one-variable, fixed-frame result. The [temporary-prime approach](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ed45162b107cc9c677a8f9c93b5c7fe85ec89df/sources/project04-all-rank-trace-height-via-temporary-finite-field.md) gives a separate route with coefficient-height dependence. None of these bounds controls the height of the ambient frame or establishes arithmetic descent.
