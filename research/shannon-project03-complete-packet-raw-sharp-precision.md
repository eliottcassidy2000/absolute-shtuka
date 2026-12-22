# Project 03: exact raw loss for a complete wild root packet

Let zeta be primitive of order Q=p^a, R=Z_p[zeta] (or a DVR extension with e=v(p)), and let L be a positive multiple of Q, b=v_p(L)>=a. Consider every mode i=0,...,Q-1, with arbitrary P_i in R[Y] of degree <=D. Measure all coefficients of
```
G_r(X) = sum_(i=0)^(Q-1) zeta^(ri) P_i(LX+r), 0<=r<L.
```
A common known unit root factor may be dropped, as in the [normalized Project 03 model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1457f20778ed23326b064811e0b7dac56b74ba5/research/heraclitus-project03-consecutive-wild-root-smith-staircase.md).

**The exact maximum Smith valuation of the raw map is**
```
K = e [a(D+1) + sum_(j=1)^(b-a) floor(D/p^j)].
```
Thus to recover the inputs modulo pi^u, exactly u+K digits suffice and are necessary for uniform recovery. This is a local linear-algebra result, not a global effective Skolem estimate.

## Upper bound: first group phases, then invert

Fix c mod Q, 0<=c<Q, and set
```
H_c(Z)=sum_i zeta^(ci) P_i(c+Q Z).
```
For r=c+Q t the raw read is H_c((L/Q)X+t). Since t runs through [0,L/Q), the [one-mode raw theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29116636502bf1a0f3fa6f0b184521cc66691997/research/shannon-project03-one-mode-raw-truncated-factorial-smith.md) recovers each H_c with loss exactly S=e sum_(j=1)^(b-a) floor(D/p^j). Then
```
P_i(Y)=Q^(-1) sum_c zeta^(-ci) H_c((Y-c)/Q).
```
The affine inversion loses at most D*v(Q); the Fourier division loses another v(Q). Hence the stated bound holds.

## Sharp witness: concentrate on a single residue class

Take H_0(Z) to be the monic degree-D repeated-node Newton witness F_D(Z) from the one-mode raw theorem at depth b-a, and H_c=0 for c!=0. Invert formally and multiply by Q^(D+1): this gives identical integral polynomials P_i(Y)=Q^D F_D(Y/Q), each monic. All raw outputs outside the zero phase class are zero, while inside that class they are Q^(D+1) times F_D((L/Q)X+t). Every coefficient of the latter lies in pi^S R. Thus all reads are zero through precision K although the input is primitive. Scaling the example by pi^(u-1) proves necessity at every target precision u.

In the primitive eighth-root DVR with D=8, L=8, the exact cost is 108 uniformizer digits, compared with 12 for the complete normalized Fourier packet and 28 for one mode with all raw phases. For L=64 it is 136, much smaller than treating all phases separately (204). The all-mode packet can cancel every residue class but one, so its affine tax sees deeply localized rows; one mode cannot do this. The exact full Smith distribution, and the maximum valuation for an incomplete packet, are separate questions.
