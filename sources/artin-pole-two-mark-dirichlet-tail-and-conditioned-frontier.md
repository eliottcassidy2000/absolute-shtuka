# The Artin pole with both endpoint marks: a sharp frontier and Dirichlet tail

This extends [Hadamard’s antiperiodic and Robin bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3effaffbf5c4bc93757640a0e1c7e65f000c56e/sources/artin-pole-antiperiodic-green-kernel-and-sharp-window-loss.md). In the original [P.M50667:149–165](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M50667.lean#L149-L165) assembly keep both observable pole marks, rather than their product alone. Let g=|G|, a=1/2−δ>0, H=Σ F_σ supported on [0,T], and q=e^(−aT). Define
```
A=∫ H(u) cosh(a(u−T/2)) du,     B=∫ H(u) sinh(a(u−T/2)) du.
R=(A²−B²)/g.
```
Write P for the residue plus moved pole term, so P=R−E_−/(2g) for E_−=∫∫H(u)H(v)e^(−a|u−v|) du dv.

**Exact decomposition**, for real H in L²:
```
P = A²/[g(1+q)] − B²/[g(1−q)]
    − (a/g) Σ_(n≥1) |⟨H,e_n⟩|² / (a²+(nπ/T)²),
e_n(u)=sqrt(2/T) sin(nπu/T).
```
In particular the deficit from the best bound in terms of R alone is not arbitrary: the endpoint imbalance subtracts exactly 2q B²/[g(1−q²)] before the nonnegative sine tail is even priced.

## Derivation and the conditional optimum

For K(u,v)=exp(−a|u−v|), let k(u)=(K(u,0),K(u,T)) and C=[[1,q],[q,1]]. The kernel K−k C⁻¹ kᵀ vanishes at both endpoints in each variable. In the interior it solves (−∂²+a²)G=2a δ with Dirichlet boundary conditions, since the finite-rank term is homogeneous there. By uniqueness of that boundary problem it is
```
G(u,v)=2 sinh(a min(u,v)) sinh(a(T−max(u,v))) / sinh(aT).
```
The two boundary moments are M=(sqrt(q)(A−B),sqrt(q)(A+B)). Their energy MᵀC⁻¹M is 2q A²/(1+q)+2q B²/(1−q). Diagonalizing G in the orthonormal sine basis gives the displayed formula, with convergence from Parseval.

At fixed nonzero admissible marks for a nonnegative packet, namely A>0 and |B|<tanh(aT/2) A, the sharp infimum and supremum are
```
inf P = R/2,
sup P = P₀ := A²/[g(1+q)] − B²/[g(1−q)].
```
The lower inequality follows by pointwise e^(a|u−v|)≥cosh(a(u−v)), or by R−P≤R/2. It is approached by one narrow symmetric positive packet centred at the unique location u_0 with tanh(a(u_0−T/2))=B/A, and it can be scaled to meet both marks exactly. For the upper value use a combination of two narrow endpoint packets. The limiting endpoint weights are the entries of C⁻¹M; they are both positive precisely in the strict admissible range. For small widths solve the actual two-by-two moment system; continuity preserves positivity and the exact marks. The Dirichlet energy tends to zero because the bridge kernel vanishes on the marked boundary. Convexly mixing the positive approximants keeps both marks and, by continuity, realizes every value strictly between the extremal endpoints. Equality cases at the boundary of the admissible ratio are point masses only. For signed H the same upper frontier is sharp by signed endpoint packets, while no finite lower bound exists at fixed A,B (add an arbitrarily large packet in the common zero-mark subspace).

## How much does a finite sine bank leave unread?

With u_n=⟨H,e_n⟩, let V_m=P₀−(a/g)Σ_(n≤m)|u_n|²/(a²+(nπ/T)²). With no additional constraints,
```
0 ≤ V_m−P ≤ [a/(g(a²+((m+1)π/T)²))](||H||²−Σ_(n≤m)|u_n|²).
```
The coefficient for the entire L² model is sharp on a single sine at index m+1. This says nothing about sharpness after imposing prescribed marks or nonnegative packets, which are separate constraints. It is an exact finite-rank subtraction, not an approximation to the log-derivative term.

For comparison, the positive growing-kernel operator itself has sharp upper norm 2a/(μ²−a²), where μ tanh(μT/2)=a and μ>a. The positive eigenfunction is h(u)=cosh(μ(u−T/2)). The kernel e^(a|u−v|) obeys the outgoing Robin conditions h′(0)=−a h(0), h′(T)=a h(T) at its endpoints; applying (−∂²+a²) gives −2a times the input. The difference between K_+h and the stated multiple of h solves the homogeneous equation with outgoing conditions, whose only solution is zero: at frequency a the even condition would require tanh(aT/2)=1 and the odd condition coth(aT/2)=1. Weighted Schur's inequality with the positive h gives sharpness. This upper norm for the combined pole is different from Hadamard’s compact-decay norm for the *loss alone*.

## Archive transfers

[The wild Gram hidden-diagonal law](https://github.com/eliottcassidy2000/math/commit/5c5dd57ee0ed3839c9c83787d6f70175eb86c21a) motivates retaining the second mark before projecting. [The voltage Green kernel](https://github.com/eliottcassidy2000/math/commit/aa40c35e560127aa76001d896405ad9c1cc0d3b0) suggested pinning the boundary before examining the modes. [The prime-23 true-orbit observer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c44c0f54cf0565350db1cbbdbe6fd1cf68080fc/sources/project11-prime23-optimal-orbit-pell-read-budgets.md) separates a full named report from the cost of the residual state. All three motivate exact conditioning; none is a proof of Artin holomorphy. The separate sigma-weighted logarithmic derivative remains untouched, and no Lean replay is claimed.
