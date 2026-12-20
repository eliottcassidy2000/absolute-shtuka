# Three translation reports do not determine joint radial repair

In the pinned radial Witt point model of [Heraclitus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md), the three separate repair costs determine the jointly optimal repair once one extra count is kept: the number of binary squares with zero four-corner XOR. Over F32 that count is always 76 on the admissible radial family, but over F128 moving just two Frobenius-orbit labels preserves all three separate costs and changes joint cost by 105.

## Exact identity

Let q=2^m, m odd, B=F₂². On a coset x+B let z_d=P(x+d)+d for d in B. The number of matches of the best translation-equivariant repair is the maximum multiplicity M of these four corrected labels. Write E for their number of equal unordered pairs, and J for the indicator that XOR_d z_d=0. The five multiplicity partitions 4, 31, 22, 211, 1111 give respectively (E,J)=(6,1),(3,0),(2,1),(1,0),(0,1). For 211 the singleton labels differ, and for 1111 all four elements of B appear. In particular the inequality used in [Erdős's two-translation bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md) has the exact remainder:

    2M = 3+E−J.

The count Z=ΣJ is independent of the coset representative: translating all corrected labels by the same vector does not change their XOR. Also XOR_d z_d=XOR_d P(x+d). Let D_e be optimal one-direction cost for this P and D_joint be optimal simultaneous cost. Each matching class contributes q²/2−D_e to ΣE. Therefore

    D_joint = (D_1+D_2+D_3)/2 − q²/8 + Z/2.

For odd m the optimal repair can preserve Frobenius and the pins, by the orbitwise majority argument in the cited proof. When m is odd prime the only Frobenius-fixed binary square is B: a fixed coset would give x²+x in B coordinatewise; trace from F_q to F₂ sends each binary coordinate to itself, but sends every Artin–Schreier difference to zero. Thus the zero-syndrome count is 1 mod m, and each nonzero syndrome count is 0 mod m.

A useful spectral form uses f_χ(v)=(-1)^{χ(P(v))} for the three nonzero binary characters. Then Z=(q²/4+Σ_χ C_χ)/4 where C_χ sums the product of f_χ at the four corners of every coset. This removes the histogram-only part of the optimizing problem: writing N_a for the direction counts, ΣE=3+Σ_{a<b}N_aN_b−3N_0, so the remaining correction is a signed fourth-order correlation, not any of the three pair counts.

## Two exact finite comparisons

At F32, all 480 admissible colorings give the same full XOR histogram (76,60,60,60); the separate-direction counts then suffice at this size.

At F128 take F₂[t]/(t⁷+t+1), encoding t by 2. The polynomial has no divisor of degree 1, 2, or 3 by binary polynomial division, hence is irreducible. In increasing order of least representatives, the nonbinary Frobenius slope orbits start at 2,3,8,9,10,11,12,13,14,15,24,25,26,27,28,29,30,31. Pin slopes zero, infinity and one to labels 1,2,3; pin the origin to zero. The two free-orbit color words are:

    2 2 0 2 2 1 1 1 3 2 2 0 0 0 3 3 2 0
    2 2 2 0 2 1 1 1 3 2 2 0 0 0 3 3 2 0

They swap the colors at slopes 8 and 9, with direction counts (35,22,50,22), hence both full indicator degrees at most 127 by the parity test. The three successful-pair counts are (1836,2200,1836) for both. The XOR histograms are (862,1078,1050,1106) and (1072,1120,840,1064), respectively. Thus the optimal simultaneous costs are 7735 and 7840. This witnesses insufficiency of the three reports, not a global optimum over admissible F128 colorings.

Reproduction in either field: use multiplication by shift-and-XOR with reduction polynomial 37 or 131 in the binary encoding. Starting with seen={0,1}, repeatedly square the least unseen slope to enumerate each orbit. At F32 enumerate all 4^6 assignments retaining exactly those with all four orbit multiplicities odd. At F128 use the two words above. For each even integer x,y from 0 to q−2, evaluate P at (x XOR (d&1), y XOR (d>>1)) for d=0,1,2,3 using the slope y/x, with the infinity/origin exceptions. XOR the four outputs for the histogram; XOR each output with d to count corrected equal pairs by the index XOR and subtract maximum multiplicities from q² for an independent repair check. These are finite character and point-repair results, not an integral descent claim.
