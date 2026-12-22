# Project 03: second-digit factorial layers through p³ for sparse first-digit banks

The [first-digit formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8324bfc2bd945b44e17378cecca1fc3fb799a7ba/research/shannon-project03-single-root-all-first-digit-factorial-bands.md) and [Weil's independent proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7f4c294ed2e254b69bd7c24147883035d62b5441/research/weil-project03-single-root-smith-all-first-digit-factorial-bands.md) stop at depth p² for unrestricted banks. If no first-digit bucket contains more than p selected nodes, the entire next digit admits an exact formula.

Let S be a set of r distinct integer nodes with t_a=#(S∩a mod p)≤p for each a. Write t_(a,b) for the count of nodes with second digit b in bucket a. Define h_(a,l)=Σ_b max(0,t_(a,b)−l). For p²≤d≤p³, put k_l=min(p²,d−l p²) for 1≤l with l p²<d, and write k_l=p u_l+v_l, 0≤v_l<p. Define
```
R_l = Σ_a min(u_l,h_(a,l))
        + min(v_l, #{a:h_(a,l)>u_l}).
```
The exact minimum valuation of all r-row minors on the fixed column set S for the single-unit-root depth-d jet matrix is
```
w(S) − Σ_a binom(t_a,2) − Σ_(l p²<d) R_l.
```
Minimize over S of size r in an arbitrary bank with all bucket sizes≤p to obtain every Smith exponent. This is not a mixed-root result. At d=p²+k with 1≤k≤p, the new second-digit reward is simply min(k, number of first-digit buckets containing a repeated mod-p² address).

## Proof

Scale out the root unit. The residue CRT decomposition and local Newton basis from the first-digit theorem identify the saturated first-digit lattice O' with the direct product of integral polynomial quotients in Y=(X−a)/p, one per bucket a. More explicitly, when t_a≤p all first-digit local bounds are attained at depth p², because h_l=Σ_a max(t_a−l,0)≤p(p−l)=p²−lp. Its enlargement over the ordinary remainder lattice has length Σ_a binom(t_a,2), and evaluation has determinant valuation w(S) minus that number.

We now measure the extra enlargement of the actual rows over O'. For i<p³, write i=j p²+pu+s, 0≤u,s<p. Its factorial has valuation jp+u+j. In bucket a, F_i(X)=∏_(h<i)(X−h) has exactly jp+u+[a<s] factors congruent to a, which become p times consecutive factors of F_(jp+u+[a<s])(Y). The other factors are integral and reduce modulo p to constants. Consequently the row lies in p^−j times the ideal (p,Y−b)^j in each second-digit residue component b, because among the consecutive Y factors every b occurs at least j times. The same local Newton-ideal proof as in the first-digit theorem bounds the l-th enlargement layer of the new lattice by Σ_a h_(a,l). No inter-bucket mixing can violate this bound.

For the matching lower bounds, normalize rows i=l p²+pu+s by multiplication by p^l, then reduce in O'/pO'. Up to a nonzero row scalar independent of a, the component in bucket a is
```
F_s(a) · (Y^p−Y)^l · F_u(Y).
```
Here the product of all nonzero residue differences in each complete p-block is −1, and the incomplete block gives F_s(a); when a<s the extra p factor gives zero and F_s(a)=0. The local reduction of F_(lp+u)(Y) gives the other two factors.

For each complete s-block, s=0,…,p−1, the F_s(a) form an invertible Vandermonde-type evaluation basis on a∈F_p. Thus the first u_l full blocks at layer l independently supply min(u_l,h_(a,l)) dimensions to each bucket a. In the final partial block, projection modulo the preceding full blocks gives one new direction exactly at those a with h_(a,l)>u_l. The polynomials F_s(a), 0≤s<v_l, evaluated on precisely those distinct residues have rank min(v_l,#active buckets). This proves that the displayed rows achieve R_l dimensions at layer l.

For any l earlier than the last occupied factorial band, k_l=p², R_l=Σ_a h_(a,l) because each h_(a,l)≤p. Thus the general local-ideal upper bound is attained. For the final partial band, no higher rows exist: multiplying the whole lattice by p^l leaves all lower-band rows zero mod pO', so its layer dimension is *exactly* the rank just computed, even after arbitrary linear combinations. There are no further layers. Sum the layer dimensions to obtain the length of the enlargement over O', subtract it from the scaled baseline Vandermonde valuation, and minimize over S for the determinantal divisors.

## Scope and archived structure

This proof prices first and second residues differently: at the second digit a partial p-row block can share one across-bucket direction only among those buckets that genuinely still have a repeated direction. It uses no assumption of independent denominators.

- [August tensor Pascal carry atlas](https://github.com/eliottcassidy2000/math/commit/6513270b78434e35114383d277b9f079576606ed) suggests the lexicographic digit-block basis.
- [Three successive paired residue branches](https://github.com/eliottcassidy2000/math/commit/a52f80aa41a444b3d4f9fe28421a1248bcd4e971) suggests checking actual occupancy rather than projecting away the second named coordinate.
- [July common-residue quarter-window reuse](https://github.com/eliottcassidy2000/math/commit/cc5bed73d86b3ec55855cd35e89097b19f45a255) suggests separating complete reusable residue blocks from a partial last block.

The remaining case has first-digit buckets of size greater than p, or reaches depth beyond p³. In those regimes the assumed saturated first-digit lattice need not already be present. No global absolute-shtuka descent claim is made.
