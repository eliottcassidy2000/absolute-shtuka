# The finite tensor ghost filtration simplifies on rank-one evaluation targets

Consider the independent tensor charts of the [persistent tensor precision law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a8729be9358fffe157e4c226e28cf936aed231a/sources/witt-targeted-tensor-precision-exact-filtration-law.md), but suppose each evaluation target is a free rank-one lattice over Z at p. For factor i, let u_i(t) be the valuation of its evaluated solution ideal at solve depth t; let s_i be the valuation of its true integral evaluation ideal (∞ for zero). At every finite solve depth, not just for the persistent quotient, the tensor-evaluation ideal has valuation exactly
```
U(t) = min_(0≤z≤t) [ t−z + Σ_i u_i(z) ],
```
where u_i(0) is the content of the unconstrained evaluation. The true tensor ideal has valuation S=Σ_i s_i. Thus at requested output depth k, the smallest solve precision ≥k for exact marked reductions is the first t satisfying U(t)≥min(k,S).

Choose Smith input bases and write a_i for a chosen direction's compatibility valuation (∞ for a kernel direction) and e_i for the valuation of its evaluation scalar. On the tensor direction the compatibility valuation is min a_i. It contributes at depth t exactly Σ_i e_i+(t−min a_i)_+. For any given tuple,
```
(t−min a_i)_+ = min_(0≤z≤t) [t−z+Σ_i(z−a_i)_+].
```
Every expression on the right is at least the left, by using a smallest finite a_i; equality holds at z=min(t,min a_i). This is also immediate when all a_i are infinite. Interchange the finite minima over z and over directions; the independent minima over each factor become its u_i(z). In a rank-one evaluation ideal the least valuation specifies the entire submodule, so this proves the exact reduction criterion. Directions of zero evaluation carry valuation ∞ and do not affect it.

For repeated factors the same formula is U(t)=min_z[t−z+m u(z)] for m copies. This is an exact finite transient rule, including the case where the true integral image is nonprimitive but nonzero; projecting to a saturated quotient would then forget the transient entirely. It applies to supplied common rank-one charts, not to witness matrices or Frobenius transport across primes.
