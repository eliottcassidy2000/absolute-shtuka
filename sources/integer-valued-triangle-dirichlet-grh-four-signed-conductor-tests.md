# Sparse conductor sign tests for an individual Dirichlet L-function

The [conductor RH formulation](https://github.com/eliottcassidy2000/math/blob/9a0d16bb7c720207c112af688d6e7c4b4e5bafeb/research/integer-valued-triangle-integrated-conductor-rh-criterion.md) has a Dirichlet-character counterpart with the same conductor-degree knots. It needs a bias calibrated to the character unless one has a separate positivity theorem. The following is a reformulation, not a proof of GRH.

Fix a primitive nonprincipal Dirichlet character χ. At each degree d_e(p)=p^(e−1)[1+e(p−1)], record the signed jump χ(p)^e log p, leaving χ(p)=0 at conductor primes. Denote the cumulative jump function by Γ_χ and its integral by B_χ. Fix an increasing grid a_n with gaps O(a_n^α (log a_n)^A) for some fixed α<1. GRH for L(s,χ) is equivalent to the existence of a finite constant K for which eventually
```
K a_n^(3/2) ± Re B_χ(a_n) >= 0,
K a_n^(3/2) ± Im B_χ(a_n) >= 0.
```
For a real character the imaginary tests can be omitted. One can take degrees p^m for any fixed positive integer m, by the same prime-gap theorem used in the [sparse zeta criterion](https://github.com/eliottcassidy2000/math/blob/a0042bb05d4cb4af9138869d42fd69cf5374fa46/research/integer-valued-triangle-arbitrary-power-sampled-rh-criterion.md). A grid-independent but character-dependent finite K suffices on GRH.

## Protected half-plane and sampled bootstrap

Replacing the conductor jump times by p^e changes the Dirichlet series by a holomorphic function in Re(s)>1/2. The e=1 terms coincide; at e>=2 the absolute difference is bounded on compacta by a constant times (log p)p^(-e Re(s)), summably in that half-plane. Thus the jump series retains the genuine poles of −L′/L there, including multiplicity and with no possible cancellation by delayed layers. It has no pole at s=1 from the main term (χ is nonprincipal). Integrating the jumps inserts the denominator s(s+1), as in the untwisted criterion.

In the original variable, Γ_χ(x)=ψ_χ(x)+O(√x) uniformly (the difference is bounded by the untwisted delayed-layer mass). Under GRH the first integrated explicit formula for ψ_χ has an absolutely convergent zero sum of size O_χ(x^(3/2)), with the trivial-zero and endpoint terms O_χ(x log²(2x)). Hence the four inequalities hold on every sufficiently large real x with a suitable common K.

Conversely assume the sampled inequalities. If there are no zeros of L(s,χ) to the right of β≥1/2, the fixed-character truncated explicit formula gives Γ_χ(x)=O_χ(x^β log²(2x)); start at β=1 by the elementary untwisted bound. Using the nearest preceding sample yields
```
|B_χ(x)| = O_χ(x^(3/2) + x^(β+α) log^(A+2)(2x)).
```
The absolute bound now makes the Mellin transform of B_χ holomorphic in Re(s)>max(1/2,β+α−1). Since the jump transform retains all of the L-function poles there, this improves the zero-free exponent. Finitely many iterations reach 1/2. Reflection and conjugation of the completed functional equation for this character exclude zeros to the left as well: a zero ρ of L(s,χ) gives a zero 1−conjugate(ρ) of the same L(s,χ). The argument uses all real and imaginary signs to obtain an absolute bound; it does not claim a one-sided single-inequality criterion for general nonreal χ.

This links the exact prime-power degree clock to individual Dirichlet GRH and clarifies the additional signed register needed beyond the principal conductor. It offers no arithmetic proof of the eventual inequalities.
