# Rational-address prime banks: exact error–erasure distance

The [two-denominator collision result](./witt-cross-auxiliary-prime-rational-address-bound.md) concerns faithful readout of one marked rational address, not transport of a missing coordinate. The [original interface as mapped by the reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/UniformTransfer.lean#L27-L52) is local at the final prime for a chosen auxiliary denominator. A bank of final prime reads, and errors in those returns, are added here as a reconstruction test.

Fix coprime u,v≥2 and integer A≥1. Let C be the union of fractions with denominator u or v and absolute value at most A, with duplicate rational values identified. Use n pairwise coprime prime powers m_i individually coprime to uv, receiving one symbol per selected prime. For a subset I let M=∏ m_i over I and let b(M) be the least nonnegative residue of −u⁻¹M mod v. Call I colliding when

    M ≤ 2A max(u,v)  or  M ≤ u(2Av−b(M)).

Then the minimum number of differing symbols over distinct addresses is

    d = n − max{|I| : I is colliding}.

The exact worst-case correction guarantee for e bad returns and s known erased returns is 2e+s<d. The guarantee concerns the marked address only, not any unchecked coefficient or shear.

Proof: by CRT, agreement on subset I is one equality modulo M. A same-denominator contrast exists iff M≤2A max(u,v). In the mixed case consider the positive cross-difference u y−v z. If it is an integer multiple tM with t≥2 then M≤Auv; for such M the interval [M/u−Av,Av] has length at least Av≥v and contains an integer y with y≡u⁻¹M mod v. Thus any mixed collision implies one at cross-difference M. The largest feasible numerator in its congruence class is Av−b(M), yielding the stated test. A codeword agrees on a subset iff two different addresses pass the corresponding test. After s erasures their disagreement can fall by at most s. If it is larger than 2e, two words cannot both lie within e changes. If d≤2e+s, erase up to s disagreements from a closest pair and split those left between the two words to construct an ambiguous return.

## A short product screen is valid, but sorting alone is not exact

All products up to Auv collide. None above 2Auv−u−v collide, by the original sharp cutoff. Between these two thresholds the modular inverse matters. The smallest product of a given cardinality can be good while another product of equal cardinality is bad:

- A=1, u=3, v=13; read at {2,29,31}. The smallest pair product 58 is good (the mixed numerator interval [19/3,13] has no y≡2 mod13). The next product 62 is bad: 12/13 and −2/3 have cross-difference 62. Hence d=1, even though the smallest pair is injective.
- For denominators 8 and 9 at unit radius, the bank {5,7,11,13,127} has d=3: 35 collides, and every triple product exceeds 127. It corrects one wrong return or up to two erasures, but not both one error and one erasure in the worst case.
- Replacing it by {11,13,17,19,127} gives d=4: every pair product exceeds 127, yet the singleton 127 collides. One wrong return plus one erasure is now guaranteed.

All examples independently replayed by enumerating positive numerator contrasts through 2Auv. For selected prime powers, the bank formula counts faults to whole returned symbols, not faults in a common raw digit reused by multiple symbols. One exact decoder enumerates the finite address box, ignoring erased symbols, and tests the received Hamming ball; the same modular inverse can prune subsets in the intermediate product band.

## Archive route and next test

[Prime-depth connectivity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/prime-depth-connectivity-glues-rounded-native-moduli.md) checks whether multiple integral residues can be glued. Here CRT instead compresses a fixed subset of measurements of a single rational address, and height decides whether the compression separates two addresses. The [translation card](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/released-measured-shear-and-canonical-carry.md) gives a separate operation: retaining a canonical lift to compose a shear. Repairing returned addresses does not reconstruct that missing carry. The [absolute-shtuka problem card](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) asks that read injectivity, section lift, and local different be reported separately; d sharpens only the first. Next test: determine which moduli and numerator bounds can actually coexist in the original selector, rather than borrowing independent reads from this larger bank model.
