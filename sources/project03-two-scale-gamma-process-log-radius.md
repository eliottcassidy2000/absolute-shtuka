# Project 03: the two spatial scales have the same Gamma process, not just Gamma marginals

This extends the [marked Poisson–Dirichlet law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/577c9aa18aa62378486e6af98f4e1703e93ace36/sources/heraclitus-project03-large-total-spatially-marked-pd-law.md) and the [tilted-interior law](https://github.com/eliottcassidy2000/math/blob/db681d7e42abe67d814088a2965a6be127b00a96/research/gauss-project03-large-total-spine-two-scales-marked-pd-and-gamma.md). Set c=2π²; in the marked PD probability measure μ the location of mass P_i is E_i/(c P_i), E_i iid Exp(1).

**Theorem (ordered model limits).** As a→∞ the finite-dimensional law of X_a(t)=ct a μ((at,∞)), t>0, converges to
```
X(t) = ∑_{z>t} (t/z)e,   (z,e) ∼ Poisson intensity 2 dz/z · exp(−e) de.
```
The same process is the finite-dimensional limit of c ε t V_(εt) as ε↓0 in the tilted interior, where V_b is the load strictly beyond b. In the sequential joint limit these two copies are independent, not equal, and the assertion does not exchange ε↓0 with conditioning on a large total. Both are results about the Project 03 read-bank model, not a reconstruction of its global arithmetic datum.

Consequently at each t we get Gamma(shape 2, rate 1). For 0<t<u and r=t/u,
```
X(t) = r X(u) + Z_(t,u),
Z_(t,u) independent of {X(v): v≥u},
E exp(−s Z_(t,u)) = [(1+rs)/(1+s)]²,
Cov(X(t),X(u))=2r.
```
The lost interval is exactly two independent contributions, each zero with probability r and Exp(1) otherwise. Disjoint log-radius intervals supply independent innovations. In reverse logarithmic radius the process is a stationary exponential shot-noise process.

## PD proof: retain the off-diagonal comparisons

For PD(0,2) the ordered distinct k-tuple intensity of the weights is
```
2^k (1−∑p_i)_+ ∏ dp_i/p_i.
```
To derive it, start with the jumps of the gamma Poisson process of intensity 2 exp(−y)dy/y; normalize by their total. The distinct-point Poisson integration rule leaves a remainder with Gamma(2,1) density r exp(−r). With total T put y_i=T p_i and r=T(1−∑p_i). The Jacobian is T^k and the remaining T-integral is ∫T exp(−T)dT=1.

Put x_i=ca p_i, and attach e_i=E_i. Then X_a(t)=∑ t x_i 1[e_i>t x_i]. For finitely many positive t_j and Laplace variables s_j≥0, expand the product of the pointwise Laplace factors into its factorial-moment series. The absolute integral at order k is bounded by M^k/k!, with M=∫ 2 dx/x · exp(−e)de times the absolute pointwise factor minus one, interpreted as a single integral. It is finite: near zero the difference is O(x); at infinity it is bounded by the event e>(min t_j)x. Dominated convergence removes (1−∑x_i/(ca))_+ in every order and identifies the limiting joint Laplace transform as Poisson with intensity 2 dx/x · exp(−e)de. The transformation z=e/x gives the displayed marked process. Its tail above u is independent of the points in (t,u]; integrating 2 dz/z·[1−1/(1+st/z)] on (t,u] gives the innovation transform. Sending u to infinity in that computation gives the marginal transform (1+s)^−2.

## Tilted interior proof: one formula for each actual annulus

For the independently tilted Poisson interior, put ν(dr,dy) for the original spine intensity and tilt it by exp(π²y). Disjoint radial annuli are independent before and after this tilt. For 0<t<u the annulus (εt,εu] contributes to cεt V_(εt). Its tilt-normalized Laplace transform is the ratio of the transforms for the two corresponding tails, both evaluated at parameter cεt s. By the pinned tilted-interior transform, those limits are (1+s)^−2 and (1+st/u)^−2. Dividing yields precisely the same interval law. The outermost remaining tail converges to Gamma(2,1); adjoining the independent annuli proves simultaneous convergence. At every fixed positive ε the source joint conditional theorem gives independence from the PD measure. Passing to the two secondary limits preserves this independence; it does not prove a uniform crossover.

## The moment threshold is exactly one

For 0≤q<1, the limiting PD spatial profile satisfies
```
E[∫ r^q μ(dr)] = 2 Γ(1+q) / [c^q (1−q)(2−q)].
```
The q=1 moment diverges almost surely by independence of the E_i, since P_i(E_i/(cP_i))=E_i/c. Hence all q≥1 diverge almost surely (the bounded-radius part is finite). The mean computation uses the k=1 measure above. Thus finite-radius transport, a full scale-to-scale stochastic law, and an infinite center of mass really coexist. For an arithmetic analogy this distinguishes knowing a single local marginal from knowing the actual comparisons across filtrations; it supplies no new Frobenius gluing axiom.

## First correction: the copies can be told apart

The concurrent [PD residual expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2741916e42a4625a234a9153c39cc00e78943ba9/sources/project03-marked-spine-far-residual-gamma-process.md) gives a useful comparison. Match A=ca=1/ε, take t=1, and set the original marked depth to 1 for the interior. Then
```
                               mean               variance
A · μ((A/c,∞))                 2−2ε+o(ε)          2−4ε+o(ε)
c ε V_ε                        2−2ε+O(ε²)         2−6ε+O(ε²).
```
On the PD side the one-point and two-distinct-point factorial integrals are, respectively, the traces of 2(1−x/A)_+ and 4(1−(x+y)/A)_+ against independent exponential weights; the diagonal term of the second moment additionally carries x. Thus E[X²]=6−12/A+o(1/A); subtract the squared mean. On the tilt side the exact Laplace transform at depth 1 is
```
[sin(πε/2) / cos((1−ε)(π/2)√(1−2εs))]².
```
Its log has order-ε term (2s−s²)/(1+s)=2s−3s²+O(s³), by expansion uniform near s=0. Thus even the first moments agree to first order, but the second moments distinguish the two readouts. The common limiting recursion is real; identifying the finite-scale models would erase gluing data.
