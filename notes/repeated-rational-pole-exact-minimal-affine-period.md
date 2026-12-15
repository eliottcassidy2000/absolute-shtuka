# Exact minimal affine period of a repeated rational pole

The [rational pole-budget theorem](./rational-marked-pole-budget-eventual-affine-period-20261215.md) gives eventual periodicity after subtracting the slope. For one repeated pole, the least period can be computed directly from carry digits, with **no transient**. It can grow exponentially with the pole slope even at multiplicity two.

Let \(R\) be a mixed-characteristic complete DVR, \(v(\pi)=1\), \(e=v(p)\), \(a\ge1\), and consider the single marked lane
\[
 (1-\pi^{-a}T)^{-m},\qquad m\ge1.
\]
Let \(E_N\) be the minimum scalar valuation clearing its first \(N\) coefficients, \(N\ge1\). For \(m=1\), \(E_N=a(N-1)\), of period one after normalization. For \(M=m-1>0\), let \(P=p^s\) be the least power of \(p\) strictly exceeding \(M\), and \(R_0=P-1-M\). For \(0\le x<P\), let \(c(x)\) count carries at the first \(s\) digits when adding \(x+M\), **including** any carry out of the block. Define
\[
 H=\max\left(0,\left\lceil
     \frac{\max_{R_0<x<P}\{a(x-R_0)-e c(x)\}}{e}
                  \right\rceil\right).
\]
Then the exact minimal eventual period of \(a(N-1)-E_N\) is \(Pp^H\); it is a period from \(N=1\).

## Formula and proof

Write \(j=N-1=Pz+r\), \(0\le r<P\). Define
\[
 A(r)=\min_{0\le x\le\min(r,R_0)}\{a(r-x)+e c(x)\},\qquad
 B(r)=\min_{R_0<x\le r}\{a(r-x)+e c(x)\},
\]
where an empty minimum is \(+\infty\). The exact deficit is
\[
 \boxed{\quad a(N-1)-E_N=\min\{A(r),\,B(r)+e\,v_p(z+1)\}.\quad}
\]
Indeed the coefficient at index \(l\) has valuation \(-al+e\,v_p\binom{l+M}{M}\). By Kummer, if \(l=Pz+x\), its binomial valuation is \(c(x)\) plus \(v_p(z+1)\) when \(x>R_0\), and just \(c(x)\) otherwise. That last term counts how far the carry leaving the block runs through trailing \(p-1\)'s of \(z\). The index \(Pz\) has no carries and supplies deficit \(ar\), so a winning index cannot come from a previous block: every such index costs at least \(a(r+1)\). Minimizing inside the block proves the formula.

On the overflowing tail, \(A(r)=a(r-R_0)\), because \(R_0=P-1-M\) has complementary digits to \(M\) and hence zero carries. The quantity \(A(r)-B(r)\) is nondecreasing over that tail because it is the running maximum of \(a(x-R_0)-e c(x)\). Thus \(H\) is the least nonnegative cap that permits replacing \(v_p(z+1)\) by \(\min(v_p(z+1),H)\) in the entire formula.

**Minimality.** The deficit is zero precisely when the latest index itself has no carry, since every earlier index pays a positive lag. The zero pattern therefore depends only on \(r\) and is the digit box \(r_i+M_i<p\) at all \(s\) positions. It contains zero but excludes \((p-1)p^{s-1}\). Any nontrivial stabilizer of that pattern on the cyclic group of order \(P\) would contain the shift by \(p^{s-1}\) and contradict those two memberships. Any eventual period is therefore a multiple of \(P\). If \(H>0\), take \(r=P-1\), where reaching the cap \(A(r)\) is equivalent to \(v_p(z+1)\ge H\). This singles out exactly one residue class modulo \(p^H\), so the period in the block index must itself be divisible by \(p^H\). The same statements hold arbitrarily far out, proving minimal **eventual** period too.

The maximization for \(H\) need not enumerate a full block. A two-state digit scan from low to high keeps the incoming carry and maximizes the additive score \(a p^i x_i-e\,\epsilon_{i+1}\) per digit. Retain final carry 1, and subtract \(aR_0\) from that score to obtain the numerator in \(H\). This takes \(O(ps)\) digit transitions.

## Examples and boundary

- At multiplicity \(m=2\), the whole answer simplifies to \(E_N=a(N-1)-\min(a,e\,v_p(N))\). The period is \(p^{\lceil a/e\rceil}\). At \(p=2\), \(e=1\), \(a=3\), multiplicity two already gives a period of eight.
- At \(p=2,m=3,e=1\), \(P=4\), the two overflowing digits have one carry each. Thus \(H=2a-1\), and the period is \(2^{2a+1}\). At slope \(a=1\), the four-deficit patterns are \((0,0,1,1)\) on even blocks and \((0,0,1,2)\) on odd blocks.
- A direct replay compared the exact formula with coefficient-valuation running maxima in 1,620,000 cases, using \(p=2,3,5,7\), \(M=1,\ldots,30\), \(a=1,\ldots,5\), \(e=1,2,4\), and \(N=1,\ldots,900\).

The second ledger remains separate: the [mixed Witt inverse-degree calculation](https://github.com/eliottcassidy2000/math/blob/dfd62bd36697995eebb0f8c22fad41f9ccc74eda/research/witt_digit_field_tower_inverse_mixed_radix_degree_20261215.md) prices polynomial evaluations on actual occupied input nodes. Here the occupancy belongs to the **formal coefficient index** and shifting across its dyadic or p-adic blocks changes the required multiplier. The [residue-tree atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) and [finite clock translation](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath/frobenius-clock-binomial-to-integer-matrix-height.md) illustrate why the slope, carry depth and phase period must not be identified. This does not assert that the [released shaped ideal](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79590.lean#L378-L397) has a repeated pole on a specified lane; to transfer it one must first extract that lane's reduced denominator.
