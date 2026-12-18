# The two-clock height defect has an exact regularity-constrained price

In the [two-clock approximation model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87869f4ef4fb3b437870f658c4e554c16f90b51e/notes/two-frobenius-clocks-approximate-height-nonclosed.md), keep the first return charges exact. Let $a,b$ be the two clock lengths, with irrational ratio, let $S_q$ be the union of horizontal seams, and let $T=F_b|_{S_q}$. Use the restricted torus metric $d$ on $S_q$, for which $T$ is an isometry. Let $u_i$ be the first periodic primitive and $v_j$ the second, with their respective mean charges removed. Write $G$ for the finite intersection grid and $g(ia,jb)=u_i-v_j$ for its prescribed discrepancy. Keep the same drift as the exact first clock and put $\mu=d_p b-\bar k$ for the residual mean charge.

Bound the regularity of the **centered transverse primitive** $\psi=(B-v)|_{S_q}$ by $L$: `|ψ(z)-ψ(w)| ≤ L d(z,w)`. This is a bound on a named seam function, not an extra assertion about derivatives of the entire cocycle.

The smallest possible worst second-return error is **attained** and is exactly
```
max( |μ|, sup over z,w in G, k in Z\{0}
     [g(w)-g(z) + k μ - L d(T^k z,w)] / |k| ).
```
This holds when the prescribed grid values themselves are $L$-Lipschitz; otherwise the regularity requirement is infeasible. The same result holds for a continuous increasing subadditive modulus of continuity $\omega$, with $L d$ replaced throughout by $\omega(d)$. Thus a regularity constraint turns the former nonclosed infimum into an explicit positive obstruction above mean mismatch whenever the charges are not both constant.

## Proof: reduce the continuum to directed paths between grid marks

Fix a tentative error $E\ge|\mu|$. The second-seam bound reads
```
-E-μ ≤ ψ(Tz)-ψ(z) ≤ E-μ.
```
A forward $T$-jump has directed cost $E-\mu$, a backward jump has cost $E+\mu$, and a spatial move from $z$ to $w$ costs $L d(z,w)$. Since $T$ is an isometry, slide all translation jumps to the beginning of any directed path; triangle inequality collapses its spatial segments. Canceling opposite jumps cannot increase cost. Consequently the directed path distance is exactly
```
D_E(z,w) = inf_k [ |k|E - k μ + L d(T^k z,w) ].
```
This might be a pseudodistance and need not be symmetric. Any permissible $\psi$ satisfies $\psi(w)-\psi(z)\le D_E(z,w)$ by summing edge inequalities. In particular the grid must obey these inequalities.

Conversely, if the grid obeys them, set
```
ψ(w) = min_{z in G} [ g(z) + D_E(z,w) ].
```
The directed triangle inequality gives the required difference inequalities, and the zero-length path gives equality with $g$ at every grid mark. Taking $k=0$ gives the spatial Lipschitz bound in both directions. Thus the extension is continuous. The reconstructed boundary value $B=v_j+\psi$ on horizontal seams agrees with $u_i$ on the vertical seams at the grid; extend continuously across the intervening rectangles as in the earlier construction. Then the drift plus coboundary gives the desired cocycle. No optimal trajectory needs to realize the infimum in $D_E$.

Solving the grid inequalities for $E$ gives the formula. Necessity of $E\ge|\mu|$ is also the invariant integral of the return error. If equality with the mean bound were attained, the error would be constant by continuity and full support of that integral. The [exact height rigidity theorem](https://github.com/eliottcassidy2000/math/blob/26bcbcdc79b29f6e39d384fedad210b69c0292e4/research/absolute-shtuka-two-clock-scalar-height-rigidity.md) would then force both charge lists constant. When there is a strict excess above the mean, only finitely many $k$ can compete: the displayed quotient is at most $|\mu|+\mathrm{osc}(g)/|k|$.

## Two exact prices for the actual 2 and 3 clocks

Take $a=\log 2$, $b=\log 3$, two first-clock marks with charges $(1,-1)$, and one second-clock mark with charge 0. The grid on $S_q$ is $0,a$ on the length-$2a$ circle, with values 0,1. Put $\ell=\log_2 3$. Under the specific seam regularity bound:

* For $L=1/a$, the optimal error is **$2-\ell$**. The shifts $k=1$ and $k=2$ both attain it, and $|k|\ge3$ contribute at most $1/3$.
* For $L=2/a$, the optimal error is **$7/2-2\ell$**. The shift $k=2$ attains it; $k=1,3$ are weaker, and $|k|\ge4$ contribute at most $1/4$.

The bounds follow from $3^3<2^5$ and $3^8<2^{13}$, so the comparison needs no floating-point search. The same-grid-point terms cannot improve the bound when $\mu=0$.

This is a directed version of the difference-inequality certificate used for the [compressed Collatz square-mark graph](https://github.com/eliottcassidy2000/math/blob/b764be1e1a770b1b2b3565d1a3416df2ccfed8e3/research/collatz-square-mark-three-bit-exact-selective-quotient.md): the observed defect is controlled by specific marked path distances, not an unconstrained scalar mean. It supplies a quantitative local recovery result, not the arithmetic regularity bound or global absolute-shtuka descent.
