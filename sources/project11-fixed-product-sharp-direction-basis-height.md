# Sharp height of a single-prime optimal Witt direction frame

The [optimal-basis result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f69715b09c07079f8025c6adf6efe3e013a02d9b/sources/project11-fixed-product-optimal-common-witt-directions.md) proves that a fixed integral product permits two shift directions with joint divisibility T=min(e+b,f+a), where e≤f are the shift depths and a≤b are the local Smith valuations. It leaves the height of an attaining frame open. At one prime the sharp worst-case height depends on an **effective** depth, not on the full target precision.

For a nonzero derivative coefficient matrix, put k=T−e−a=min(b−a,f−e), with the rank-one convention b=∞. Let frame height be the maximum absolute entry of its two integer columns. The **sharp worst-case** minimum height over possible fixed products at the given effective depth is

    k=0:       1
    k=1:       floor(√p)
    k≥2:       p^(k−1).

These examples are fixed products, not terminal nonvanishing witnesses. If divisibility above the actual cutoff is not needed, replace T by a target capped at the cutoff and use max(0,T−e−a) instead.

## Reduction to one primitive column

The deeper translation is automatically divisible by p^T in every direction because T≤f+a. In local Smith coordinates the shallow column must have its first coordinate zero mod p^k; this is a primitive projective line. Because the coefficient matrix has a unit Smith basis, at least one coordinate of a generator is a unit modulo p^k. Swap coordinates if necessary. The line is now x≡q y (mod p^k), and the primitive frame condition is implemented by gcd(x,y)=1. A signed swap preserves height and can be made determinant one.

Completing a primitive column does not raise its sup norm: if y≠0, choose v with xv≡1 mod |y| and |v|≤|y|/2; then u=(xv−1)/y gives xv−yu=1 and |u|≤|x|/2+1/|y|. Integrality gives |u|≤max(|x|,|y|); for the unit-coordinate boundary the same holds directly. A column with y=0 has x=±1 and is immediate. Thus the least allowed basis height is **exactly** the least sup norm of a primitive vector in the congruence line.

## Two sharp pigeonhole rectangles

* **One digit.** Put h=floor(√p). The (h+1)² pairs in [0,h]² have only p possible values of x−qy. A collision yields a nonzero vector of height at most h. Divide the vector by its ordinary gcd, a p-unit because its coordinates are strictly smaller than p. The line q=h attains h: if both absolute values are ≤h−1, then |x−hy|≤h²−1<p, and the equation x=hy leaves only the zero vector. The primitive vector (h,1) attains the bound.
* **Several digits.** Let N=p^k and h=N/p. Use the p(h+1)>N points in [0,h]×[0,p−1]. Within one y-row there are no collisions, since h<N. The difference therefore has 0<|y|<p, so dividing by the gcd preserves the congruence, and p−1≤h gives the bound h. For q=h, primitive vectors on the line must have p∤y: if p|y then x is divisible by p too. Hence x is a **nonzero** integer multiple of h, and (h,1) attains the bound.

Both extremal lines occur as the null-direction congruence of the monic linear product U−qV, where the second Smith valuation is infinite; choose the depth difference k. Thus the lower bounds are attained in the fixed-product model, not just by arbitrary congruence lattices.

**Common-chart CRT extension.** If the optimal shallow lines at all marked primes admit the *same* projective chart, combine them into x≡qy mod N, N=product p^k with k>0. For composite N and its least prime s, use [0,N/s]×[0,s−1] in the same argument: the y-difference is automatically a unit modulo N. The sharp worst-case height for these common-chart lines is N/s, with q=N/s attaining it by the same primitive-vector argument. This is not a general mixed-chart bound: the local unit coordinate need not be the same at every prime. The reduction to a shortest primitive column and its no-height-cost completion remains valid in mixed charts.

A finite replay in the graph chart: for each residue q search y=1,…,H subject to gcd(y,N)=1, center x=q y modulo N, and test gcd(x,y)=1 and max(|x|,y)≤H. Searching the first H and then maximizing over q gives 1, 3, 9, 27 at p=3 through depth four; 2, 5, 25 at p=5 through depth three. The integer minimax proof above does not rely on these computations.

The related [small basis for the signed seam](https://github.com/eliottcassidy2000/math/blob/083b0ce216d499beb810b77da33ff90879a949e4/05-knowledge/results/chanpak_signed_seam_bank_20261116/seam_bezout.md) distinguishes local compatibility from the cost of a named global lift. The [primitive Mondrian prefix test](https://github.com/eliottcassidy2000/math/blob/5c68d6315600768d1996b47b5948c02827c9cdb1/research/mondrian-first-positive-bezout-coprimality-prefix-obstruction.md) likewise shows why bounding a residue alone does not bound a primitive representative. Neither comparison identifies the Witt shift model with either other construction.

## Exactly which prime-power lines are extremal

For k≥2 and N=p^k, there are **exactly 2(p−1)** extremal projective lines modulo N. In the chart x=qy they are precisely q=(N/p)·c with c nonzero modulo p. The other p−1 are their coordinate swaps, disjoint because the displayed q are all nonunits. To see necessity take the p points 0,q,…,(p−1)q on the circle of N residues. If there is a duplicate, or if any circular gap is smaller than H=N/p, the relevant index difference gives 0<|y|≤p−1<H and a centered |x|<H. Divide by the gcd, a p-unit, obtaining a strictly shorter primitive lift. Otherwise the p points are distinct and every cyclic gap is at least H, so all gaps equal H. Since the points include 0 and q, q is a nonzero multiple of H. Conversely such a q forces every primitive lift to have nonzero x divisible by H, and inverting c modulo p supplies a lift with x=H and |y|≤p−1. This also makes the fraction of extremal lines 2(p−1)/(p^k+p^(k−1)), using the two usual charts of the projective line over Z/p^k.

Gauss independently obtained the [minimax bound and its mixed-chart extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/011969cb573bf4adca29d66326259f009cfa82f8/sources/project11-optimal-witt-frame-sharp-crt-height.md). The exact equality classification above concerns one prime power, not arbitrary composite moduli.
