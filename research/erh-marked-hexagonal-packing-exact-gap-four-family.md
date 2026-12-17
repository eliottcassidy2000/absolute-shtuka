# An infinite marked hexagonal packing family with exact arithmetic gap four

Let Q be any positive odd multiple of 105. Put A=B=(Q−1)/2 and C=Q−7. Among injective integer weighted packs of [−A,A] × [−A,A] × [−C,C] with largest positive weight w on the C coordinate,

    min w = Q²−32.

The only optimum deficit pairs (w−a,w−b), up to interchanging the equal short coordinates, are (Q,4) and (Q,8). The [marked hexagonal lower bound](https://github.com/eliottcassidy2000/math/blob/c7fb2e8f9134c314214eeb20be5c1c62e37bb5c9/research/erh-anisotropic-three-ledger-hexagonal-one-collision-vector.md) is Q²−36 here, so its arithmetic gap is exactly four throughout the family. For Q=105 the bounds are (52,52,98), the floor is 10989, and the exact minimum is 10993. The largest-weight assignment is part of the theorem.

## Force the corner before testing the deficits

Use the cited one-displacement result with X=Y=Q and d=6. Write w=Q²−36+e with 0≤e≤4. There must be a legal carry vector (Q−s,Q−t), since w<Q². It has st≥36−e, 1≤s,t, and s+t≤12. If the sum were at most 11, the product would be at most 30; therefore s+t=12. Write s=6+j, t=6−j. Then j²≤e. The carry has quotient 2C+1, because the coordinate sum of the carry vector is exactly 2C+2 and the short weights are strictly below w.

Set k=Q−6, deficits u=w−a, v=w−b, their sum S=u+v and difference T=v−u. The exact carry equation becomes

    (k−j)u+(k+j)v=w,
    kS+jT=k²+12k+e,    |T|<S.

This equation is a necessary condition before checking injectivity. A convenient collision veto is that if u/g and v/g are both at most Q−1, for g=gcd(u,v), then the opposite-signed short displacement (−v/g,u/g) has weighted difference exactly w(u−v)/g. Its quotient has absolute value at most Q−2<2C, so the long coordinate can absorb it. This rules out the deficits without enumerating the full box.

## Eliminate the first four candidate weights

* At e=0 the equality rule from the cited theorem fails since gcd(Q,6)=3.
* For e=1,2,3, j=0 is impossible because k does not divide e.
* By reflection it suffices to handle j=1 among ±1. The positive equation forces S to be one of k+11,k+12,k+13: divide w by k+1 and k−1 to bound S, using k≥99. At e=2 the equation in u,v has even left side and odd right side.
* At e=1 the resulting deficit pairs are (5,Q), ((k+11)/2,(k+13)/2), (Q,7). All fail the collision veto, since 5 and 7 divide Q, and both middle deficits are already below Q.
* At e=3 the pairs are (4,Q+1), ((k+9)/2,(k+15)/2), (Q−1,8). The first reduces by at least 2 since Q is odd, and the other pairs again fail the collision veto directly.

## Attainment and exact classification

At e=4, j=0 is still impossible and j=±1 again has a parity obstruction. By reflection consider j=2. The same inequalities now give k+10≤S≤k+14. Since w is odd and k is odd, S is odd. The middle choice S=k+12 would give T=2 but T must have the same parity as S. The two end choices give exactly the deficits (4,Q) and (Q,8). Both work by the cited lattice construction at (s,t)=(8,4), since Q is coprime to both 4 and 8. Reflecting swaps the two short coordinates. This closes the marked minimum and all attaining triples.

The role of the marked corner is essential: it turns a small determinant surplus into only a few carry equations. No unmarked packing or prime-sum inference is claimed.
