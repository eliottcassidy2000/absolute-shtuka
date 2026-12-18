# An exact finite recurrence for prime-power conductor degree

The [Artin–Hasse coordinate calculation](https://github.com/eliottcassidy2000/math/blob/11c85865d9feeba7219204021e731af0fe6e4997/research/integer-valued-triangle-sharp-second-conductor-degree.md) proves the first degree for order p² by a distinguished cancellation. It also reduces arbitrary conductor feasibility to an exact recurrence in just one block of the polynomial degree, independent of the other p−2 residue classes of the Newton exponent.

For a degree cap d put n=floor((d−1)/(p−1)) and a=floor(log_p d). Write b_j=(p^j−1)/(p−1) (so b_0=0). Work modulo p^a, ignoring j with b_j>n. The order of the distinguished conductor class at this degree cap is the largest achievable conductor order, and is found as follows. For any test exponent e<=a ask whether residues u_0,...,u_n exist satisfying
```
Σ_(j≥1, b_j≤i) p^(a−j) u_(i−b_j) = 0 mod p^a   (0<=i<n),
v_p(Σ_(j≥1, b_j≤n) p^(a−j) u_(n−b_j)) <= a−e.
```
The valuation is capped at a. The first test exponent where this fails determines the maximum, and the minimum degree for order p^e must be of the form 1+(p−1)n. Increasing d between successive such degrees cannot change the answer.

## Reason for the recurrence

In the integral p-typical chart use F(X)=Σ_j X^b_j/p^j with X=t^(p−1). The marked functional value only uses the monomials in residue class zero in t. Restrict the functional to that class and make every other class zero: the nonconstant row conditions in the class are unchanged, and those in every other class now pass. Conversely such a restricted functional extends by zero. Thus no other exponent classes can save degree. Positive shifts of F turn into the first n checks on the reversed functional coefficients u_i; the marked value is the final check at i=n. The j=0 term vanishes after multiplying by p^a and reducing, and the arithmetic recurrence is exact.

Requiring the nonconstant derivative to be integral loses no generality when maximizing the carry order. For any phase with a negative minimum nonconstant valuation β, multiply the phase by p^(−β). Its nonconstant rows are then integral and its constant pole has exactly the old surviving exponent if the exponent was positive. Conversely choosing integral nonconstant rows makes the constant pole give the entire order. The reduction works over Z_p; at fixed degree the resulting coefficients may be replaced by ordinary integers modulo p^a, preserving all fractional reports. As in the global conductor construction, a prime-to-p scalar kills unwanted primes.

Two consequences: the exact degree search is reduced by a factor p−1 in the number of coordinates, and the decision for each e is an ordinary linear congruence test (force the final value to p^(a−e) by an integral rescaling of any witness with valuation no larger). This supplies an exact algorithm, not a closed higher-e degree formula. The same line restriction as in the sharp second-degree proof makes the test applicable to multivariate degree caps as well.
