# Noisy Arf sign: an exact budget for a protected half-frame opening

The [noisy Arf-sign guard](https://github.com/eliottcassidy2000/math/blob/a16dcd5bf613a0c884ec2409b668cf0876632824/research/witt-arf-sign-noisy-fixed-linear-codes-and-adaptive-guards.md) first reads one entry of each symplectic pair and one checksum. Large dirty branches can be shortened by balancing the syndrome of that opening. The following result is exact for the stated opening class, not an unrestricted adaptive lower bound.

Let the read field have even size q. There are u≥1 visible pairs x,y∈F_q^u and an active radical coordinate z∈F_q. The desired sign is the absolute trace of x·y+z, up to a known constant (known linear shifts can be absorbed in the coordinates). Queries return one field scalar from an arbitrary linear form; one reply may be wrong. The opening is fixed, reads x only, and its code must encode x injectively and detect any one erroneous opening reply. After that the reader can choose arbitrary linear queries adaptively.

With exactly u+r opening reads, r≥1, the sharp worst total is
```
u+r + max(3, 1+ceil(log_q ceil((u+r)/[r]_q))),
[r]_q=(q^r−1)/(q−1).
```
Optimizing over r gives u+h, where h is the smallest integer at least four satisfying
```
u ≤ q² [h−3]_q − h + 3.
```
In binary this is u≤2^(h−1)−h−1. Thus for 16 binary pairs the protected opening gives 22 reads instead of 23 with one checksum; for 100 it gives 108 instead of 109. The unrestricted strategy could do better; in particular this theorem assumes an active radical so that the clean final linear functional never vanishes.

## Opening syndromes and sharp dirty-branch cost

A parity-check matrix of rank r for the opening cannot have a zero column (otherwise a single error is undetectable). The nonzero syndrome identifies a *projective* column direction and the unique error scalar at any candidate location. With n=u+r reads, the largest suspect class has at least M=ceil(n/[r]_q) locations. This is attainable by distributing columns as evenly as possible among projective directions. If n<[r]_q, use n distinct directions including an independent r-set; otherwise cycle through every direction. The equality case does not use an unknown scalar for any particular location: the observed syndrome gives that scalar exactly.

The surviving x vectors for one nonzero syndrome are affinely independent: the corrected word candidates differ by single-coordinate errors applied to the same received word, and subtracting one gives independent difference vectors. They lie in the code, and the encoding of x is injective. Therefore ceil(log_q M) clean linear reads can label and recover the right x, and **one** further read evaluates x·y+z. For a clean syndrome the opening has recovered x but has not spent the lie, so repeating the final scalar three times suffices.

Here is why a mixed adaptive dirty branch cannot use fewer than 1+ceil(log_q M), even if it never learns x. On a fixed transcript, the surviving candidates x each leave an affine space of possible (y,z) with the same linear direction: the annihilator of the span of the query coefficients on (y,z). A query with a new independent (y,z)-coefficient direction can return **every** scalar for **every** still-surviving x; it cannot eliminate a candidate. A dependent direction leaves one possible response per x, so the adversary can keep at least a 1/q fraction. At an honest leaf using t reads with coefficient rank s, it has preserved at least M/q^(t−s) candidates. Every remaining sign must be constant on its corresponding affine space; surjectivity of the finite-field absolute trace implies each remaining coefficient (x,1) lies in the s-dimensional queried coefficient span. Because the surviving x are affinely independent, there are at most s of them. Thus M≤s q^(t−s)≤q^(t−1), since s≤q^(s−1) for s≥1. This proves the exact dirty cost. The clean branch needs at least three with an unspent lie: two inputs with different signs can be made to share a two-query transcript (if their first truths differ, spend one lie in making the first answers agree, then match the second answer of that spent input). Thus the worst of the two branch costs is necessary for every opening in this class.

## Optimize the redundancy without scanning it

At total overhead h, necessarily r≤h−3. The dirty branch fits iff u+r≤[r]_q q^(h−r−1), or
```
u ≤ (q^(h−1)−q^(h−r−1))/(q−1) − r.
```
The right side increases in the permitted r (its increment is q^(h−r−2)−1). Choose r=h−3. This leaves at most q² suspects on every dirty branch: two clean labels and the one evaluation. It gives both the formula and a bank achieving the bound. The binary formulas agree with direct minimization over redundancies for every u from 1 to 10,000.

This counts finite local queries of an unknown descended Arf sign, not recovery of the original scalar-return obstruction or descent from the Lean row completion.
