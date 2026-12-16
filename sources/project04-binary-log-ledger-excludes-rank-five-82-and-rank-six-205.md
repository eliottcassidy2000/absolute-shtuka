# Binary affine degree 82 in rank five and degree 205 in rank six are impossible

The [marked projection collapse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66de4481e16af340fb82a93d4e533688a818944c/sources/project04-binary-all-rank-projection-collapse-log-code.md) puts both first rungs in the single-Frobenius logarithmic branch. The orders of the actual projection divisors then give new lower bounds: **83** for a primitive binary numerator forcing five traces, and **206** for one forcing six. The upper witnesses and exact thresholds in those ranks are separate. The binary four-trace [affine degree 31](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a8adad4b9c59e6d93f5ccf708334cc5c8f074c09/sources/project04-binary-four-trace-exact-affine-degree-31.md) remains exact.

Select one finite closed place for every nonzero target direction and also select infinity. There are \(2^d\) distinct selected parameter places, even if the direction at infinity duplicates one finite target. At any selected place of degree \(m\), \(2^{d-1}-1\) nonzero binary projections vanish. In the single-Frobenius branch their orders all have the same parity. If the place is an active logarithmic pole, they are odd, and the successive coefficients drop at most \(m\) independent binary directions at each even step of the order. Thus the weighted minimum bill is
\[
b_d(m)=m\left((2^{d-1}-1)+2\sum_{j\ge1}(2^{\max(0,d-1-jm)}-1)\right).
\]
If the selected place is inactive, add at least \(m(2^{d-1}-1)\), because all those orders instead begin at an even positive order. A further unselected pole costs at least its own \(b_d(m)\). All these charges are across the same \(2^d-1\) nonzero homogeneous binary projections, whose combined degree is exactly \((2^d-1)D\).

## Five traces: degree 82 fails by parity of the only possible pole support

For \(d=5\), the 32 cheapest marked places on the projective parameter line have degree census
\[
(3,1,2,3,6,9,8)
\]
in degrees 1 through 7. Their total degree is 163. The prices \(b_5(m)\) in degrees 1,2,3,4 are \(37,42,51,60\), and \(b_5(m)=15m\) thereafter, so this is also the cheapest degree census by weighted bill. The minimum bill is
\[
15\cdot163+3\cdot22+1\cdot12+2\cdot6=2535.
\]
At \(D=82\) the total budget is \(31\cdot82=2542\), leaving only seven. The next more expensive distinct degree census costs at least 15 more (the cheapest unused places have degree seven, and changing the census either replaces a cheaper-degree place by one of degree seven, or a degree-seven place by one of degree eight). An inactive selected place costs at least 15 extra, and an unselected pole costs at least 37. Hence all 32 cheapest slots must be active, with no additional poles, so the logarithmic pole degree is exactly \(E=163\).

But the [logarithmic parity identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d11de6a71ada700379f817a36b14d788752f7a92/sources/project04-binary-first-rungs-projection-tangent-collapse.md) gives \(D\equiv E\bmod2\): the common zero divisor of the logarithmic differential is even at every regular place, and as a meromorphic section of \(\Omega^1\otimes\mathcal O(-D)\) it has degree \(E-D-2\). Here \(82\not\equiv163\bmod2\). This excludes degree 82, above the [previous degree-81 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md).

## Six traces: degree 205 exceeds the shared order budget

For \(d=6\), the cheapest 64 slots comprise all places of degrees at most seven and 22 of degree eight, with degree census
\[
(3,1,2,3,6,9,18,22)
\]
and total degree 409. The weighted prices in degrees 1 through 5 are \(83,78,111,132,155\), and \(31m\) thereafter; the first two prices reverse, but both degrees are fully included in the minimum census. The minimum bill is
\[
31\cdot409+3\cdot52+1\cdot32+2\cdot18+3\cdot8=12927.
\]
This exceeds \(63\cdot205=12915\) by 12 before allowing any inactive marks or extra poles. Thus 205 is also excluded, above the [previous degree-204 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8835ccebafe893abe73b0b9f9d77a31a886664bc/sources/project04-binary-six-trace-degree-205-to-338.md).

The extra order is local in a fixed coefficient chart. The result relies on the projection-to-three collapse to make all projections through a given actual place obey the common odd/even order constraint; a raw degree count without that relation cannot use these charges.
