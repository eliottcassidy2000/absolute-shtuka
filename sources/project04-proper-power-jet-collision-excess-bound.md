# Pencils with two proper indices: each jet pays only its excess thickness

The [mixed pencil jet rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02ebc33a53be3a26f03dd22acff1991a11bf8911/sources/project04-mixed-pencil-jets-exact-fault-budget.md) is sharp without a promise on the index. If both competing indices are known to be proper powers, there is a different sufficient fault test. The relevant statistic is **sum of (thickness−1)**, with a smaller cap determined by the two indices.

Let P(t,z)^e and Q(t,z)^f be scalar characteristic polynomials of moving degree d in the characteristic-zero model, with distinct indices e,f>1 and monic irreducible reduced polynomials P,Q. If they agree at k distinct finite fibers with positive respective thicknesses h_i and at least one h_i≥2, then
```
         Σ_i (h_i−1) ≤ d/e+d/f−1.
```
If d/e=d/f is excluded but either reduced polynomial has t-degree smaller than its total degree, one can replace the two displayed quotients by their actual t-degrees. When t-degree is zero for both candidates, they cannot agree at any fiber.

## Proof: take the derivative along the pencil base

Put K=k_constants(z) and take the polynomials in t over K. P and Q are coprime there: any common nonconstant-in-t factor clears to one in the bivariate polynomial ring, and by monicity and irreducibility in z over k_constants(t) the only possible common factor of positive z-degree would force P=Q. A nonconstant factor solely in t cannot divide a polynomial monic in z. Distinct reduced degrees d/e and d/f exclude P=Q.

At a prescribed finite t=a the monic polynomials P(a,z),Q(a,z) are nonzero in K. Thus equality to thickness h is the claim that P^e/Q^f−1 vanishes to order at least h there. In characteristic zero its logarithmic derivative has vanishing order at least h−1. The numerator of that derivative is
```
                 W=e P_t Q−f Q_t P.
```
It has degree at most deg_t P+deg_t Q−1. If W is zero identically, the rational ratio is constant in t. Agreement at even one fiber would then force identity of the two powers, which is incompatible with their distinct irreducible exponents. Otherwise summing the multiplicities at the named points proves the claim. This is the local derivative count behind the [polynomial abc method](https://academic.oup.com/qjmath/article-abstract/32/3/349/1593017); it uses no arithmetic abc assertion.

## Consequence for wrong whole reports

Promise an index in a prescribed set I of proper divisors of d, all greater than one (one can also include d). Let e₁<e₂ be the two smallest allowed indices, and assume there are at least two. After e_0 erasures and t_0 whole-report substitutions, put k=N−e_0−2t_0>0. It suffices for the k smallest thicknesses to satisfy
```
                  Σ(h_i−1) ≥ d/e₁+d/e₂.
```
Then any two distinct-index candidates must disagree in more than e_0+2t_0 coordinates. This is a sufficient bound, not an optimal schedule classification. For example if d=60 and the index is promised to be at least 5, then the smallest two possibilities are 5 and 6. To correct one wrong report among four distinct points, four length-12 jets suffice: two surviving jets have excess thickness 22, matching 60/5+60/6. The unrestricted four-probe volume bound needs at least 120 (four length-30 jets) by the mixed-jet rule. The gain is in base thickness, not necessarily scalar bit complexity.

The proof concerns separable scalar jet comparison in characteristic zero, not a global comparison over Spec Z.
