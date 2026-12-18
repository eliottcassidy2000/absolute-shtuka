# The first fourth-digit read stays at 3p³ even for nonlinear polynomials

The [terminal-linear result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02e273f960daeb8b63e9119e9465ce58ddf609ae/sources/heraclitus-witt-depth-four-first-linear-terminal-weight.md) gives degree 3p³ for the first full read in one original depth-four e=2 Witt sector. **Dropping terminal linearity does not improve it.** For odd p the first weight of any polynomial whose first residue involves the fourth digit is exactly 3p³. At that weight every polynomial with such a residue is necessarily linear in the fourth coordinate, and the two raw orders are exactly 4p³ and 5p³.

Put P=p² and h=p³. In the [localized basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d914978fc1819bd7f3ee95f5dd5b51ad9fb8111/sources/heraclitus-witt-depth-four-head-localized-basis-and-terminal-deadline.md), write J=X^(−2h)H+Q, with head terms

    Q_L = −Z^p(α+Σ_(j=1)^(p−1) k^j/j),  k=R/(X^P Z),
    Q_M = (1/2)X^(−2h)Y^(p²)R^p.

Here val(Q)=0. In characteristic p the middle-square term is

    Q_M²=X^(−h)Z^(3p) k^(2p)(1−k^p),

using Y^(2p)=4X^P Z(1−k).

## A quadratic terminal term cannot win

For D≤3h take F=AJ²+BJ+C with A nonzero and head coefficients. Their weights are d_A=D−2h≤h and d_B=d_A+h. The H² contribution has valuation val(A)+2h, and the H-linear contribution has valuation val(2AQ+B)+h. A negative head pole below both cannot be erased by a polynomial C.

If **val(B)+h≤val(A)**, the first H term is governed by B and starts at val(B)+h. The head term AQ² has valuation val(A), so it cannot erase a pole below that threshold. The terminal-linear theorem for BJ, of degree D−h≤2h, forces precisely such a pole.

Now suppose **val(B)+h>val(A)**. Both H terms start strictly above val(A). Choose a leading strip of A with indices (b,ℓ), base raw order V and polynomial F(k) of initial power l, so val(A)=V+lP. At head weight d the strip convention is X^(d−pb−Pℓ)Y^bZ^ℓ F(k), with degree of F at most min(ℓ,floor((d−pb)/P)−ℓ). The head output strip (b,ℓ+3p) has base order V−2h. Its only possible inputs are:

* **AQ_M²** from the chosen strip, contributing k^(2p)(1−k^p)F at order val(A).
* **AQ_M Q_L** from an A strip of base V−h. It is absent: its polynomial degree cap is ≤floor(p/2)<p, so any nonzero input there would precede V. The analogous A Q_L² input would have an even lower base and is absent.
* **BQ_M** from a B strip of base V−h. Its index is ℓ+p+q, where q=(p±1)/2, so its degree cap is <p since d_B≤2h. If present it contributes at an order <V: its leading k-power in the output is p plus a number <p. It cannot cancel the leading A contribution.
* **BQ_L** requires B index ℓ+2p, exceeding the cap unless d_A=h and b=ℓ=0. In that exception it is a scalar Z^(2p). If present, val(B)=0 while the chosen A strip is X^h of order 2h. That is the first case, not this one.

The explicit X exponent of the output strip before inserting k-powers is d_A−pb−Pℓ−h≤0. Both potentially nonzero inputs start at a strictly positive k-power. Converting to the head normal form gives a negative X exponent, so the earliest contribution at or below val(A) cannot be removed by C.

## At the first degree, a cubic term does not help either

Below 3h a polynomial has terminal degree at most two, and the preceding obstruction and the linear theorem rule out a fourth-dependent first residue. At exactly 3h a J³ coefficient is scalar. If nonzero it gives raw order zero: all the raw-zero monomials in that weight are Z^(3p−jp)J^j, 0≤j≤3, and their leading residues are independent. Dividing by the common Z residue to power 3p gives powers of in(J)/in(Z)^p, a nonconstant expression in the fresh transcendental third-digit residue from R. Thus there is no fourth-digit dependence in that first residue. The quadratic obstruction then leaves only the terminal-linear possibilities at the first weight, and the preceding two witnesses attain orders 4h and 5h.

Independent spectator monomials of nonnegative weights cannot lower the first degree or enable cancellation among different spectator exponents. The proof uses the earlier probe absorption, so applies to the original source's scaled probes, not just to a fixture with the probe zero. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/c3a8a4741ea9b063875c8935547df19f3f39c0c7) remains unchanged. This is a one-sector local result, not a three-sector cap classification or global reconstruction.
