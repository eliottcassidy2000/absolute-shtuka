# Shortest fault-tolerant octad banks for Golay cut signatures

The [Golay cut construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ab415fd9d633496c43fe9fc1b776721908ada7c/sources/golay-partial-projector-signatures-padding.md) needs twelve eight-cut reports with no errors. The new exact minima are **13** with one known erasure, **17** with one unknown wrong report (or two known erasures), and **18** with both one unknown wrong report and one known erasure. All these banks are fixed, not adaptive. Here the report is the inferred parity bit from a valid octad histogram; an invalid histogram can instead be treated as a known erasure. As in the [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), the choices of retained marks are part of the comparison.

Each set of at most eight cuts reads at most one binary bit: it contains at most one nonzero dual word. For an octad the histogram reads the parity against that word and nothing else. On the 4096 cosets, any bank of m such reports is therefore a binary code of length m and size 4096 if it is injective. The conditions above are precisely minimum distances 2, 3, and 4, respectively. Distance 2 requires m at least 13 by puncturing one coordinate. For distance 3, disjoint radius-one balls require 4096(m+1) at most 2^m, impossible at m=16 and at every smaller m. Distance 4 requires m at least 18 by puncturing one coordinate and applying the distance-3 bound.

Here are attaining banks in the original note's 24-bit hexadecimal convention.

**13 octads (distance 2):**
```
0ab418 03e4a0 814345 055a0c 405269 0b4648 e41112 889641 2934c0 007c94 015683 d48034 564460
```

**18 octads (distance 4):**
```
162843 486a18 16f004 0168c9 08a2e8 a420ca 907a01 730680 c0241e 0063b1 8c2138 10d431 266122 03611c e09821 0680e6 0a8a52 930438
```

Dropping the final octad of the second bank gives distance 3 and the optimal 17. In both displayed banks the final octad is the XOR of the preceding ones; the transmitted code is even. The 18-coordinate bank is a parity extension of the 17-coordinate one using another valid octad rather than an unrestricted parity query.

## Replay

1. Enumerate the 4096 XOR sums of the twelve basis masks in the source note. Store with each sum the 12-bit input mask that produced it (its basis-coordinate label).
2. Check that each displayed report mask is in that table with Hamming weight eight.
3. For each nonzero 12-bit message u, form all report bits as parity(u AND label), then count ones. A coset gives an arbitrary linear functional on the 12-dimensional dual, so these are exactly all nonzero differences of reports. Their minimum weights are 2 and 4 for the displayed banks, and 3 after the stated puncture. The three full scans check 12,285 difference words.

These are sharp report-read costs for the toy commuting Golay cuts. They do not turn the actual Witt membership tests into commuting projectors or price the height of an integral comparison.
