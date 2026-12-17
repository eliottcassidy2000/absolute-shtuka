# Tangent offset mass on the increasing side, and exact overlap of the two sides

Use the [decreasing-side coefficient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca0b2cf43b6acbf4795811781fd78ab7bcebe3b/sources/project03-tangent-offset-sharp-measure-constant.md). With signed primitive step d alpha−p=e>0, gcd(p,d)=1, put c=de→0 and use length L=floor(a/sqrt(c)) for fixed a>0. Let E_+ accept strictly positive principal representatives of n alpha−beta in the tangent window, and E_- accept strictly negative ones, with possibly different starts on the two sides. Work in a fixed tail with n h(n)→tau>0. Then

    |E_+|/sqrt(c) → 2 max(tau/a−a,0),
    |E_+ ∩ E_-|/sqrt(c) → max(tau/a−2a,0).

In particular a common offset can support both orientations at the same step on this scale only up to the sharp constant sqrt(tau/2), strictly smaller than either individual cutoff. No statement is made about the unknown marked offset of the Lean rotation.

## Increasing-side cell

For n=r+kd with 0<=r<d define the signed circle coordinate Y=(r alpha−beta)/(sqrt(c)/d) near the basepoint r alpha. Write a_d=(L−1)sqrt(c), t=k sqrt(c), x=(k+r/d)sqrt(c). There is no wrap within an accepted progression. Under the bound h(m)<=T/m, its positive initial phase and final upper bound force

    −t < Y < T/(x+a_d) − t − a_d,
    0<=t<=x<T/a_d−a_d.

Hence each base cell lies within the interval with endpoints ±(T/a_d−a_d), or is empty if the latter is negative. Discarding any fixed initial set of starts costs o(sqrt(c)): each contributes an arc of length at most the final window O(sqrt(c)/d).

Conversely, use h(m)>=U/m in the tail, with U<tau. Since both n+j d and the positive phase increase, the product (n+j d) times that phase increases; the final comparison is the only one needed with this lower model. Let M=U/a−a>0. For Y>=0 in any compact interior of [0,M), take k=1, giving t=o(1). For Y<0 in a compact subinterval of (−M,0), take the smallest positive k with t>−Y, giving Y+t in (0,sqrt(c)] and the final inequality uniformly since −Y<M. These choices work uniformly for all r. Thus the normalized base cell fills (−M,M) up to arbitrary vanishing boundary losses as U↑tau and T↓tau. Its d distinct basepoints are within c/d of the exact p/d grid, so the O(sqrt(c)/d) cells are disjoint for large d.

## Line up the signs before intersecting

For the negative orientation, the decreasing-side coordinate of the cited calculation is Z=−Y−a_d: it is based at the far endpoint of the *same* residue class, not another independently chosen grid. That proof gives outer containment and inner coverage of (0,M_-) after normalization, where M_-=tau/a for a<=sqrt(tau) and M_-=2sqrt(tau)−a for sqrt(tau)<=a<2sqrt(tau); above 2sqrt(tau) the set is eventually empty, and at that boundary its mass is o(sqrt(c)). Thus in the common Y coordinate the negative cell fills (−a−M_-,−a), while the positive cell fills (−M_+,M_+) with M_+=max(tau/a−a,0).

The intervals can overlap only when a<sqrt(tau). In that range the negative left endpoint lies left of −M_+, and the overlap length is max(M_+−a,0). Summing over the d matched disjoint cells proves the formulas. The same enclosing intervals also show **eventual disjointness** for a>sqrt(tau/2): different residue classes cannot meet because their centers are separated by about 1/d. At equality the formula gives zero leading overlap mass; no claim is made about a second-order intersection.

The projective rational-mark criterion of [the discrete tangent calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8730d2425be368faf35b967ac98a540f7005bddf/sources/project03-affine-tangent-marks-projective-palette.md) concerns a fixed offset. The overlapping arcs here move with d and do not contradict that rigidity.
