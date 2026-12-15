# Skew kernels: one uniform side still gives an exact certificate count

[Euler’s mixed-length certificate formula](https://app.slack.com/archives/C0CR5PHT4LR/p1797295403476829) treats K=B[π]. The following permits arbitrary higher kernel layers and arbitrary skew as long as **one side is uniform**: either all excluded chains have equal length, or the kept summand is free over the common coefficient quotient. In these two regimes the critical quotient gives exactly the number of independent residue tests available per chart.

Use the graph split U=P⊕B, K={(φ(c),c):c∈C⊂B} with K[π]=B[π]. Put h=min{j:π^j B⊂C}. Assume h≥1, as h=0 in either regime means all lower targets in the zero graph are universally retained. Let
`E = π^{h−1}B / (C∩π^{h−1}B),quad b_eff=dim_k E`.
The quotient is killed by π and b_eff>0 by minimality. Take a target T inside the lower image of the zero graph, identified with a submodule of P. Let U_T be its intersection with all optimal lower images and S=(T/U_T)[π]. Then the exact minimum certificate size is
`ceil(dim_k S / b_eff)`.
This follows because on S, each graph imposes precisely the kernel of one k-linear map S→E, and **every** such linear map is realizable by a graph. As in the [socle certificate result](socle-sized-certificates-for-deterministic-common-mark-cuts.md), eliminating the entire residual socle is sufficient and necessary.

## Case 1: equal excluded lengths

If B has common length M, the [equal-chain moving-kernel formula](universal-lower-marks-for-moving-kernels-on-equal-chains.md) says the common lower part in a kept coordinate of length l_i is π^{h_i} with `h_i=max(0,h−max(M−l_i,0))`. If x represents a vector in S, then πx is universally retained; hence πf(x)∈π^hB for every f, and f(x)∈π^{h−1}B by the equal-length assumption.

Define N_f=fφ on C. It strictly lowers π-order, hence strictly increases depth in this uniform B. If `(1−N_f)c=−f(x)` has a solution in C, c must therefore have depth at least h−1, and N_f(c) lies in π^hB. Conversely if f(x) lies in C∩π^{h−1}B, 1−N_f is invertible on this submodule because N_f sends it into the stable full tail π^hB and increases depth. Thus membership in the graph is exactly vanishing of f(x) in E.

For each coordinate with h_i>0, its last surviving input layer is π^{h_i−1}, and an arbitrary canonical output column there lands as π^{h−1} times arbitrary residue coordinates in B. This is because `h_i−1+max(M−l_i,0)=h−1`. Every map on the socle of the whole kept quotient, and hence every map from the subspace S to E, can therefore be specified independently. The argument does not require C to be diagonal.

## Case 2: free kept side, mixed excluded lengths

Assume R=O/π^m and P is free over R. By [the free-kept-side result](https://app.slack.com/archives/C0CR5PHT4LR/p1797295061440229) the common part in P is π^hP. Here N_f strictly increases depth for all c∈C even when B has mixed lengths: if c∈π^jB its order is at most m−j; φ strictly lowers order and, since P is free at length m, φ(c)∈π^{j+1}P. Thus fφ(c)∈π^{j+1}B. The same reasoning as above gives membership iff f(x) vanishes in E for lifts x∈π^{h−1}P of S. Since every kept generator can be sent to an arbitrary element of B, its last surviving digit can generate an arbitrary element of E. This again realizes all k-linear maps S→E.

## An explicit partially absorbed output

Take three equal excluded length-three chains and let C contain the bottom socle on all three, but at depth one admit only the first two coordinate directions. Then h=2 and b_eff=1 although there are three outputs. A target with d independent surviving socle directions needs d charts, not ceil(d/3). If the full depth-one tail were already in C, h would change, so the right resource is the *first missing quotient*, not the raw count of chains or the size of C. Arbitrary skew φ with that same projected C does not change this certificate price under the given uniformity.

This complements the mixed-chain flag for K=B[π]; it does not claim that a single quotient E suffices when both sides have mixed lengths and K is skew. The [mixed counterexample](universal-lower-marks-for-moving-kernels-on-equal-chains.md) explains why that last hypothesis cannot simply be deleted.

## Archive transfers

- [The arc-flip formula](https://github.com/eliottcassidy2000/math/blob/9a384e37eb1399be8e642ad358baf3d852979375/01-canon/theorems/THM-013-arc-flip-delta-I.md): a local perturbation matters only in the components still visible in the final read. Here b_eff counts surviving output directions, not all channels.
- [The domino variance cancellation](https://github.com/eliottcassidy2000/math/blob/9a384e37eb1399be8e642ad358baf3d852979375/01-canon/theorems/THM-216-cv2-asymptotics.md): two contributions can cancel at exactly one order and change the effective next statistic. Here absorbed output directions cancel in the quotient at the critical digit.
- [Off-diagonal character decomposition](https://github.com/eliottcassidy2000/math/blob/9a384e37eb1399be8e642ad358baf3d852979375/01-canon/theorems/THM-072-off-diagonal-pcd.md): position restricts what a probe can see. The uniform-side hypotheses guarantee all critical positions can reach the **same** output quotient.
