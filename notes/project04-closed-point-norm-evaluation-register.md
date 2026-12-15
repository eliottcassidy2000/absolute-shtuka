# A closed-point construction for overlapping Project 04 norm banks

The [generic shared norm bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/abf993a2ebf3ceb9f08ddf8c2c7e0fc4f185ee43/notes/project04-shared-norm-rank-cover-for-comparison-fields.md) gives an existence result over sufficiently large F_q. A deterministic comparison register works over **any** F_q with enough distinct closed points of the specified degrees. Only that supply, not the number of simultaneous determinant conditions, enters this construction.

For prescribed norm degrees a_1,…,a_m, choose distinct monic irreducibles f_j in F_q[T] of degree a_j. Represent the r inputs by the coefficients of P(T) of degree less than r. The j-th test is
```
N_j(P) = Norm_{F_q[T]/(f_j) / F_q}(P mod f_j).
```
It is a homogeneous polynomial of degree a_j in those r inputs, including when the evaluation map is not onto. Over the comparison field F_(q^b), f_j splits into gcd(a_j,b) distinct factors, each of degree a_j/gcd(a_j,b). The j-th test vanishes exactly when at least one of these factors divides P. Since the original f_j were different, these chosen factors are pairwise coprime even over the comparison field. Their product has degree
```
S(b) = sum_j a_j/gcd(a_j,b).
```
Therefore the equations detect the origin exactly when r≤S(b). If r>S(b), choose one factor of each f_j and take their product as a nonzero P of degree less than r. The same register simultaneously works for *every* extension degree satisfying the inequality, not just a preselected finite list. This is also the sharp rank cap for arbitrary linear input maps: choosing one comparison factor in each test imposes at most S(b) linear conditions, whose common kernel is nonzero when r>S(b).

## Exact supply criterion and a characteristic-two example

If n_a tests have degree a, this construction needs n_a≤I_q(a), where
```
I_q(a) = (1/a) sum_(d|a) mu(d) q^(a/d)
```
counts monic irreducibles. This follows by factoring T^(q^a)−T into the monic irreducibles whose degrees divide a, then inverting the degree identity. The requirement is specific to this evaluation architecture; it is not a lower bound on other overlapping linear maps. Reusing the exact same closed point gives the same test and supplies no new condition.

Over F_2, take the two cubics T³+T+1 and T³+T²+1, and the three quartics T⁴+T+1, T⁴+T³+1 and T⁴+T³+T²+T+1. These are all irreducible by testing the degree-one factors and the only irreducible quadratic. This yields an exact rank-nine kernel detector using five norms over all three comparison fields F_4, F_8, F_16: the available ranks are 12, 14, and 9. Over F_(2^12) the available rank drops to five and the same bank fails, witnessed by a degree-five polynomial chosen one split linear factor per closed point.

This uses coefficient polynomials as the common frame and distinct closed points as marked, coprime ports. It realizes simultaneous rank constraints without requiring the base field to contain a chosen long list of noncolliding scalar labels. It remains a finite-field comparison model, not a replacement for the source's universal linear descent register over arbitrary rings.
