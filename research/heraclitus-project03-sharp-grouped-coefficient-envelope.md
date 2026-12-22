# Project 03: sharp grouped coefficient majorant

Source: [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html), [original M10217](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L107), [downstream M28172](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L17-L65), and [parallel reading-edition snapshot](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e). The independent Sutherland verification snapshot is [d4095ec](https://github.com/AndrewVSutherland/alpoge-anon-claude/tree/d4095ece07abc1a29b3b774a14932f72dc158b13). The parallel branch is unchanged from the last pass; the original declarations, not the third-party rewrite, are evidence for the dependency below.

Let `I_beta={i: alpha_i^L=beta}`, and `P_i(X)=sum_j a_ij X^j` with degree (d_i<N). The grouping proof `w481071 : w525530` constructs `G_beta(X)=sum_(i in I_beta) alpha_i^r P_i(LX+r)`. The helper `w207864` uses the evaluation at 1 to bound each coefficient of `(LX+r)^j` by `(L+r)^j`; the main proof then uses the uniform factor `(2L)^N`. A root- and slot-sensitive alternative is exact as an envelope.

For any embedding `sigma : K -> C`, with `|sigma(a_ij)|<=R_ij`, one has
```
|sigma([X^t]G_beta)| <= |sigma(beta)|^(r/L) * L^t
    * sum_(i in I_beta) sum_(j=t)^d_i R_ij binom(j,t) r^(j-t).
```
Use (0^0=1) when (r=0,j=t). The proof expands the binomial before summing. The exponent (r/L) is exact because all roots in a group have the same absolute value in the chosen embedding. This retains small conjugates of beta instead of rounding them up to 1. The relevant coefficients remain algebraic integers when the source integrality hypotheses hold; this is not an integrality relaxation.

The envelope can be attained simultaneously in every slot and every embedding in a concrete arithmetic family: choose a cyclotomic field containing the required distinct L-th roots of unity `zeta_i`, set `alpha_i=A*zeta_i` with (A>0) integral, and choose `a_ij=R_ij*zeta_i^(-r)` for nonnegative integral `R_ij`. Then all summands become nonnegative rational integers and `beta=A^L`. This asserts sharpness for the local algebraic input, not that every external degree/height promise permits that same extremizer. At (r=0) each slot has the exact factor $L^t\sum_i R_{it}$; at (r=1) and common degree cap (N-1) and radius (R) per group member, the inner sum is `R*binom(N,t+1)`.

## Call ledger and nontransfer
- `M10217.w481071`: forms groups by equality of powered roots, removes identically zero group polynomials, proves coefficient bounds and an exact evaluation identity for the progression.
- `M28172.w366719 : w852687`: takes that interface as `w027095`; after rewriting via its evaluation equality, the zero-active-group branch is immediate. The nonempty branch separates all coefficient polynomials vanishing at the point from at least one nonvanishing. It uses `hInt` in the first case and `hA` in the second.
- Thus the sharper majorant applies algebraically to both branches' input polynomials. The second branch currently calls a uniform height interface `hH`, so feeding it a separate radius for each coefficient requires a changed interface or additional inequality. No end-to-end bound or Lean build is claimed.
- This is the same distinction as in the [prior Roth grid audit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/57d1fcd912026a4d3edb8b478cf44ba2574ee806): a sharp local coefficient table can be proved before the released global comparison is reworked. The group-aware local norm is not an absolute-shtuka descent datum.
