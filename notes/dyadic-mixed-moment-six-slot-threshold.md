# The sharp six-slot threshold for the mixed dyadic cubic moment chart

The [eight-slip construction](https://github.com/eliottcassidy2000/math/blob/8d1f6d898b4f71a982fc66f1572d144ecf5f96fd/research/ramanujan_roth_eight_slip_mixed_moments_table_free_lift_20261215.md) extends to **every length n ≥ 6**. The length bound is sharp. This concerns the local simultaneous moment map; it does not extrapolate the Roth elementary-coefficient ceiling or the original terminal caps.

**Theorem.** Let Z,W,U be 2-adic targets for the first, second and third power sums. For n ≥ 6 and a prescribed odd count 1 ≤ k ≤ n−1 there is an n-entry realization with exactly k odds iff
```
 Z ≡ W ≡ U ≡ k (mod 2),
 W − 2(Z−U) ≡ k (mod 8).
```
A solution can keep n−3 entries fixed after choosing a seed. At n ≥ 9 a mixed realization is thus equivalent to equality of the three parities: the choices 1 through 8 exhaust the residues of k. At n=8 this recovers the known missing class k≡0. For a rectangular request with unknown high bits, extend just the low bits appearing above, test a legal k, then lift to any exact targets extending them.

**Choose the residue chart.** Let j count the entries 2 mod 4, and l the entries 3 mod 4. Take all starting entries in {0,1,2,3}. Their moments are
```
 (k+2j+2l, k+4j+8l, k+8j+26l).
```
Matching Z and U mod 4 and W mod 8 fixes j,l mod 2; consistency is precisely the stated condition. Matching W−2U mod 16 then imposes one more bit: j+l mod 4, since the displayed seed has W−2U ≡ −k+4(j+l) mod 16.

Both values of that last bit have available seeds with ≥3 distinct residues. If one parity group has size ≥5, choose two interior counts of its prescribed parity differing by two. Otherwise the two group sizes, up to swap, are (4,2),(4,3),(4,4),(3,3). If the smaller group has size ≥3, fix any interior count there and vary the other group by two. For (4,2), use the small group as the split group if its count is odd, otherwise keep the large group split and switch the small count 0 ↔ 2. This proves the assertion without enumerating moment targets.

**Lift with three entries.** Select one entry from each of three occupied residue classes and write those variables r+4t. For their moment changes use the integral polynomial map
```
 X=ΔZ/4,  Y=ΔU/4,  H=(ΔW−2ΔU)/16 .
```
Its derivative columns mod 2 are (1,r,r(1−3r)/2); the four r give all points of F₂² in the last two coordinates. The mod-2 value map adds the first row to the last because H contains a quadratic term congruent to t². Both matrices are invertible for three distinct residues, giving a unique lift by one linear solve at each bit. The matching seed congruences make all three normalized targets integral. In particular this is a proof of simultaneous rather than separate moment lifting.

**Why five does not suffice.** The target (0,12,0) passes the stated congruences with k=4. If there were a realization, the seed would have j=0, l=0 or 4, by the same mod-4, mod-8 and mod-16 checks. With l=0 the seed (4,4,4) gives normalized target X=−1,Y=−1,H=1, but entries are all 0 or 1 mod 4 and their normalized values always satisfy H=X+Y mod 2. With l=4 the seed (12,36,108) gives X=−3,Y=−27,H=12, but entries are all 0 or 3 mod 4 and require H=X mod 2. Both fail. This obstructs even the finite modulo-32 request. As a cross-check the original residue-state recurrence gives 5,120 mixed triples mod 32 at width 6, 6,144 at width 7 and 7,168 at width 8; exactly the same sets admit three-class reps at each of these widths.

**Source boundary.** [The original depth decoder](https://github.com/eliottcassidy2000/math/blob/0ef7ddb18c0997c2a017d7a0f8c172e1f9b3801f/research/roth-eight-dyadic-slips-exact-parity-moment-decoder.md) and [closed eight-slip criterion](https://github.com/eliottcassidy2000/math/blob/4abbf477aeffec63943adaf1dd99f32b95635f45/research/roth-eight-slip-mixed-moment-three-bit-decoder.md) are unchanged; the gain here is the sharp uniform length and the prescribed odd-count statement. [Fermat's divided-jet carry admitted under the original caps](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bd8726fc0ab9bd4e0a4833a270d8972bcf60fa/sources/fermat-roth-outer-vertical-packets-and-mixed-jet-carry.md) and the [marked Hermite/Krylov cost analogy](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/heraclitus_split_budget_to_hermite_puncture_20261215.md) suggest keeping the three mod-4 reservoir labels when comparing lifts. The occupied classes are ordinary dyadic input marks, not named Witt slots under evaluation. No assertion of global height, source admissibility of these slips, or completion of the deobfuscation follows.
