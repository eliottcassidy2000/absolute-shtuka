# Phase-calibration graphs when the links are themselves readings

In the [hard-link calibration graph](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09cef7458aa4ba2ce4797f27276208bc34d4a6a9/sources/project04-phase-calibration-graph-exact-distance.md), an edge constrains two unknown frames to agree at a specified precision. Instead let some edges report the difference of their frames and be corruptible like ordinary sheet reports. Retain all chart labels and edge names. This is the finite phase model with known visible orders and a known reference for the base values.

A chart i of order D_i|d reports u·j+a_i modulo D_i at label j, where u is the unknown sheet modulo d. A soft edge (i,k,c) reports a_i−a_k mod c, with c|gcd(D_i,D_k). Hard edges may also constrain differences as before. Count chart and soft-edge readings together for adversarial errors and known erasures.

## Exact distance with soft links

For each prime q^v exactly dividing d, take the active charts whose visible order contains q^v. Keep only edges at full q^v precision. For a chart i let n_i be its number of labels and n_(i,b) its label count in bucket b mod q. Then the exact distance between sheets, after minimizing over their unknown frames, is
```
min over q|d of min over colors b_i∈F_q of
     sum over active i (n_i − n_(i,b_i))
   + number of full-precision soft edges with b_i≠b_k.
```
The inner minimum requires equality across all full-precision hard edges. Soft edges at smaller precision do not contribute at this primary prime. In particular the graph with only hard edges reduces to the component formula; a soft edge charges one disagreement rather than enforcing coherent merging. The formula also allows nonnegative integral multiplicities on soft readings by counting each parallel edge separately.

For the reduction, consider a pair of words on distinct sheets and their frame differences. Multiply the differences (both sheet and frames) by an integer taking the sheet difference to prime order q. A pair of readings already equal stays equal, including a soft calibration reading. Hard equality is preserved; hard nonzero offsets cancel on taking differences first. Hence the smallest possible distance is attained at prime-order displacement.

At that displacement, every inactive chart can use frame difference 0, and every off-q coordinate can use zero. On an active chart, if a frame's q-primary part is a multiple of q^(v−1), it may match exactly the read bucket corresponding to that multiple. There remains a minor point: arbitrary frames might choose a value outside that q-element subgroup. Contract all full-precision hard components first. Such an outside value matches no chart label in its component. Send every outside value to one fixed bucket while leaving the q subgroup unchanged. This cannot destroy a chart match or increase the number of disagreeing full soft edges, since equal old values still have equal images. After this replacement drop all lower coordinates; lower-precision q-edges now see zero. Thus an optimizer is represented by the displayed colors. Conversely lift any permitted coloring to that subgroup and set other parts of the frame differences to zero. The formula counts its disagreements exactly.

As for any Hamming separation between sets of words, e erasures and t arbitrary substitutions among the total readings permit unique sheet recovery iff e+2t is smaller than that distance. Unknown frames need not themselves be recovered. For q=2 the stated optimization is a weighted source–sink cut, with the two label deficits as vertex costs and the soft-edge unit cost upon separation.

## Sharp binary budget when the calibration links can be placed

Consider binary sheets and all charts of order two, with fixed n_i∈{0,1,2} distinct chart labels and allowance of at most E soft links, no hard ones. Let F=∑floor(n_i/2) and let o be the number of odd n_i. If the chart labels and placement of the links are both free, the exact optimal distance is
```
F + min(E, floor(o/2)).
```
Indeed making each chart match its own preferred bucket costs F disagreements on chart readings and at most E on edges. Using one constant color across all charts instead costs at most floor(∑n_i/2)=F+floor(o/2), with no soft-edge disagreements. For attainment connect min(E,floor(o/2)) disjoint pairs of odd charts, and give the endpoints of each pair opposite labels. Each pair then costs one: either break the link or forgo one chart match. Even charts already contribute their fixed F. The construction works with no redundant calibration edges. This matches the hard-link optimum at the same edge budget in this design setting, although the two models need not agree on a fixed network.

For example take six one-slot binary charts: three on each side of a single bridge, with edges forming a triangle on either side. Label one side 0 and the other 1. In the hard model the connected network has distance three. In the soft model set the two sides to their preferred colors and pay only the bridge, so the exact distance is one. This is not a lost visible digit: it is a one-report cut.

## Archive checks

- [Clock slit versus split erasure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/clock-seam-slit-versus-split-erasure.md): which comparison is severed matters. Here a bridge is a single soft disagreement even if its two shores have many reads.
- [Pascal parity quotas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fault-tolerant-parity-guards-paired-pascal-fold.md): enough surviving mismatch positions, not merely a nonzero contrast, is the relevant certificate under adversarial reports.
- [Coherent precision towers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/45b14205babbe566e8df0df584f64d40b60a44af/sources/project04-coherent-cyclic-tower-optimal-fault-distance.md): higher precision recovers visible digits and calibration couples readable ones. Making a link noisy changes only the second operation.

No actual number-field unit comparisons are asserted to furnish these soft-link readings; nor does the finite decoder construct an integral global comparison.
