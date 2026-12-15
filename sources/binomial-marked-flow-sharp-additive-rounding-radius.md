# Sharp rounding on the long-edge witnesses of the binomial flow

[Weil's first-stage binomial flow](https://github.com/eliottcassidy2000/absolute-shtuka/blob/513e5187071132c8efa5da54e1570e136f6b4c0f/notes/weil-first-stage-binomial-flow-marked-cycle.md) gives an actual marked flow block where a floor/ceiling box can miss every integral witness. Nevertheless the long-edge witness bank has an exact dimension-independent additive rounding radius.

Work with (X−1)A=(X^d−1)B, d≥2, and G=(X^d−1)B, on a finite degree cap permitting B=b_0+…+b_{L−1}X^{L−1}, L≥2. Fix an integer evaluation z≥2 and assume the specified evaluation is integrally compatible: q=G(z)/(z^d−1) is an integer. This assumption is necessary and sufficient for an integer solution, since B=q is one such solution. We ask how far an arbitrary real witness with this read must move.

**Sharp B-radius:** There is always an integer witness B* with B*(z)=B(z) and max_j |b_j−b*_j|≤z/2. This radius is attained in the worst case, for every L≥2 and every d≥2.

Proof: the kernel of b ↦Σ_j b_j z^j has basis v_j=z e_j−e_{j+1}, 0≤j≤L−2. Subtract q e_0 and express the difference as Σ α_j v_j. Choose integer t_j from left to right. With δ_j=α_j−t_j and δ_{−1}=0, choose t_j nearest to α_j−δ_{j−1}/z. The coefficient error on index j≤L−2 is zδ_j−δ_{j−1} and has absolute value at most z/2. The recursive bound |δ_j|≤1/2+|δ_{j−1}|/z gives |δ_j|≤z/(2(z−1))≤z/2, bounding the final coefficient error −δ_{L−2}. For sharpness use the real witness (z e_0−e_1)/2 with q=0: the constant coefficient of every integral B* with B*(z)=0 is a multiple of z, at distance at least z/2 from z/2.

**Both witness banks:** A=(1+X+…+X^{d−1})B. The preceding rule simultaneously gives a d z/2 absolute bound on A via its sliding sums. There is another useful trade: choose each t_j nearest to α_j without the correction δ_{j−1}/z. Then the B error is ≤(z+1)/2, but the A error is ≤[d(z−1)+2]/2. Indeed for any length-d consecutive coefficient range a…b (zero-extended outside the bank), the sum of errors is (z−1)Σ_{j=a}^{b−1}δ_j+zδ_b−δ_{a−1}; each |δ_j|≤1/2 gives the bound. These A bounds are upper bounds, not claims of optimal joint radius. Neither grows with the degree cap or the number of translated cycles.

At z=2 the sharp B radius is one even when a distant triangle has marked value 24 and fails exact box rounding. The bounded move is achieved by transferring errors between translated triangles while preserving the actual scalar. This is not a short absolute height bound for arbitrary Witt witnesses; it assumes the indicated graphic binomial block and an integrally compatible scalar.

Replay: checked 11,385 rational input flows with denominator 24, z=2,…,12 and L=2,…,24. Verified the sharp B bound and exact zero evaluation of the error by integer Horner recurrence in each check.
