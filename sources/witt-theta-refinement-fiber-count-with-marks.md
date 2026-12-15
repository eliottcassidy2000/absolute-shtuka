# Exact theta-refinement counts for a fixed marked symplectic clock

Input: the [marked symplectic repair and rank-two theta holdout](https://github.com/eliottcassidy2000/absolute-shtuka/blob/373fc705b8fd3eff1505c96d57d837034c45f485/sources/marked-symplectic-witt-clock-repair-exact-lift-count.md). This note counts **refinements of a fixed residue action**, not symplectic repairs of an action, and not choices supplied by the released Lean completion.

Let a true semilinear symplectic clock on a 2g-dimensional residue space descend from F_(q^h) to F_q, q even. Prescribe the values of its invariant quadratic refinement on an r-dimensional named isotropic subspace W over F_q. The prescribed restriction must be square-semilinear, which is necessary because its polar form on W is zero. Then the number of invariant refinements with that restriction is q^(2g-r). The counts of split and nonsplit refinements **over the fixed field** are:

- if the prescribed restriction is zero, respectively
```
(q^r / 2) * (q^(2(g-r)) + q^(g-r)),
(q^r / 2) * (q^(2(g-r)) - q^(g-r));
```
- if the restriction is nonzero, exactly q^(2g-r)/2 of each type.

For h even **all** these refinements look split upstairs, including the nonsplit base forms. For h odd the upstairs type remembers the base type. Thus checking the supplied theta convention upstairs detects none of this descent ambiguity in even coefficient degree.

**Proof.** Use ordinary finite-field descent to work over F_q and extend an ordered basis of W to a symplectic basis e_i,f_i. Every refinement has the unique form
```
Q(x,y) = sum_i (x_i y_i + a_i x_i^2 + b_i y_i^2).
```
The named W restricts exactly a_1,...,a_r. Write chi(z)=(-1)^Tr_(F_q/F_2)(z). For each pair sum chi(xy+a x²+b y²) over x,y: the y sum forces x=√b and gives q chi(ab). Hence the sign of the full Gauss sum is chi(sum_i a_i b_i), the split/nonsplit Arf sign (also the sign in the exact zero-count). If some fixed a_i is nonzero, summing over its free b_i gives zero sign imbalance. Otherwise each fixed a_i contributes a factor q from its free b_i; each remaining pair contributes q to the summed signs, by additive character orthogonality. The imbalance is then q^r q^(g-r)=q^g. Adding and subtracting it from the total gives the formulas. For the extension, the absolute trace of any base element viewed in F_(q^h) is h times its absolute trace at the base, so the upstairs sign is the h-th power of the base sign.

In the rank-four clock over F4 with fixed field F2, the split/nonsplit pairs are (10,6) without theta marks, (6,2) with one required singular mark and (4,0) with a whole ordered singular Lagrangian. With one required nonsingular mark they are instead (4,4). These are numbers of possible invariant theta refinements, not the existing 1024/64/8 counts of extra-digit symplectic actions. Once a refinement and residue action are both named, the obstruction is still fixed at the first digit.

The formulas also express a short Gauss-sum dictionary: the hidden sign is the normalized quadratic Fourier sum on the descended plane; naming singular directions shortens the residual symplectic space, while a named nonzero value forces the two signs into equally large fibers. No global absolute-shtuka or prime-wall conclusion follows.
