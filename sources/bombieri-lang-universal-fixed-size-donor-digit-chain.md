# Fixed-size localized donor carries can reach every positive integer

The [sharp nearest-neighbor donor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a230f0b426497d033297c972dd851a5991e22c46/sources/bombieri-lang-lean-donor-carries-sharp-shared-height.md) grows quickly but along one particular orbit. The same generator budget in fact reaches **every positive integer multiplier**, including any omitted standalone prime, using one earlier coordinate per step. With a fixed stock of digit constants and one extra degree, base (2^g−1)² works as well.

Fix r≥1 and 2r≤g, let A=2^g−1 and B=A². Use independent t_i and marked charts X_i=t_i, Y_i=C_i t_i^r with positive integers C_i. A leading digit at most A is itself admitted by a binomial.

## A base-A chain and a base-B digit stock

A base-A step C'=A C+d with 0≤d<A uses
```
 Y' X^r − A Y (X')^r − d X^r (X')^r.
```
Each distinct coefficient passes the gate by a linear witness; degree is ≤2r. For a faster base-B chain, choose the digit donors as **constant** variables T_e=e. Introduce a constant T_0=0, small constants T_d=d for d<A, and T_e from T_e−A T_q−s with e=Aq+s, q≥1. These are degree one with admitted coefficients. For a main base-B step use coefficient 1/A in front of Y_i and use the constant T_e as a displayed variable for the digit via the equation
```
 (Y_i/A)X_{i-1}^r − A Y_{i-1}X_i^r − (T_e/A)X_i^rX_{i-1}^r.
```
This has total degree 2r+1, so the optimal base-B statement using this route requires **g≥2r+1**. The main seed can be taken as X_0=t_0, Y_0=C_0 t_0^r with its leading digit chart using Y_0−T_{C_0}X_0^r, of degree r+1. Localizing the X variables recursively gives the exact target ideal. The digit charts are fixed, independent of the target, so their finite upfront cost depends only on g; the number of main donor steps is floor(log_B C).

For g=2r, the base-A version alone still reaches every positive integer, using floor(log_A C) steps and no extra constants. The elementary lower recurrence C_i≤B(C_{i−1}+1) applies only when the step has *one predecessor and one scalar term*, with all coefficients at the gate, not when arbitrary several variable donors are allowed. It bounds step count at least log_B C−O_g(1) for that original three-slot chart. The base-B construction above uses an extra fixed digit stock instead, and no competitive lower bound for arbitrary localized ideals is asserted.
