# Project 04: exact integral menu geometry and nonsplit Newton sharpness

This note extends the [Smith degree profile](https://github.com/eliottcassidy2000/math/blob/0c2d57832aefdadeabe5cb0a4872fb078615b958/research/project04-smith-degree-banks.md), the [one-residue-line obstruction](https://github.com/eliottcassidy2000/math/blob/50a1002da2e99d7559698bdec9317bf15de5b643/research/project04-rank-two-fixed-bank-unbounded-at-one-residue-line.md), the [split norm precision theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/688680c55ac65edfb65e621a6b3834a8041e63dd/notes/project04-norm-to-newton-precision-after-comparison-base-change.md), and the [scalar-extension failure horizon](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b45f38046a22fe250c3184921dfc0c7755307b9d/notes/project04-sharp-scalar-extension-failure-horizon.md). These are local comparison theorems, not Lean replays, section-height estimates, or an absolute shtuka.

## Rank two: the exact menu is a cylinder cover plus a residue direction

Let R be a DVR with finite residue field of size q. Assume the input coefficient register has rank two at the relevant precisions (for example its first two marked rows already give a unit minor). At a precision k and degree cutoff s, optimal degree compression needs one genuinely low-degree read exactly when the truncated high-degree Smith rank is one. Write v<k for the sole active Smith exponent of the high-degree block. Its sole primitive low-degree direction equation is
```
u(x) ≡ 0 mod π^(k−v),
```
where u is a primitive linear form on the dual parameter pair. In Smith coordinates this is simply a multiple of the second basis vector modulo π^(k−v). Thus the feasible primitive directions comprise one projective cylinder at depth k−v in P¹(R). If the high rank is zero, all reads are low; if it is two, no primitive low read is available and none is required. For a fixed precision, the rank-one cutoff cylinders are nested, so hitting the strongest suffices there.

For a finite prescribed family of tests, collect the inclusion-minimal distinct rank-one cylinders; write b for their number. They are pairwise disjoint, since two balls in the projective residue tree are nested or disjoint. A fixed numerical menu must hit each. It must also contain two distinct residue directions: at any precision a generating pair reduces to an independent pair in the rank-two residue register. Conversely these two conditions suffice. For each precision choose a vector from the strongest needed cylinder and any menu vector outside its residue class, or choose any independent pair if there is no cylinder.

Consequently the exact robust menu size under f arbitrary **erasures of stored read options**, allowing the pair to be selected after the erasures, is:
- b(f+1) if the minimal cylinders meet at least two residue classes;
- (b+1)(f+1) if b>0 and all meet just one class;
- ceil((q+1)(f+1)/q) if b=0.

Indeed each cylinder needs f+1 options. In the one-class case at least f+1 outside options are needed too; these bounds attain residue diversity after any f deletions. With no cylinders, N options must leave at least f+1 outside its most populated residue class, and distributing them as evenly as possible gives N−ceil(N/(q+1))≥f+1. One can use distinct integral lifts within a cylinder when options are required to be distinct as numerical forms; the price counts those forms individually. This is erasure-robust selection, not error correction of the equations' evaluated values.

More generally, for selected tests with effective high-row precision k−min v(rows) at most t, representatives of all primitive projective directions modulo π^t suffice as a universal menu in rank d. Each optimal generator is primitive, and rescaling by a unit followed by changing its lift by π^t preserves every high-degree vanishing congruence and its residue generator class. The exact worst-case size is
```
q^((d−1)(t−1)) · (q^d−1)/(q−1).
```
For sharpness, start with a unit full-rank block in low degrees. For each projective direction L at depth t, add a block of d−1 primitive normals cutting out L mod π^t, scaled by π^(jt) for its block index j. Put the block in degrees above every earlier block. Test just below that block at precision (j+1)t; all later blocks vanish. This requires one primitive low-degree generator on exactly L, whose congruence cylinder is disjoint from every other required one. This is a bound for the prescribed tests, not a claim that the same matrix has excess depth ≤t at arbitrary other tests.

## Nonsplit norm coefficients: sharp even with wild multiplicities

Retain the setup with g unramified factors of degree d over a complete comparison DVR S with residue size Q and residue characteristic p. For any target slot jd, write j=p^a j₀ and d=p^b d₀, where j₀,d₀ are prime to p. Assume j₀d₀ divides Q−1. We construct a genuine tuple in the nonsplit factors that is indistinguishable from zero in the prescribed coefficient bank *except* at that slot, at its full required precision.

Choose a unit u lifting a generator of the residue units. The reduction of X^{d₀}−u is irreducible over F_Q: on any root α, Frobenius multiplies α by u^((Q−1)/d₀), of order d₀. Consequently the unramified degree-d factor contains a degree-d₀ subextension with a root α. Choose base units ζ_i, i=0,…,j₀−1, such that ζ_i^{d₀} run over the j₀-th roots of unity, using the assumed prime-to-p roots and Hensel lifting. Use components π^(N−1)ζ_iα, repeating each p^a times and setting the remaining components to zero. The active characteristic factor is
```
(X^(j₀d₀) − u^j₀ π^(j₀d₀(N−1)))^(p^(a+b)).
```
Here p^b comes from restriction of each component to its true degree-d₀ subextension, and p^a from repetitions across factors. Every intermediate binomial coefficient is divisible by p, hence every intermediate coefficient at horizontal index m has valuation ≥m(N−1)+1 (or is zero in equal characteristic). Therefore it is invisible at the already proved sufficient precisions. The final coefficient at jd has valuation exactly jd(N−1). Its loss or one fewer digit makes the clipped depth multiset indistinguishable from the all-zero input. This proves slotwise sharpness in the actual degree-d nonsplit factors, and allows both j and d divisible by p. It is conditional on the indicated residue roots for that slot, not a statement that an arbitrary fixed comparison base has them. A residue size with the required prime-to-p roots for all slots exists for every prescribed g,d,p.

## The same Kummer mechanism realizes every Bézout degree product

For arbitrary prescribed homogeneous degrees d₁,…,d_m, put D=∏d_i and choose a finite field with Q≡1 mod D. Pick a generator u of its units and impose on P^m
```
X₁^d₁ = u X₀^d₁,
X_i^d_i = X_(i−1) X₀^(d_i−1)  (2≤i≤m).
```
There is no projective point at X₀=0. In the affine chart eliminating the coordinates from last to first gives X_m^D=u. Its roots all have degree D by the same Frobenius calculation. Thus with a suitable base field the product horizon is sharp for **every degree profile**, not only for a quadratic chain over F₅. This is an intrinsic failure of universal scalar-extension faithfulness for the compression, distinct from how many digits a named integral slot must carry.
