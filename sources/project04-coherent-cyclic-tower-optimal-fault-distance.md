# Project 04: one coherent frame changes the sharp fault budget

The [independent-scale local decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f346e30b4e9689065b6cb5cd4fb16c0d2946c045/sources/project04-cyclic-local-precision-and-pooled-fault-distance.md) lets every chart choose its own unit. Instead, group charts at a place into a precision tower with **one** unknown local unit whose reductions are used at all levels. Between towers the units remain independent. This captures a genuine marked overlap without requiring a global height-bounded scalar.

Use the same named sheet u in Z/d throughout. At level i of tower P let the calibrated character mask be S_(P,i), N_(P,i)=|S_(P,i)|, and D_(P,i)|d the order of the local root of unity modulo the precision ideal. Distinct labels at each individual level are required; labels may recur at different levels. Order the levels by increasing precision, so D divides its successors. For a prime q|d and a tower P form the **multiset** B_(P,q) by pooling the labels from all levels retaining the entire q-power of d. Write T_(P,q) for its total size.

Then the exact minimum fault distance, over different sheet labels with coherently rescaled reports, is

    Δ = min_(primes q|d) Σ_P [T_(P,q) − max_(r mod q) #{j∈B_(P,q): j≡r mod q}].

This gives the exact correction condition e+2t<Δ for e erased reports and t substitutions anywhere in the pool.

## Proof, and what coherence buys

The difference between two admissible scalings is one unit per tower. Raise that relative scaling and the displacement to the same integer power: every matching coordinate still matches, and the scaling still reduces coherently. Some multiple of any nonzero displacement has prime order q, so the minimum is achieved by a prime-order displacement.

For such a displacement, a level that has lost any part of the q-power sees no phase change. In a level where the q-power is retained, any matching report forces the unit at that level to be ζ^(δr) for one residue r mod q. Two matching levels must use exactly the same r, since reduction from the higher one to the lower still separates the q phases there. Thus at most one bucket of the *pooled* mask can agree in the tower. Choosing that bucket's actual root of unity as the coherent unit attains agreement there and at every invisible level. The proof for mixed errors/erasures is the usual two-word argument: the agreeing scale is already fixed on each tower, so split its differing coordinates after removing erased ones. It proves sharpness even if the decoder is nonlinear.

In contrast, free scales let each level independently choose its largest bucket. A chart reading just one character has distance zero when isolated, but can contribute when another level fixes which residue bucket can align. If the lower level killed the q phase entirely, its data cannot do this for q; compatibility does not restore a truly invisible digit.

## Exact optimum with prescribed numbers of labels

For any fixed N_(P,i)≤d the optimum is

    min_(primes q|d) Σ_P floor((q−1) T_(P,q)/q).

Pigeonhole bounds the distance by this expression. To attain it, in each tower take consecutive intervals of lengths N_(P,1), N_(P,2), … along one running integer clock and reduce their labels mod d. In any one level the labels are distinct. For each q its visible levels form a suffix, so their pooled labels form one consecutive interval mod d and are as evenly distributed mod q as possible. This single construction reaches all prime bounds simultaneously; it does not rotate each prime's register independently. I checked the distance formula against direct displacement and scaling-bucket enumeration on 2,175 finite test banks.

On a full-order 21-clock, put character 0 at the earlier precision and characters 1,2,3,4 at the next. With one frame the distance is 3, so one substitution is correctable. With unrelated frames the same five reports have distance 2; in fact no choice of labels with that 1+4 allocation can correct one substitution. The improvement uses only the overlap equality, not a new reading. The union mask is realized in the [marked cyclic geometric sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/612409d8ad998c816536db562619a95ed3e2eca3/sources/project04-marked-cyclic-covers-any-character-mask-one-step-lag.md), conditional at specialization on the calibrated nonzero entries staying units.

This is an exact local gluing result for one common phase lift and several different precisions. It does not identify global integral frames across places or deduce bounds on their arithmetic height.
