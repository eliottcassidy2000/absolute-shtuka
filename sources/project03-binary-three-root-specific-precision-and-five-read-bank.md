# Root-specific parity recovery and a sharp five-read bank

The [universal all-extra-bit rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md) never beats six fixed reads for one wrong report. For a known distinct odd root triple contained in one mod-4 class, **two extra bits beat that bound: five reads are necessary and sufficient**, for example times 0,1,2,3,4. For triples spread across both mod-4 unit classes, six still are necessary at two extra bits.

## Exact rule for each known triple

For a nonempty time set T with at least two times let k=min v₂(n−m) over different times; shift and divide by 2^k. The new time set has mixed parity. Replace roots by x_i^(2^k): shifting the time origin multiplies the unknown coefficients by known units and does not affect their recovery. If these powered roots coincide, no bank recovers the coefficients. Otherwise let D_k be their initial three-time inverse loss, and D=D_0. If the original precision is t+D+s, the bank works iff

    s' = D+s−D_k ≥ 0, and the divided times occupy at least
    three different classes mod 2^(s'+2).

This is the mixed-parity theorem applied to the powered roots. Necessity when s'<0 holds because the recurrence chart puts every subsequent sample in the integral span of the first three. For k≥1 when the squared roots are distinct, D_k=D_1+2(k−1), since on each subsequent squaring every pairwise difference gains exactly one bit.

At s=2, a mixed-parity bank works iff it occupies at least three mod-16 classes. If the roots lie in one mod-4 class, D_1=D+2: each pair gains one bit under squaring. A one-parity bank then works iff it covers at least three mod-8 classes (three mod-4 classes after dividing time by two); a bank in a single mod-4 class fails since D_2=D+4. If the roots are spread modulo four, write i,j for the two roots in the same class. Their pairwise difference has valuation b≥2, the other two differences valuation one, and hence D=b+1. After squaring the same-class pair gains one bit, and each cross-class difference gains at least two bits, giving D_1≥D+3, or an exact root collision. Thus every one-parity bank fails in that case.

## Exact fixed budget at two extra bits in the clustered case

Let d=2e+h+1 for e wrong reports and h flagged erasures. For d=1 the optimum is three. For d≥2, let b be the least integer b≥2 with

    3b−2(b mod 2) ≥ d.

Then the exact optimum is d+b. In particular d=3 gives five reads, and d=5 gives eight.

By the classification, the largest bad subset has size equal to the maximum of: the two largest mod-8 cell counts within the even row, the same within the odd row, and the largest single mod-16 cell in each row added together. A row consists of the four mod-8 classes of one parity. Each bad subset genuinely hides some coefficient change; the distance is N minus the largest bad subset size. This tests arbitrary substitutions and marked erasures by the usual two-encoding ambiguity criterion.

If the maximum is B, each row contains at most 2B−(B mod 2) total, since the top two cells sum to at most B. Hence N≤4B−2(B mod 2). Supports of size at most two are always bad, so B≥2 for a working bank. Requiring N−B≥d gives B≥b and N≥d+b. Conversely start each row with four cell counts (ceil(b/2),floor(b/2),floor(b/2),floor(b/2)). Split each count between its two mod-16 lifts as evenly as possible. Each mod-16 cell count is at most floor(b/2) for b≥2, so all three kinds of bad subsets have size at most b. Delete arbitrary reads to bring the total to d+b. Distinct sample times realizing these counts are available. At d=3 the consecutive times 0 through 4 already have maximum bad subset 2. In the split-root case the all-extra universal bank achieves six, and the one-parity obstruction at two extra bits forces six.

As a check, exact Smith valuations on 64,400 sets of three distinct representatives mod 16, across 115 triples of small positive odd roots, matched the two-extra classification. This is a local p-adic sampling result, not a statement about the Lean proof.
