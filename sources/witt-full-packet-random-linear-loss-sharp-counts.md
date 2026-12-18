# The full-packet linear loss has an exact probability law

The [two-anchor lifting theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a51a60a98b77d8ee7c383efd87e58512c220642/sources/witt-full-residue-packet-prescribed-linear-hermite-loss.md) lets two named centers carry all worst precision losses. Here is how often any specified loss pattern occurs without deliberately choosing the lifts. This concerns the marked local inverse columns for two reads per center, not global Smith factors.

Let p be odd, and independently sample each lift u_i uniformly in i+p Z_p. Put S_i=Σ_(j≠i)(u_i−u_j)^(−1) and Y_i=S_i/p mod p. The vector Y is uniform on the affine slice
```
ΣY_i=0,    Σ i Y_i=(p−1)/2   in F_p.
```
Indeed fixing any two actual lifts makes the other p−2 target digits independent and uniform by the invertible tangent map. Any two anchor output digits are determined by those nonanchor digits and the two equations. This holds after integrating over the anchors.

For any **specified** support of size k≥2 (the centers with worst linear loss at depth d≥2), the number of allowed Y on that support is exactly
```
((p−1)^k + (−1)^k(kp−1)) / p².
```
To count, allow zeros on a subset of j retained coordinates. For j≥2 the two constraints have rank two, giving p^(j−2) choices; for j<2 there are zero choices because the right-hand side of the weighted constraint is nonzero. Inclusion–exclusion gives the formula. Multiply by binom(p,k) and divide by p^(p−2) for the size probability. In particular the exact two-bottleneck event has probability binom(p,2)/p^(p−2), and each possible pair is equally likely.

For p=5 the counts for k=2,3,4,5 are 10,20,55,40 out of 125. It is possible to save three columns by design, but the mean number saved is one.

## Extra digits on all saved columns are independent

Conditional on the entire first-digit vector Y, choose two anchors in its nonzero support. For any fixed values of those actual anchors, the exact lifting theorem gives a measure-preserving map from the remaining lifts to the remaining S_i in p Z_p: modulo any p^h the map is a bijection by the one-digit lifting step. Conditioning on Y is exactly restricting the first digits of those outputs; the two anchor output digits follow from the constraints. Thus every zero-digit coordinate has an independent uniform S_i in p² Z_p, even after averaging over actual anchor lifts. For any such i,
```
Pr(v_p(S_i) ≥ r | Y)=p^(−(r−2)),   r≥2.
```
These probabilities multiply over any subset of zero-digit positions. In the equal two-read Hasse packet at common depth d, the dominant exponent for a named center is D+max(0,d−v_p(S_i)), D=2d(p−1). The rule therefore also gives the joint law of all named column losses, including the saturation at D.

## Large-prime limit

For any k≤p−2 specified positions, their first-digit coordinates are independently uniform: two indices remain outside the sample to meet the two constraints. Consequently the number Z of saved columns has exact factorial moments E[(Z)_k]=(p)_k/p^k in that range. Hence as p→∞, Z tends in distribution to Poisson(1) by the factorial-moment criterion. The probability of any second saved digit is at most 1/p, by the union bound and the geometric conditional law above. Thus a typical large packet has p−O(1) worst columns, even though exact pinning to two is feasible at every odd prime.

Finite truncations (uniform compatible integers modulo p^h) give identical claims through the measured digits. None of these distributional statements supplies cross-prime transport.
