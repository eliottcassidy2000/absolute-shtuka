# A single coefficient doubling removes mixed-branch ill-conditioning

In the [mixed-branch comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/13df760f1fbe31635c4e77f3e7847d006d570971/sources/three-point-eisenstein-mixed-branches-det-cancellation-height-gap.md) let \(P,R>1\) be the products of requested prime powers on the two branches, disjoint and supported at odd split primes. Put \(N=PR\). In the Euclidean metric of the complex Eisenstein frame, the singular values of \(z\mapsto\Delta(Az+B\bar z)/\theta\) are exactly
\[
 \sqrt{N/3}(|A|+|B|),\quad \sqrt{N/3}\big||A|-|B|\big|.
\]
Independent rotations of input and output reduce the two coefficients to nonnegative reals, where the map is diagonal on real and imaginary axes. Thus the unit-shell comparison has condition number
\[
 {(\sqrt R+\sqrt P)}/{|\sqrt R-\sqrt P|},
\]
not merely a lower bound from determinant cancellation. Fixed change of integral frame alters condition numbers by at most fixed factors.

If the larger of \(\sqrt P,\sqrt R\) is already at least twice the smaller, the unit-shell comparison has condition number at most 3. Otherwise multiply **only the larger-norm coefficient** by 2 before choosing the sign. This never spoils primitivity because 2 is a unit at all active split primes. It also preserves the ability to impose \(A+B=0\bmod\theta\), since each coefficient remains nonzero in the field with three elements and we can take the appropriate sign. All requested kernels and images remain unchanged. The new coefficient ratio is at least 2, hence the condition number is again at most 3. The larger singular value is at most twice that in the unit-shell construction, and the determinant now has magnitude at least \(N\max(P,R)/4\).

So the mixed-branch exponent is a constraint on height, not on conditioning: a comparison of optimal height order can always be made uniformly conditioned in the same fixed frame. The cost is surrendering small determinant near a cancellation. For example at \(P=343,R=349\) the first determinant is \(2N\), but doubling \(A\) raises it to \(351N\) and changes the condition number from approximately 231 to less than 3. This is separate from the fixed-determinant norm-difference question.

The distinction mirrors keeping both modes of the [fringe-wheel second moment](https://github.com/eliottcassidy2000/math/blob/ae54d693e3e04ea1c69f46db912645d9d5169ac0/research/gilbreath-flat-tail-exact-variance-screened-slopes.md): one aggregate can be small because two marked contributions nearly cancel, without either individual contribution shrinking.
