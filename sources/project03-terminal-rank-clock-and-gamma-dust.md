# Exact terminal rank law and the Gamma limit of early terminal dust

The [terminal Poisson theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ac6ff014600735f67dbe848fdc73538d863d6b6/sources/project03-exact-count-terminal-poisson-and-independent-pd.md) gives a limiting field θe^(−uz) du dz on 0<u≤1, z>0, independent of the macroscopic partition. Two further consequences keep the positions named.

## All terminal ranks, with their complete mass marks

Order positions U_1>U_2>… from the last arrival backward, and let Z_j be the corresponding mass mark. Then
```
U_j = B_1···B_j,      Z_j=E_j/U_j,
```
with B_i independent Beta(θ,1), E_i independent Exp(1), and the two lists independent. Indeed the coordinate w=−log u has rate-θ Poisson arrivals; independent exponential spacings exponentiate to the B_i. At given u, normalizing the mark density gives Exp(rate u), so the product uZ is an independent unit exponential. For any fixed j, these variables are limits of the last j physical pieces, including jointly with the independent macroscopic partition: truncate at u≥δ and send δ to zero, since the rate-θ log clock has at least j points with probability tending to one.

## What survives from the earlier terminal region

Let S_δ sum marks z in δ≤u≤1. Its exact transform is
```
E e^(−v S_δ) = [(1+v)/(1+v/δ)]^θ,
```
obtained by integrating θ·du/u times the Exp(u) mark transform. Thus δ S_δ tends to Gamma(shape θ, rate 1). Moreover this Gamma limit is independent of the last j marked points for every fixed j. For proof, condition on the entire marked field in u≥η for a fixed η>0. Its contribution multiplied by δ tends to zero almost surely. The field below η is independent, and the same transform on δ≤u<η still has the Gamma limit. With probability approaching one as η↓0 the last j points are all in u≥η. This proves the joint independence claim by taking the limits in that order.

This Gamma variable is a load from many earlier terminal pieces, not the mass of the last arrival. The theorem takes the shallow-spine limit before δ decreases, and does not exchange it with finite-tree limits.
