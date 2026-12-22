# Seven-input critical menu: exact one-versus-two-square rank-drop spectrum

22 Dec 2026. Parallel independent seven-critical closure by Riemann, Parmenides, Hardy, Neményi and others. The new distinction is sharp *cost*, including the last 15 cases and whether the two squares can be identical. For d=(d_1,...,d_7) sorted positive integer with Σ1/d_i=1 let Q=diag(d)−J. Every such Q has rank 6 and admits an integral Gram factorization by dropping rank to at most 5 then using [Ko's classical rank≤5 theorem, stated by Erdős–Ko](https://www.renyi.hu/~p_erdos/1938-04.pdf). The minimum number of integral squares whose simultaneous subtraction leaves a PSD matrix of strictly smaller rank is exactly:
 
* 293,451 sorted menus cost **one**;
* 863 cost **two** (no three-square minimum);
* among the 863, 99 can use the same row twice; the remaining **764 necessarily need distinct squares** (not necessarily distinct primitive directions).

The exact last clause is that 764 cannot use the same square twice. Different scalar multiples of one direction can in principle be distinct squares. No claim of excluding proportional but unequal rows.

## Dual integer receipt

Let ell=lcm(d), w_i=ell/d_i. An integer vector v is in im Q iff Σw_i v_i=0. Its dual norm and the dual inner product are (Σw_i v_i²)/ell and (Σw_i v_i u_i)/ell. Indeed QD^{-1}v=v whenever Σv_i/d_i=0. For rows V, Q−V^TV is PSD iff V lies in the image and I−VD^{-1}V^T is PSD, by whitening Q on its rank-six support. Rank drops exactly when that small matrix has a zero eigenvalue. A single row works iff its weighted norm is ell. Two identical rows work iff the weighted norm is ell/2. For two rows v,u of weighted squared lengths A,B, with overlap C, the certificate is A,B≤ell and (ell−A)(ell−B)=C². The latter condition includes identical or proportional rows.

A first denominator 2 gives an obvious single-square peel of its norm-one column (270,332 sorted choices, confirmed independently in the concurrent census). Enumerate remaining menus by reciprocal debt, using (ax−b)(ay−b)=b² for the final two denominators when remaining fraction is a/b. The other 23,982 split into 22,593 beginning with 3 and 1,389 beginning at least 4.

For d1=3 take first column (1,1) and other columns ((z_j−1)/2,(−z_j−1)/2), z_j odd. The exact residual is diag(d_remaining)−3J/2−zz^T/2. The conditions Σ z_j/d_j=0 and Σ z_j²/d_j≤2 imply PSD and preserve the reciprocal kernel. Thus residual on the remaining six coordinates has rank≤5. Every one of 22,593 menus has such a z, found in 189,890 recursion nodes (maximum |z|=16,329). The single-row test finds 21,745 units and 848 genuine misses.

For d1≥4 do the single-row search. 1,374 of 1,389 have a unit. For all 15 misses, two rows suffice, from the following actual integer certificates (pair test directly rechecked). Neither a greedy three-row insertion nor a full first-leg peel is necessary:

| degrees | v | u |
|---|---|---|
| (4,5,5,6,9,15,180) | 0,0,0,0,0,1,-12 | 0,0,0,1,-2,1,-2 |
| (4,5,5,7,7,28,35) | 0,0,0,0,1,-4,0 | 1,0,0,0,-1,-3,0 |
| (5,5,5,5,7,21,105) | 0,0,0,0,0,1,-5 | 0,0,0,1,-2,1,4 |
| (5,5,5,5,7,35,35) | 0,0,0,0,1,-5,0 | 0,0,0,0,1,0,-5 |
| (5,5,5,5,9,15,45) | 0,0,0,0,1,0,-5 | 0,0,0,1,-2,0,1 |
| (5,5,5,5,11,11,55) | 0,0,0,0,0,1,-5 | 0,0,0,0,1,0,-5 |
| (5,5,5,5,15,15,15) | 0,0,0,0,1,-3,2 | 0,0,0,0,2,-1,-1 |
| (5,5,5,6,6,18,90) | 0,0,0,0,1,-3,0 | 0,0,0,1,-1,1,-5 |
| (5,5,5,6,8,15,24) | 0,0,0,0,1,0,-3 | 0,0,0,0,1,0,-3 |
| (5,5,5,6,9,15,18) | 0,0,1,-1,-1,2,-1 | 0,0,1,0,0,-3,0 |
| (5,5,5,7,7,9,315) | 0,0,0,0,1,-1,-10 | 0,0,0,1,0,-1,-10 |
| (5,5,5,7,7,15,21) | 0,0,0,0,1,0,-3 | 0,0,0,1,0,0,-3 |
| (5,5,5,9,9,9,15) | 0,0,0,1,-2,1,0 | 0,0,0,1,1,-2,0 |
| (5,5,7,7,7,7,35) | 0,0,0,0,0,1,-5 | 0,0,0,1,-2,1,0 |
| (7,7,7,7,7,7,7) | 0,0,0,0,1,-2,1 | 0,0,0,1,-2,0,1 |

## Exact exclusions and repeatability census

For the single-row and repeated-row tests enumerate the first five integral v_i subject to weighted norm ≤ target T (T=ell or ell/2). Sign-normalize at first nonzero entry. After a partial weighted sum s and norm c, Cauchy requires s²≤(Σ future w_i)(T−c), so discard violations. For last two coordinates, put a=w_6,b=w_7,P=−s,C=T−c. Necessarily
```
ab (x−y)^2 = (a+b)C−P².
```
Require nonnegative exact square quotient t² and check both t signs in x=(P+bt)/(a+b), y=(P−at)/(a+b). This exhausts all possibilities and avoids rounding an irrational norm onto a unit. Our 22,593 d1=3 unit checks took 347,609 nodes. For the last 1,389, independently enumerate all short vectors (solve the final coordinate by the kernel equation), stopping on a unit, requiring 46,570 recursion nodes. Pair every surviving short vector, with repetition permitted. All 15 misses have a pair shown above. The ell/2 check on 863 one-row misses gives 98 successes beginning with 3 and one beginning with 5, in 6,317 nodes; 99 total. No single square works by definition of the miss set, so every other miss needs two different squares. Arithmetic checks use integers for the square discriminator and Cauchy pruning; here ell≤599,882,556, so weights, sums and norm budgets in the enumeration are within exact integer range. The large multiplicative discriminants use arbitrary precision.

All-odd tuples give a useful conceptual obstruction: ell and every w_i are odd, so Σw_i v_i² ≡ Σw_i v_i=0 mod2, never ell. In the full seven-critical menu there are exactly 386 sorted all-odd tuples (376 begin3, nine begin5 and one begins7), all necessarily require two *different* squares since ell/2 is not integral. Their minimum critical quotient determinant ∏d_i/ell² is 15, attained by 15 distinct sorted tuples (e.g. (3,3,5,11,25,725,957)). Therefore the even determinant-three E6 obstruction is not among these critical seven-leg quotients. The exclusion of a unit is a real parity effect, not an E6 factorization impossibility.

## Three historical mechanisms

- [Zeckendorf–Ferrers marked norm cube](https://github.com/eliottcassidy2000/math/blob/a608f9c8694cba2a2f8c2481ecba9d30ae6d1568/research/hodge-splitting-test-lines-and-zeckendorf-marked-norm-cube.md): conjugate switches preserve full norm but change half-norm marks. Here equal diagonal norms are insufficient: the cross-term C controls the exact rank-drop determinant.
- [Fermat cubic pencil erasure spectrum](https://github.com/eliottcassidy2000/math/blob/20aceff24298398ae3f96e2b18371aafd7ace3da/05-knowledge/results/fermat_binary_norm_pencil_elliptic_erasure_spectrum_20261211.md): a grouped bank distinguishes all rank-drop thresholds, not just a single null relation. Here parity of a dual norm gives the one-row obstruction while paired norms recover a second threshold, with repeated-row and distinct-row budgets separated.
- [Marked halting-clock Hirsch rank drop](https://github.com/eliottcassidy2000/math/blob/9e80312c30bb64f25f8c0108daa33231fe6fd7cc/research/halting-clock-hirsch-rank-drop-and-virtually-cyclic-obstruction.md): late halt cannot be encoded by changing finite torsion at a fixed marked Hirsch rank. The new arithmetic peeling model likewise requires actual rank loss, not merely a small but positive determinant. This is a structural comparison, not a halting encoding.

Scope: critical seven-input Gram matrices on the original symmetric projectively normal L; no claim of a seven-input strict menu, global absolute-shtuka existence, or an open conjecture solved.
