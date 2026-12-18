# A sharp negative-Walsh bound improves the automatic all-prime lift

The [all-rank slack method, 29114c31](https://github.com/eliottcassidy2000/abstract-structures/blob/29114c31f5b5dd55a0ac9a88c2c26760466c6095/abstract-concepts/robust-integral-lattice-all-rank-griesmer-via-simplex-gap.md) proves that a binary bank of margin m and total slack B automatically works over every prime if m≥3B. We improve that sufficient condition to

    5m ≥ 9B.

In rank six this lowers the uniform cutoff for **every literal Boolean optimum** from 386 to **226**. The Gauss existence cutoff for specially chosen banks is a different, much lower threshold. The following inequality is sharp as a bound on a single Walsh coefficient, but we do not claim the resulting cutoff is necessary for integer banks.

## The negative Fourier inequality

For an odd prime or any field of odd characteristic, a nonzero coefficient vector a in dimension d defines its zero set Z={v∈{0,1}^d : a·v=0}. Put M=2^(d−1). For each nonzero binary u let

    W(u)=sum_{v∈Z} (-1)^(u·v).

If the trace is a coordinate-zero or coordinate-equality test it is binary-visible and needs no comparison. For all other cases,

    -5 W(u) ≤ 9(M−|Z|).     (1)

The constant 9/5 is exact: use five coefficients all equal to 1 in F_3, with u=(1,1,1,1,1). Then Z comprises weight zero and the ten weight-three vectors, so W=−9 and M−|Z|=5. Adding free coordinates preserves the ratio.

## Five active coordinates: proof independent of the characteristic

We first prove a small assertion valid at *every* target t, not just zero. For five nonzero coefficients and any nonzero binary parity mask, if C counts Boolean points at target t and D is their signed parity sum, then

    C≤11 and 5|D|≤9(16−C).     (2)

For three nonzero coefficients the maximum target multiplicity is three: split off the first coordinate, and the other pair has either four distinct sums or a three-point support with multiplicities (1,2,1). For four nonzero coefficients the maximum is six, and at most one target can attain six. To see the equality case, split into two pairs. If either pair has four distinct sums, their convolution is at most four. Otherwise each pair has three sums with multiplicities 1,2,1; obtaining six requires the two peaks to align and both other terms to pair. Thus the two pair steps agree up to sign and all four coefficients equal a common nonzero value up to sign. The unique six-site fiber, after complementing coordinates for negative signs, consists of the six weight-two words. This remains true in characteristic three.

Now split the five coordinates on any marked parity-mask coordinate. Its two target values for the remaining four coordinates are distinct, so their counts sum to at most 6+5=11. If C≤10 the trivial bound |D|≤C implies (2). For C=11, one branch is the six-site fiber and the other has five sites. Suppose all eleven signs coincide. On the six weight-two words, a constant parity requires its four mask entries to be all zero or all one: swapping any member of a pair for a different member tests equality of the two mask bits. With all zero, the two branches have opposite sign from the split coordinate. With all one, the five-site branch cannot have constant parity. Indeed it exists only in characteristic three, where it consists of weights 0 and 3, or weights 1 and 4, hence has both parities. Either case contradicts eleven equal signs. Thus |D|≤9 when C=11, proving (2).

For a form with k≥5 active coordinates, if u marks an inactive coordinate then W=0 by cancellation. Otherwise select five active coordinates including one marked by u; fix the others arbitrarily. Apply (2) at the resulting target (outside mask bits can only reverse the sign). Sum over all outside assignments to obtain (1).

For k≤4 use the homogeneous target, hence the all-zero word contributes a positive sign. For k=2, excluding binary-visible traces leaves only the zero point. For k=3, C≤3, so −D≤C−2≤1 and 4−C≥1. For k=4, if C≤5 then −D≤C−2≤3 and 8−C≥3. If C=6, after complementing negative coefficients it is the weight-two fiber described above. A four-bit parity mask on weight-two words has signed sum of magnitude 6 only for constant masks, and otherwise magnitude 0 or 2. Constant sign must be positive in the original homogeneous fiber because zero belongs to it. Hence −D≤2 and 8−C=2. All cases establish (1), by multiplying by 2 per inactive free coordinate. This proves the claim without checking finitely many prime fields in place of the general argument.

As a separate finite validation, enumerating nonzero coefficient magnitudes up to sign over p=3,5,7,11,13, all masks in sizes 2..5, and all five-coordinate targets (or all lower-degree targets translated by a point in their fiber to make them homogeneous) gives 4,763,607 checks.

## Apply to an arbitrary binary multiplicity bank

Let x_v be multiplicities of nonzero v∈F_2^d, let H_(u,v)=1_(u·v=1), and s=Hx−m1≥0. The precise total slack is B=sum s=M sum x−(2M−1)m. From H^(-1)=(2H−J)/M, with h=2M−|Z| one obtains the odd-prime retained count

    C_a = hm/M + (1/M) sum_{u≠0} s_u W(u).

For a binary-visible zero trace C_a≥m by the original binary margin. Otherwise use (1):

    C_a−m ≥ ((h−M)/M) (m−9B/5).

Consequently 5m≥9B suffices simultaneously at every prime. The five-active example shows that the uniform coefficient factor cannot be improved without exploiting the distribution or integrality of the slack bank (or additional structure).

## Explicit rank cutoffs

At exact binary Griesmer length G_d(m), write m=LM−v with 0≤v<M. Then B=M popcount(v)−v. In rank six the largest m failing 5m≥9B is 225 (v=31), and the condition holds at every m≥226. The corresponding binary lengths are attainable by the existing cube construction; thus these are automatic lifts of *all* optima, not just chosen ones. For ranks 5 through 12 the resulting cutoffs are respectively

    82,226,578,1282,3074,7170,16386,36866.

In general for d≥5 this simple residue test yields floor(9(d−2)/5)·M+2: v=M−1 has B=(d−2)M+1 and m≡1 mod M, giving the largest failing m at floor(9(d−2)/5)·M+1. For v<M−1 with popcount(v)=d−2, one has v≥M/2−1 and B≤(d−5/2)M+1; if popcount(v) is smaller the bound only decreases. The threshold for these cases is below the last failing value for v=M−1 (use the fact that the fractional part of 9(d−2)/5 is at most 4/5 and M≥16). In our range the Griesmer length is attained by the known large-margin construction. This is the sharp *cutoff of this inequality*, not the sharp onset of automatic actual lift.

## Archive bridges

- [Early exact tournament Walsh amplitudes](https://github.com/eliottcassidy2000/math/commit/701ae3239f13ae5e7da946f6559928ea02bb4122) distinguish the number of path components at a fixed degree; the amplitude changes by a power of two. Here the negative coefficient, not an unsigned maximum, determines the loss in the lattice comparison.
- [Lonely Runner gap-contraction route audit](https://github.com/eliottcassidy2000/math/commit/1a84bc6f8835fc16067fde8a2017832a2547f7c4) found 164 failures in 386 tested contractions of an empty-window functional. A global extremum and a local monotone route are different claims; likewise the new sufficient cutoff does not classify every bank below it. This is an unrelated occurrence of the old cutoff 386.
- [Berggren Gaussian collision torsor](https://github.com/eliottcassidy2000/math/commit/5e43ad0d8f6faf76b630096152f4d5bee7a324a2) marks prime-XOR choices in equal-hypotenuse families (and distinguishes edge colors from canonical tournament directions). The five-active proof similarly keeps the actual parity mask on a homogeneous fiber rather than just its cardinality.

This is an exact local integral redundancy result. It makes no claim about the original shtuka height, simultaneous Witt gates or global Frobenius descent.
