# Apex cross-start carries: exact Pascal valuation and dyadic diagonal

This extends the [single-start periodic circuit and plateau decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9c1510a7ba0c7481bfe8640ed9f497b78b947187/research/nemenyi-project03-apex-port-four-periodic-circuit-plateau-decoder.md). It gives an all-depth exact two-index valuation law for physically aligned port differences. It does not establish a new global repair density.

Use the established binary chart G_l, H_l=G_(l+1)+G_l, A=1+t³/(1+t), C=A+t+1. We have H_(l+2)=C H_(l+1)+t³H_l and v_t(H_l)=l+2 for l>=1. Normalize

    L_l=t^(-l-2) H_l   (l>=1),
    D=C/t=1+t²/(1+t), u=t²/(1+t).

The normalized sequence is integral and obeys
    L_(l+2)=D L_(l+1)+t L_l,
    L1=A/(1+t), L2=D L1+u.
Write Delta for the forward difference on the port index (addition in F2).

**Theorem.** For l>=1,r>=1,
    v_t(Delta^r L_l) = min(l,r)                  if l!=r,
                     = l+2^v_2(l+1)            if l=r.

This is an exact rising two-axis fold with a dyadic enhancement on the diagonal; at l=r=2^j-1 the depth is 2l+1.

## Proof

The two roots lambda0,lambda1 of lambda²+D lambda+t lie in F2[[t]], lifting 0 and 1, uniquely by formal simple-root lifting (D is a unit). They satisfy lambda0 lambda1=t, lambda0+lambda1=D. Hence v(lambda0)=1, v(lambda1)=0, v(lambda0+1)=0, v(lambda1+1)=1 (the last follows from lambda1+1=lambda0+u).

Write
    L_l=P lambda1^(l-1)+Q lambda0^(l-1).
From the two initial conditions,
    P=(lambda1 L1+u)/D, Q=(lambda0 L1+u)/D.
In particular v(P)=0,v(Q)=1. After r forward differences the two terms have valuations r and l respectively. If l!=r they cannot cancel.

On the diagonal factor out the second term, of valuation l. Its ratio with the first is K W^l, where
    K=P lambda0/(Q lambda1),
    W=lambda1(lambda1+1)/(lambda0(lambda0+1)).
In fact K=W. Cross-multiplying that claim reduces to
    (lambda1 L1+u)lambda0²(lambda0+1)
        +(lambda0 L1+u)lambda1²(lambda1+1)
     = u D (t L1+D u+t)=0,
and t L1+t=D u follows immediately from A=1+t u. So the ratio is W^(l+1). Moreover
    W+1 = uD/[lambda0(lambda0+1)]
has valuation exactly 1. In characteristic two the first nonzero term of W^j+1 for odd j has that same valuation, and repeated squaring doubles it. Hence v(1+W^(l+1))=2^v_2(l+1). This proves the formula.

## Physical two-start consequence

When r is a power of 2, Delta^r L_l=L_l+L_(l+r), with only two terms in the binomial stencil. For any start shift s>=r, expand to actual column differences:
    t^s H_l + t^(s-r) H_(l+r)
      = t^(s+l+2) Delta^r L_l.
Each H is a pair of adjacent ports. Thus swapping both physical representatives, at a common leading tail position s+l+2, hides the change for exactly min(l,r) further degrees (or r+2^v_2(r+1) if l=r; this is r+1 for powers of two r>=2 and 3 for r=1). No lower prefix bit changes if the original aligned position lies above the prefix. This uses four named physical columns, or two simultaneous substitutions in an existing two-edit menu; it does not assert those edits can be freely inserted into every five-edit solution. For general r the exact binary stencil uses 2^popcount(r) aligned H differences. The diagonal enhancement therefore costs a growing number of physical substitutions, except in the power-of-two case.

This distinction provides a deterministic way to choose secondary tail edits without brute-force enumeration of equal short prefix representatives. It also tells exactly which low-degree guard tests cannot see an aligned swap. One still needs full bad-set membership to improve the ten-per-forty-seven compiler.

## Verification and three archive routes

4,900 exact BigInt comparisons for 1<=l,r<=70 at 400-bit truncation, all matching. The diagonal excess starts 2,1,4,1,2,1,8,1,...; it is not a numerical guess but the valuation of the explicit W.

- [Zeckendorf Ferrers dyadic widths and carry aliases](https://github.com/eliottcassidy2000/math/blob/291e8ab4b5aefe516f586cdb951eac918d841245/research/zeckendorf-ferrers-dyadic-width-precision-carry-aliases.md): fixed precision can miss a growing carry even when endpoint bits agree. The exact diagonal 2^v2(l+1) here measures when such a hidden aligned carry reappears.
- [Bott eight-phase cancellation/free gluing](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md): an aggregate cancellation does not determine its lift. Here the two equal-valuation terms cancel, but their unit ratio W^(l+1) determines the actual depth.
- [Cyclic-triple deck oriented-block shuffles](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md): the legal words in a marked fiber differ from arbitrary bits. Our physical binomial stencil has exactly 2^popcount(r) named H switches, not every binary vector of the same depth.

The formal factorization uses only the established coefficient chart and does not modify the integral characteristic or any Lean declaration.
