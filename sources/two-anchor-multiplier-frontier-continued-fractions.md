# The two-anchor multiplier frontier is a continued-fraction list

Extend the [unbounded height/determinant separation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/21890625e73491ddd3e4e12f54f040f456d5dd01/sources/two-anchor-height-determinant-unbounded-separation.md) beyond its two extrema. In the same sector with anchors 0,D, mark multiplier 1+mD mod D², m≥2, gcd(m,D)=1, D≥2m²+m, the entire unrestricted Pareto frontier has **O(log m)** candidates, all given by continued fractions. This differs from the [prime-power partial-precision frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26aaa503066ae448b139697521aaad3982c5ec62/sources/two-anchor-prime-power-complete-height-determinant-frontier.md), which has a one-shell progression.

Write the primitive frame as [[a,0],[c,d]], d>0, a=d+Dc, with md≡c (mod D), gcd(d,D)=1, gcd(c,d)=1, and a≠0. Costs are H=max(|a|,d), Δ=|a|d. Put d₀ in {1,…,D−1} with md₀≡−1 mod D, and θ=d₀/D. The known endpoints are (max(d₀,D−d₀),d₀(D−d₀)) and (mD−1,mD−1).

## Exact frontier algorithm

1. Begin with the minimum-height point (c,d)=(-1,d₀).
2. For each continued-fraction denominator k of θ with 2≤k<m, set r=kd₀ mod D in {0,…,D−1}, and ε=min(r,D−r). If r=0 skip it. Set d=r if r≤D/2; otherwise d=(k−1)D+r. Test gcd(k,d)=gcd(d,D)=1. The sole candidate from this shell is
```
(H,Δ)=(kD−ε, ε(kD−ε)).
```
Keep it exactly when Δ is a new strict record low, processing k in increasing order. The validity checks can equivalently be made using the numerator h of the convergent and gcd(k,D).
3. Append the minimum-determinant point (c,d)=(-m,mD−1).

For example (m,D)=(9,187) has cost pairs (104,8632), (353,7413), and (1682,1682). At (43,3775) they are (2107,3514476), (7111,3121729), (33887,2982056), and (162324,162324), with shell orders 1,2,9,43. Thus the endpoint-only picture is not universal.

## Proof

A same-sign frame is dominated. If c=k>0, replace it by c′=−k and d′≡−d mod kD with 0<d′<kD. This preserves both gcds and the mark. If r₀=d mod kD, its new product is r₀(kD−r₀), strictly below d(d+kD); its new height is <kD<d+kD. If c=−k<0 and a>0, take instead d′=d mod kD and retain c. The new product is again r₀(kD−r₀) compared to d(d−kD)≥r₀(r₀+kD), and the new height is smaller. The nontrivial mark excludes c=0. This argument is for the unrestricted frontier.

For opposite signs write c=−k and 0<d<kD. The residue class is d≡kd₀ mod D. A nonendpoint candidate needs H<mD−1 and Δ<d₀(D−d₀)≤D²/4. When k≥m+1 the smaller absolute diagonal entry is at least D+1, and the larger at least kD/2, so the determinant bound is impossible. When k=m the residue d≡−1 mod D leaves only d=mD−1 below the determinant ceiling: the other choices have smaller entry ≥D−1 and larger entry ≥mD/2. In each inner shell 2≤k<m, write e=min(d,kD−d). If e≥D/2 then Δ=e(kD−e)≥(D/2)(kD−D/2)≥3D²/4. Hence e<D/2, which picks at most one d from the two edge intervals, namely the candidate of step 2. Heights of these candidates strictly increase in k, so the record-low test is exact.

Finally let h be the nearest numerator, so e=|kd₀−hD|. Since d≡−hD mod k, primitivity gives gcd(k,h)=1. Write η=e/D. The determinant bound says kη−η²<1/4; as η<1/2 it gives kη<1/2. Therefore |θ−h/k|<1/(2k²), and [Legendre's continued-fraction criterion](https://webspace.science.uu.nl/~beuke106/getaltheorie/getalscript.pdf#page=88) makes h/k a convergent. Equivalently, the two finite expansions of h/k have previous denominators q₁,q₂≤k; the interval of extensions around h/k contains the region out to its two parent mediants, at distances 1/[k(k+q_i)]≥1/(2k²), yielding the same criterion. Denominators grow at least as fast as Fibonacci along alternate steps, giving O(log m) entries below m.

This holds unchanged for a bad-prime reserve containing every prime divisor of the unrestricted frontier determinants. If the reserve excludes some frontier points, a globally dominated frame may become relevant; the algorithm is not a solution to that restricted problem. The two rational anchors and their local mark are fixed throughout, not arbitrary cross-prime shtuka data.

Finite check: a direct full shell scan agrees on all 56 coprime parameter instances with 2≤m≤8 and 2m²+m≤D<2m²+2m+9.
