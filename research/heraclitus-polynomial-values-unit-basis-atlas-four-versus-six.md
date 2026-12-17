# Global unit-frame rigidity has a sharp atlas cost: four versus six

Use the [global classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/309d534acfeec5e53123b1fef3b0a35279077885/research/polynomial-values-universal-two-affine-unit-frame-global-rigidity.md) of the two auxiliary forms in the [Polynomial Values finite-place selector](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-07/src/P/M34555.lean#L253-L293). One may name the two underlying coordinate functions to be read by a local chart. The functions and their determinant must all be units, and the name is a fixed pair of indices, not a residue-dependent choice hidden inside the name.

**Among the globally classified minimal libraries, the split case needs four named basis charts; the coupled case needs six. All six coupled charts are uniquely forced already at a single prime, at every p≥5.** For block-diagonal composition of m coupled two-variable blocks and s independent split single variables the exact chart count is **6^m 2^s** across all primes, and exactly that number at any fixed p≥5. This comparison holds for named coordinate-subset bases; it is not a lower bound on arbitrary linear recombinations or on a geometric moduli atlas.

## Proof and exact field spectrum

After the allowed signs and swaps it suffices to take
`f=1+2x+3y, g=1+3x+4y`.
At p≥5 the determinants for the six pairs of gradients, in the order xy, xf, xg, yf, yg, fg, are 1,3,4,−2,−3,−1. None vanishes. Thus the eligible pairs are exactly the 2-subsets of the nonvanishing forms at the point. The four zero lines are pairwise nonparallel. Their six intersections are distinct, since neither leftover form vanishes at any intersection (substitute into the displayed equations; the only denominators are 2,3,4). Consequently for any proposed basis pair, intersect the zero lines of the other two forms. The proposed pair is then the unique legal basis. This shows necessity at one prime without any enumeration in p.

Over F_p there are six points with two zero forms, 4(p−3) with one zero form, and p²−4p+6 with no zero form. The respective numbers of usable pairs are 1,3,6. This also gives an exact static probe cost when an order is fixed and one stops at the first legal pair. The six unique-chart points contribute the sum 1+⋯+6=21 in every order. At a point with exactly one vanished form, the first pair resolves two of the four possible vanished forms. Its complementary pair resolves the two others on probe 2, so the optimal sum of first-ranks across the four types is six. The total number of probes over all p² equally weighted points is therefore **p²+2p+9**.

In the split frame, one needs a coordinate from each pair {x,x+1} and {y,y+1}. The four combinations are uniquely forced by points in {0,−1}². There are four forced points, 4(p−2) with two eligible charts, and (p−2)² where any of the four charts works. Again opening with complementary charts gives the optimal rank sum six on the four single-zero types. The minimum total is `10+6(p−2)+(p−2)² = p²+2p+2`. Joining the two results proves the sharp overhead: **seven more probes in total over the whole field**, although the catalog grows by two. At p=2,3 both catalogs have minimum size four for that single prime, and optimal static totals 10 and 17 respectively (replay below).

For the block product, an invertible full determinant must pick exactly two coordinates in each two-variable block and one in each single-variable block; other choices cannot supply full rank in each direct summand. The lower bound then uses a product of the unique-choice points at one common prime, with no CRT between blocks. The full product catalog provides the upper bound.

## Finite replay at the exceptional primes and one generic prime

```python
from itertools import combinations, permutations, product
for p in [2,3,5]:
    for a,b,c,d in [(1,0,0,1),(2,3,3,4)]:
        pairs=list(combinations(range(4),2))
        good=[z for z,e in zip(pairs,[1,b,d,-a,-c,a*d-b*c]) if e%p]
        allowed=[]
        for x,y in product(range(p),repeat=2):
            v=[x,y,1+a*x+b*y,1+c*x+d*y]
            allowed.append({(i,j) for i,j in good if v[i]%p and v[j]%p})
        assert all(allowed)
        forced=set.union(*[s for s in allowed if len(s)==1])
        assert all(s&forced for s in allowed)
        size,total={(2,1):(4,10),(2,2):(4,10),(3,1):(4,17),
                    (3,2):(4,17),(5,1):(4,37),(5,2):(6,44)}[p,a]
        assert len(forced)==size
        cost=min(sum(next(i for i,z in enumerate(order,1) if z in s)
                     for s in allowed) for order in permutations(good))
        assert cost==total
```

The original finite cancellation only asks for existence of a unit frame; it does not charge for explicit choice among named charts. This quantifies a separate registration cost that distinguishes the two globally possible minimal libraries. The imported height estimate, actual Lean formalization of the replacement, and geometric descent remain separate.
