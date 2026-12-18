# A sharp price for merging the origins of optimized comparison arms

The [carry-and-energy profile](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md) distinguishes sharing a prefix from sharing an origin. For a fixed prefix carry, there is a sharp quantitative answer when the arms have the same mass. Suppose there are k≥2 disjoint suffix arms, each of mass a, and the shared prefix has mass W>0. Let C_b be each optimized incremental arm loss (excluding the common intrinsic prefix variance), and C_union the optimized incremental loss with one common origin. Then
```
 (W+a)/(W+ka) · Σ C_b  ≤  C_union  ≤  (W+a)/W · Σ C_b.
```
Both constants are sharp, even with one suffix site per arm when k is even. For odd k, sharp upper examples may use one arm of zero displacement. The inequality is per fixed carry; it can then be applied inside the minimum over actual prefix lifts, with the prefix variance added *once*.

## Preserve the signed means until after gluing

Fix a choice of lift on every arm temporarily. Write d_b for the arm's mean minus the common prefix mean, and V_b for the arm's intrinsic weighted variance. Optimizing a separate origin gives the incremental loss
```
F_b = V_b + (Wa/(W+a)) d_b².
```
Optimizing the common origin after gluing gives instead
```
G = Σ V_b + a Σ d_b² − a²(Σ d_b)²/(W+ka).
```
These are the results of completing the square; the final cross term couples different arms. If all signed d_b point in the same direction and are equal, the quadratic part of G/F is minimal. If their sum is zero it is maximal. More exactly, in the all-ones direction the normalized eigenvalue is (W+a)/(W+ka), and on its orthogonal complement it is (W+a)/W. The intrinsic variance has eigenvalue one, between the two. Therefore, for *every* joint choice, the fixed-lift ratio lies between the displayed constants. Minimize the left side using independence of the choices to get the lower bound. For the upper bound, plug a separately optimal choice from every arm into G and use the fixed-lift bound. This step is an inequality, not an assumption that those separately optimal lifts minimize the glued objective.

## Sharp examples on fixed marked grids

Take a prefix of mean zero and a single atom of mass a on each suffix arm. Prescribe each atom its own affine grid d_b+L Z with a common stride L, taking all d_b bounded while L is large. With either a single arm or a union, an alternative representative v_b of magnitude at least L−max|d_b| costs at least Wa/(W+a) times its square, already from the prefix mean and that atom. Thus the displayed marked lifts are the minima once L is large. Equal nonzero d_b attain the lower constant. A nonzero vector with sum zero attains the upper one. For even k, use d_b=±d with half each: now **the entire list of individual arm energies is identical in the upper and lower examples**, yet their common-origin optima are different. The arm energies alone cannot recover the cross term; retaining signed offsets or directly computing the union response is necessary.

For unequal arm masses a_b the fixed-lift quotient is equally explicit. After normalizing each d_b so its separate quadratic energy has coefficient one, it is the Rayleigh quotient of
```
diag(1+a_b/W) − v vᵀ/(W+Σa_b),   v_b = √(a_b(W+a_b)/W).
```
Its extreme eigenvalues, also including 1 if intrinsic variances are possible, bound the optimized ratio by the same minimization argument. Single-atom marked grids with large common stride realize the extremal eigenvectors, so that spectral bound is sharp too (the value 1 lies between the extreme mean eigenvalues for k≥2). This is an exact finite comparison model, not an identification of the common integral chart in the Lean source.
