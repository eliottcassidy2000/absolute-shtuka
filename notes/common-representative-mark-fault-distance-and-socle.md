# Exact fault distance of several marks on one transported ring representative

Following the [minimal ring lift for a transported digit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f1df9a438781420bd75c60c9141fba457c03118/notes/minimal-ring-lift-for-the-paired-middle-digit.md) and [Euler's common-representative overlap](https://app.slack.com/archives/C0CR5PHT4LR/p1797297228735199), trust the chart (xmod qR). Moving its representative by qh changes mark j by a_j h mod I_j. Write H_j=(I_j:a_j), H=∩H_j. Assume the ideals have finite index and the mark bank is finite. With the chart fixed each output is a translated copy of R/H_j, so the common representative offset is encoded by
```
R/H → ∏_j R/H_j,    h ↦ (h mod H_j)_j .
```
This is a code in mark positions, not in the digits inside each mark, and not a claim that the released comparison transports these representatives.

## Dedekind case: the weakest top digit is the distance

Factor H_j as ∏_p p^(e_(j,p)), and let e_p=max_j e_(j,p). A target need not retain the whole lift: suppose it only asks for h modulo J=∏_p p^(b_p), where 0≤b_p≤e_p. For a nonconstant target the minimum Hamming distance over pairs giving **different target values** is exactly
```
d_J = min_{p:b_p>0} #{j: e_(j,p)≥b_p}.
```
In particular, full recovery has distance min over active p of the multiplicity of the deepest mark at p.

Proof. For a difference h nonzero modulo J, pick p at which v_p(h)<b_p. Every mark reaching b_p is then different. Conversely localize h by CRT: impose valuation exactly b_p−1 at the chosen p modulo p^(e_p), and set h=0 modulo every other prime power in H. It has exactly the advertised support. Positive weights on mark positions work unchanged: replace count by sum of weights. Standard disjoint-ball reasoning shows exact correction of W unflagged corrupted marks and E flagged erasures iff 2W+E<d_J: two candidate mark words of differing targets can be made to agree on a received word by erasing E of their discrepant positions and splitting the remainder between their two error sets, precisely when their distance is ≤2W+E. Decoding may ignore any differences that agree on the target.

Storage or Shannon dependence alone does not determine this distance. For one prime, depth lists (3,2,2) and (3,3,1) have the same joint register exponent 3 and the same sum of individual exponents 7, but full distances 1 and 2. At requested depth only 2, their distances are 3 and 2, respectively. In particular the ranking can reverse when the application cares about an earlier layer. This is a concrete distinction between storing, balancing, and repairing one transported representative.

## Finite rings: use simple socle directions for full recovery

For any finite nonzero commutative ring A=R/H, let K_j=H_j/H. For full recovery the exact weighted distance is the minimum, over simple A-submodules L of A, of the total weight of the marks whose K_j do **not** contain L. A submodule here is an ideal. Indeed for any nonzero word difference h, the nonzero ideal Ah contains a simple L by finiteness. Wherever h was killed, its whole ideal and L are killed. Conversely any nonzero element of L generates it, and survives exactly the stated positions. This is a statement about full recovery, not arbitrary shallow targets: a simple submodule may already be invisible to a shallow target.

For example take A=F₂[x,y]/(x,y)² and K_j the three lines (x), (y), (x+y) in its socle. They intersect in zero. Each nonzero socle direction is missed by exactly its own mark and seen by the other two, giving exact distance 2; any two of those marks still identify A but have distance 1. The issue is the **named configuration inside** the residue sector, not three copies of a scalar depth counter.

This combines three retained-data tests: the [lattice reduction calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ac8bcd3c1f5fc97a900daf2a715b228628d0040/notes/finite-lattice-adelic-degree-and-intersection-obstruction.md) distinguishes an integral lift from its finite reduction, the [raw/returned CRT comparison](https://github.com/eliottcassidy2000/math/blob/d29e6e472be40a87aec3c9327f268e5741fde793/research/selfridge_fermat_crt_clock_exact_fault_budgets_20261215.md) names the fault position, and the [paired-label support test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d3de18e0b9689ff0cb5ba40557c87ec1906ba98/notes/released-auxiliary-label-fresh-support-and-pair-balancing.md) separates joint dependence from marginal uniformity. None identifies the source's metric or supplies a common ring representative where the source has not provided one.
