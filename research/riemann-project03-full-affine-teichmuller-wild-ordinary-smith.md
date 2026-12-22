# Full affine Teichmüller cluster, wild prime-power ordinary jets: exact terminal Smith exponent

Following Gauss's collective residue cancellation and [the earlier length <=p Hasse cluster](https://github.com/eliottcassidy2000/math/blob/cd706571cd7dfdcbf71dd147253a3901ada04474/research/hermite-full-teichmuller-cluster-sharp-largest-smith.md), extend to ordinary Skolem jets of arbitrary prime-power multiplicity up to the residue cardinality.

Let the base be an unramified extension of Q_p with residue field F_Q, Q=p^f. Take all Q roots xi of X^Q−X in its integers, including zero. Put alpha_xi=1+p^t xi with integer t>=1, multiplicity m=p^r, 1<=r<=f. These are unit roots, and all pair differences have valuation exactly t. N=Qm. Consider ordinary matrix V[k,(xi,j)]=k^j alpha_xi^k, k=0..N−1, j=0..m−1. Then its exact largest Smith exponent is

    (Q−1) m t + max( v_p((m−1)!), (m−1)t−f ).

In particular the f correction rather than r can be arbitrarily large on the active terminal-jet branch, even when pairwise distances and p^r multiplicities are held fixed. The factorial branch caps the saving. This is for the particular complete affine Teichmüller lift, not all constellations reducing to the complete field.

## Proof

Pass from ordinary power jets to Hasse jets via the integral unitriangular Stirling matrix and the individual j! alpha_xi^j factors. As in [the two-mark local normalization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f88048585b9f3dc8a4b7d5e9f64942987f050748/research/shannon-project03-wild-hermite-kummer-precision-staircase.md), dividing the inverse Hasse row j by j! alpha_xi^j adds exactly v_p(j!) to its denominator exponent. The remaining Stirling transformation is unimodular and preserves the largest inverse-entry valuation. Translation of the polynomial and multiplication by its monic complementary root factor preserve coefficient content (primitive reduction). Consequently the desired exponent is exactly
    (Q−1) m t + max_{xi, u+j<=m−1}(u t+v_p(j!)-v_p(c_{xi,u})),
where c_{xi,u} is the coefficient of z^u in the inverse m-th power of the normalized complementary polynomial of the *unscaled* roots at xi. The leading complementary value is a unit at every xi.

For xi≠0, write F(X)=X^Q−X. Then F'(xi)=Q−1 and
    G_xi(z)=F(xi+z)/(z(Q−1))
            =1+sum_{v>=1} binom(Q,v+1) xi^(−v) z^v/(Q−1).
The v-th coefficient has valuation exactly f−v_p(v+1) for 1<=v<Q, because binom(Q,k)=(Q/k)binom(Q−1,k−1), and the second binomial is a p-adic unit. Then c_{xi,u}=[z^u]G_xi(z)^(-m).

For 1<=u<=m−1, the contribution from the linear term of the binomial expansion has valuation r+f−v_p(u+1)>=f. In a term of length l>=2, each positive degree v is at most u−1<=m−2, so v_p(v+1)<=r−1; each such factor has valuation at least f−r+1. Also v_p binom(−m,l)=r−v_p(l) when 1<=l<m. Every such term has valuation at least
    r−v_p(l)+l(f−r+1)>f
since f>=r and l>=2. In particular v_p(c_{xi,u})>=f for all u>0, and at u=m−1 the linear term has EXACT valuation f, uniquely minimal. No assumption on p being odd is needed.

At xi=0 the unscaled normalized complementary polynomial is 1−z^(Q−1); its inverse m-th power has no positive coefficients below degree m except possibly u=m−1 when m=Q, in which case the value is m and valuation f. Hence it obeys the same bound.

Now c_{xi,0}=1; u=0 yields maximum v_p((m−1)!) at j=m−1. For u>0, since v_p(j!)<=j and t>=1, u t+v_p(j!)<= (m−1)t. The top jet u=m−1,j=0 at any nonzero center attains (m−1)t−f exactly. This proves the displayed formula.

At r=f, t=1 the result agrees with the complete-field case of Gauss's residue criterion (Q !=1 mod p). For r<f there is a larger exact collective credit, and for sufficiently deep t the active branch gives (Qm−1)t−f rather than generic tropical (Qm−1)t−r. Example p=3,f=3,r=2,t=1: Q=27,m=9; last exponent 239 versus generic 240. For p=3,f=2,r=1,t=1, terminal and factorial branches tie at 24, versus generic 25. At p=3,f=3,r=1,t=1 the factorial branch wins, exponent 78 versus generic 79. At nonzero center the coefficient valuations are independent of the Teich root because all terms have the same phase xi^(-u).

## Replay

198 exact finite-truncated reciprocal-series comparisons (p=2,3,5,7; r=1..3, f=r..r+5, t=1..3, m<=150) compute the normalized complementary polynomial at xi=1, invert and exponentiate modulo p^(f+r+8), and independently maximize the full u,j score. All agree. The proof covers every stated size; the replay avoids expanding all Qm columns.

## Three archive routes

* [October Session25 additive spectrum wiring](https://github.com/eliottcassidy2000/math/blob/ba0e6dec50d9ae9275d6c32f05bcf16974b8d5ea/05-knowledge/results/session25_spectrum_wiring_20261021/session25-additive-review/REVIEW.md): separate a Teichmüller phase from a finite binomial expansion while preserving integral shift structure. Here each normalized jet factor has identical phase xi^(-u) at total degree u, so the remaining valuation depends on the common binomial packet.
* [Wild Frobenius coefficient support](https://github.com/eliottcassidy2000/math/blob/ba0e6dec50d9ae9275d6c32f05bcf16974b8d5ea/05-knowledge/results/fermat_frobenius_coefficient_support_exact_wild_depth_20261210.md): the full F_Q bank X^Q−X rather than pairwise bilinear rank controls wild depth in a local marked extension. Here the complete same polynomial gives f units of cancellation through its Taylor coefficients; the two extension constructions are not identified.
* [Project11 length-one Witt thickening](https://github.com/eliottcassidy2000/math/blob/ba0e6dec50d9ae9275d6c32f05bcf16974b8d5ea/research/project11-length-one-mixed-characteristic-witt-probe-thickening.md): exact valuations of binomial powers distinguish thickened jets from simply the support F_Q. Our inverse calculation likewise keeps the ordinary factorial branch instead of reading only the residual root multiplicity.

This exact local source input requires the marked lift, and is not a proof that arbitrary selected global shtuka coordinates have that form.
