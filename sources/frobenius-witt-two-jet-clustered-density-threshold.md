# Clustered two-jet Witt densities: exact precision loss and critical slope

The [separated multijet density theorem](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/research/frobenius-witt-separated-multijet-density-threshold-three-marks.md) extends to two jets at nodes lambda_i=a+pi^L mu_i, where the mu_i have distinct residues. Here L is fixed and positive. Let D be the number of entries of an alternating comparison. Write (X,Y) for the zeroth and first jets at the separated mu_i. The original report is exactly (X,aX+pi^L Y).

At precision t>=L and at zero target, write S_t for the maximum relative density including the constant 1 (all Fourier coefficients are nonnegative). Let S_t^sep be its separated counterpart. Then
```
S_t^sep <= S_t <= q^(2LD) S_(t-L)^sep.
```
In particular bounded, linear, and exponential regimes (including the exact exponential rate) survive a fixed uniform cluster. The proof is just the precise mixed-depth window:
```
{X=0,Y=0 mod pi^t}
 ⊆ {X=0 mod pi^t, Y=0 mod pi^(t-L)}
 ⊆ {X=0,Y=0 mod pi^(t-L)}.
```
All events are multiplied by q^(2Dt) when comparing original relative density. The original report has a literal output congruence between its two jets and therefore loses at least LD digits of uniform density independently of the additional concentration.

## Exact critical example

Three names, two jets, one plane each at 0,3,6 over Z_3 has worst relative error asymptotic to (1664/27)t, exactly 27 times the slope at 0,1,2. To compute it, write the dual witness A+zB, A,B in R_t^3. At t>=2 the increment S_t−S_(t−1) is the contribution of primitive (A,B), as in the separated proof, with normalization factor 3^(t(2D−6))=1.

If A is primitive (probability 26/27), all evaluations are primitive and the weight is 1. Otherwise B must be primitive, giving joint probability 26/729. All three evaluations are now divisible by 3, giving a weight factor of 3^6. Divide by 3. Conditional on B, the offset A/3 has 27 equally likely residues, of which 24 give no extra zero at any node and three give one extra zero. There cannot be two extra zero nodes since B is primitive and the mu_i are distinct mod 3. At the extra zero, the remaining weight factor has mean M(2,t−1) from the separated calculation, tending to 13. Consequently
```
lim (S_t−S_(t−1))
 = 26/27 + (26/729)·3^6·(24/27 + (3/27)·13)
 = 1664/27.
```
The support congruence causes a fixed precision loss, but the critical concentration still grows by a separate factor linear in depth. This is a local jet result; it does not cover different cluster depths within one bank or give a global height estimate.
