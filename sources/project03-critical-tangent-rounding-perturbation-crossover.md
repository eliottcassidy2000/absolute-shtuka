# Critical tangent crossover: the perturbation translates the rounding profile

Let q be favorable convergent denominators, e=||q alpha||, c=qe ->0, T=q/sqrt(c), and u=sqrt(tau/c). Suppose

    n h(n) = tau + kappa n^(-theta) + o(n^(-theta)),   0<theta<1,
    M_q = T^(-theta)/sqrt(c) = O(1).

Ask for m+1 terms on the decreasing side, with D_q=2u-m bounded. Define the shifted rounding allowance

    H_q = D_q + kappa tau^(-(1+theta)/2) M_q.

The successful offsets have Lebesgue mass

    c [ F(H_q) + o(1) ],      F(H) = integral from 0 to 1 of (H-x)_+ dx.

In particular the nominal rounded length floor(2u) has D_q=1+{2u}. A negative perturbation can still leave a positive fraction of the critical mass, until its shift cancels this actual rounding allowance. If H_q<=-epsilon, eventually there are no successful offsets at those q. This interpolates the [unperturbed rounding law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d8b29f0680be98f56ece43456d9c1ba25c3a1f0c/sources/project03-tangent-critical-offset-mass-rounding-law.md) and the [dominant perturbation regime](https://github.com/eliottcassidy2000/absolute-shtuka/blob/53ffbcd6f311ff443853fd1a943837a99ebe5b6e/sources/hardy-project03-critical-tangent-slow-perturbations.md).

### Uniform local calculation

As in the unperturbed case, write n=r+bq, 0<=r<q. In units e measured from the corresponding r-based terminal phase, success is
```
b < Y < min_j [w_j + h(qw_j)/e] - m - r/q,
w_j = n/q + j,  0<=j<=m.
```
The endpoint condition m e < h(n) and n h(n)->tau give n/q <= (1/2+o(1))u for every feasible start (bounded n is negligible). Thus a possible run's comparison grid always contains a point at distance <=1 from u. At that comparison point, and uniformly on compact subsets of the rescaled coordinate X=w sqrt(c)>0, 
```
w+h(qw)/e = (X+tau/X)/sqrt(c) + kappa M_q X^(-1-theta) + o(1).
```
At the comparison nearest to u the leading difference from 2u is O(1/u), giving a uniform upper threshold H_q-r/q+o(1). For a matching lower threshold choose b=0 and r in the fixed sufficiently late tail. For w<u/8 the estimate h(qw)>=tau/(2qw) gives h(qw)/e>4u, so such times do not bind. On the remaining compact X interval the leading term is uniquely minimized at sqrt(tau). The perturbation is uniformly bounded there, and any minimizing subsequence must have X->sqrt(tau), since outside every neighborhood the leading gap grows like 1/sqrt(c). Hence the lower threshold is H_q-r/q-o(1), uniformly in r. The finitely many r outside the tail contribute o(c). The q residue arcs are disjoint because their bases are within e=o(1/q) of a shifted regular q-grid. Summing the sandwich and taking Riemann sums proves the result, including along oscillating D_q and M_q.

### Limsup on a nondegenerate crossover subsequence

If M_q is bounded above and away from zero, then log(1/c)/log q -> 2theta/(1-theta). On any infinite subsequence with H_q>=epsilon>0, take r/q<=min(epsilon/4,1/2). A positive fraction of the residue arcs then contains an interval of length comparable to e. Their centers are equidistributed in every fixed interval, by the initial-block irrational rotation estimate and the O(e) displacement. The [critical dimension argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b03404233fe9691d38064488b422c386057d3053/sources/project03-tangent-critical-rounded-limsup-law.md) now gives Hausdorff dimension (1-theta)/(1+theta). The measure is zero because sum c converges on this subsequence, and the limsup is residual because the successful arcs are open and the tail unions are dense. This does not assign a dimension at a cancellation sequence H_q->0, where the next width term and mesh error may matter. It does not resolve the specific Lean angle.
