# Exact discount loss of mixed divided head jets at fixed degree

The [all-depth divided Witt move](https://github.com/eliottcassidy2000/math/blob/5180cfe988692b7f141be296536dc467646d6144/research/absolute_shtuka_roth_all_order_divided_graph_jets_sharp_bounded_transport_20261215.md) has a sharp unrestricted one-axis toll. If the source actually keeps a fixed ordinary head degree N, and permits a mixed two-axis read, the right number can be much smaller than the sum of the two orders. This note prices that head sector, not an arbitrary higher-digit terminal polynomial.

## Fixed binomial head sector

Let F=x^d−b y^d be a clean binomial, b nonzero, 2≤d<p in characteristic p. Write Δ for the discount on each output-head factor relative to its raw input degree. On homogeneous binary forms of degree N the discounted filtration consists of the nested spaces F^k times forms of degree N−dk, as in the [fixed-axis packet test](https://github.com/eliottcassidy2000/math/blob/528619084008c822f3c49ca50a37e175c7883da3/research/roth_fixed_axis_discounted_slope_jet_interpolation_20261215.md). This characterization for **head-only graph values** stays exact even if presentations use all higher graph variables: near each nonzero simple split root of F(t,1), set y=1 and recursively choose the higher X digits so that all higher Z digits are zero, keeping the raw head t variable in the completed local ring. Each successive coefficient is a unit (a power of the simple-root derivative). A presentation buying k discounts then reduces to a multiple of F^k at that branch. The distinct branches give divisibility by F^k globally; the literal head presentation attains it. This argument allows all higher input digits in the presentation but does not assume the terminal rows admit it.

Consider the mixed divided operator J_(a,b') extracting U^a V^b' after x↦(1+U)x, y↦(1+V)y. Define

    K = max { j : a≤j≤a+b', j≤N,
                   binom(j,a) binom(N−j,a+b'−j) ≠ 0 mod p }.

If this set is empty, the operator is zero on degree N. Otherwise its loss of F-divisibility is at most K. If N≥dK, the bound is exact, including with arbitrary higher graph presentations of the resulting head forms. In raw weight the exact toll in that range is KΔ.

**Proof.** Set W=(1+U)/(1+V)−1. The substituted form x^α y^β F^k becomes
```
x^α y^β (1+V)^N (1+W)^α
  · Σ_(m=0)^k binom(k,m) F^(k−m) x^(dm) ((1+W)^d−1)^m.
```
The term indexed m starts at W-degree m. On the other hand the mixed coefficient of (1+V)^N W^j is
```
(-1)^(j−a) binom(j,a) binom(N−j,a+b'−j).
```
This extracts the original mixed read after separating the simultaneous scaling from the transverse motion. All W-degrees above K are killed, proving the upper bound. At k=K and N≥dK, apply the operator to y^(N−dK) F^K. The term m=K gives a nonzero multiple of y^(N−dK)x^(dK) modulo F: its coefficient combines d^K with the nonzero marked mixed coefficient, and all m<K terms contain F. The result is nonzero at a split root, so the bound is sharp.

Varying N without a cap, the exact universal loss is the largest j∈[a,a+b'] with binom(j,a) nonzero mod p. The other binomial can always be made a unit by taking N≥dj congruent to a+b' modulo a large enough p-power. Equivalently, add to a the largest s≤b' that adds without carrying in base p. In particular a=b'=p^r−1 loses only p^r−1 factors, not 2(p^r−1), provided N is chosen in the sharp range. At p=5,d=2,N=8 the operator of orders (4,4) loses exactly four factors on F^4: its raw toll is 4Δ, not 8Δ. These are fixed-axis head operations; the active raw field size does not license a higher-degree row in the released proof.

## Exact for small N and arbitrary diagonal combinations

For each head exponent residue r mod d write t=x/y, T=t^d, and use the basis t^r(T−b)^k with k≤floor((N−r)/d). A diagonal-on-monomials operator with multiplier m(i) on t^i has Newton matrix entry from basis index k to ℓ≤k

    binom(k,ℓ) b^(k−ℓ) Δ_forward^(k−ℓ) [m(r+dq)] at q=ℓ.

This is just expansion in powers of T followed by expansion at b. Different r lanes give a direct sum and multiplication by F^k respects these lanes. The maximum k−ℓ among nonzero entries is thus the exact loss of discount filtration for arbitrary N, including N<dK. For a mixed jet use m(i)=binom(i,a)binom(N−i,b'); for any linear combination use its actual multiplier, not the maximum of the orders of individual terms. Independently checked the simple sharp formula against this full Newton matrix in 130806 cases.

The [new terminal membership calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26b3ad05867960da73e0d038eda322dbc094b777/sources/project11-roth-first-carry-mark-fits-actual-terminal-rows.md) uses a marked carry multiplied into the **outer** intersection and accounts for different cap slack. The head-degree test here supplies a separate price for a mixed or canceled head component of a named read. It neither substitutes for the terminal membership argument nor claims that a matching reduction holds for higher-donor terms.
