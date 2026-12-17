# The optimal six-read geometric quartet needs only ten extra bits

For the roots 1,g,g²,g³, with g odd, g>1 and g≡1 mod 4, put L=t+D for clean coefficient precision mod 2^t. At the [two-extra-bit frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90e9ce0c78b3adf6b3024841845aea39c0546eab/sources/project03-geometric-four-root-two-extra-bit-noise-frontier.md), six reads are necessary and sufficient for one wrong reply or two erasures. With unequal precision, the exact optimal profile is **four reads at L+2 and two at L+1**. This holds for every six-time bank that works with per-read cap L+2. Times 0,...,5 work with the corresponding extra precision vector (2,2,1,1,2,2). In particular the two middle positions can lose a digit simultaneously.

For one erasure, the optimal five-read bank at cap L+2 instead takes two reads at L+2, one at L+1, and two at L. Thus the two heterogeneous totals, beyond L per read, are exactly ten and five. These are sharp at the given read counts and cap, not a cost tradeoff over unrestricted read counts.

## Inverse-column criterion

After a worst-case erasure in either case, four distinct times remain. In the transposed chart a reading at n is polynomial evaluation at g^n. Its Lagrange inverse column is the coefficient vector of a monic numerator divided by ∏_(j≠i)(g^(n_i)−g^(n_j)). Thus the minimal precision on this time in this particular survivor is exactly
```
L + Σ_(j≠i) v_2(n_i−n_j) − 1.
```
Sufficiency is columnwise divisibility. For necessity, suppress all other evaluations and use the Lagrange polynomial normalized to its monic numerator times 2^(t−1). This changes a coefficient modulo 2^t while being invisible at the read if its precision drops one digit below the formula. The exact row valuation follows from v_2(g^a−g^b)=v_2(g−1)+v_2(a−b). Maximizing over survivors gives simultaneous coordinatewise necessary and sufficient bounds. The mixed-alphabet distance implication is unchanged: one wrong reply is equivalent to surviving two erasures.

## Six reads

Each parity must have exactly three times, since deleting two reads must leave both parities. Both triples must occupy three distinct residues mod 8. Inside one such triple, two times share a mod-4 class and have difference of valuation exactly two; the third has distance of valuation one to both. The 3+1 survivor forces extra precision two at each member of the pair and one at the remaining time. Every other survivor is of type 2+2, where within-parity valuation is at most two and the two cross-parity contributions are zero. Those survivors never demand more than one extra bit anywhere. Thus all six lower bounds attained together give the stated profile for every eligible bank.

## Five reads

The parity counts are 3+2, and the triple must again occupy three distinct classes mod 8. It forces the same two-two-one pattern within its parity. The other two times must differ mod 16. Their worst survivor retains both, and its extra digit requirement on either is exactly v_2(their difference)−1. This is minimized at zero by taking different mod-4 classes. Thus times 0,...,4 attain the five-extra-bit total, with extras (2,0,1,0,2).

The [odd p+1 collar](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85671765c9ae7598198be02ce12be41d11e7cd2d/sources/project03-odd-prime-noisy-bank-sharp-heterogeneous-precision-collar.md) likewise prices a named inverse column, but its mechanism is a cancellation of a recurrence replacement denominator, whereas here it is the maximal local neighbor valuation. The [October successor-rook archive](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/charged_recurrence_memory_20261028/ROOKS.md) distinguishes row totals from marked joint incidence: the analogue here is that parity counts certify possibility but do not tell which physical read needs the extra digit. No statement transfers the noisy model directly to the exact Lean verifier.
