# A sharper coherent exponent spike, with a tight symbolic bracket

The [fixed rational mark 6 and reserve {2}](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d4ada666fad20dff5c75d00a36938258a35ad990) has least determinant J_m=4^|k_m| at modulus 5^m, where k_m is the centered solution of (−4)^k≡6. Its exponent tower is irrational by prime valuations, as shown there. The following sharper symbolic estimate gives
```
limsup log₂ J_m / 5^(m−1) ≥ 75505/195313 = 0.38658461034…
```
This improves 121/313. It is still a lower bound, not the value of the limsup for this particular mark.

## A second renormalization of the digit clock

For odd base p let x_m=k_m/p^m under coherent centered lifts, so x_{m+1}=(x_m+d_m)/p with integer d_m. The shift of index from m−1 to m has no effect. Suppose eventually |x_m|≤c<β, where
```
L=1/(p+1),             β=1/p−L/p².
```
As in the [first digit-clock argument](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d4ada666fad20dff5c75d00a36938258a35ad990), c<1/p forces alternating nonzero digits ±1 and allows only zero or one zero digit between them: two zeros would give the ensuing magnitude at least (1−c/p²)/p>c, since β<p²/(p³+1). If either kind of gap is used only finitely often, the tower is rational. On the magnitudes just after nonzero digits these two gap types act as f0(z)=(1−z)/p and f1(z)=(1−z/p)/p.

Immediately after an f1 transition we have z≥1/p−c/p²>L. Between two f1 transitions, an odd run of f0 puts the magnitude below L (f0 reverses around L), so the next f1 would exceed β. Thus every sufficiently late run has even length 2j. The new return maps on post-f1 heights are
```
g_j(z)=β−(z−L)/p^(2j+2),  j=0,1,2,…
```
If j≥2 occurs arbitrarily late, the bound c≥C₂ follows, where C₂=(p^6 β+L)/(p^6+1), by applying g_j to z≤c. Otherwise only j=0,1 survive. Both must occur infinitely often, or the digit sequence becomes eventually periodic. The recurring transition from a g0 to a g1 gives the bound c≥D, where D is the fixed point of g1∘g0∘g0: the state just before that g0 is at least g0(c), since *every* return map is pointwise at least g0 on the relevant heights. Hence for every irrational tower the limsup is at least min(C₂,D).

For p=5, C₂=3021/15626 and D=75505/390626, with D<C₂<β. Doubling D yields the stated determinant lower bound.

## How much sharper can a universal aperiodicity argument be?

Let U be the fixed point of the increasing contraction g1∘g0. The interval [g0(U),U] is invariant under both g0 and g1, and all orbits following those maps approach the interval (each map contracts). Pick any aperiodic sequence of j=0,1 and decode the returns into even f0 runs, then into alternating signed digits. This gives an irrational coherent tower with limsup ≤U. Rational p-adic integers have eventually periodic centered digits: for A/B with p∤B the recurrence for (A−Bk_m)/p^m is deterministic on an eventually bounded set of integers. The in-between states do not increase the limsup: the zero digit shrinks absolute value, and the f0 step is eventually below 1/p−g0(U)/p<U. In base 5 this gives the symbolic bracket
```
75505/390626 ≤ inf over irrational towers of limsup |x_m| ≤ 755/3906.
```
Its width is about 6.554×10^(−8). The upper example is symbolic and is **not** claimed for the fixed rational multiplier 6. It separates the bound from what arithmetic information about that particular logarithm could add.
