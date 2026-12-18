# Trace projections at odd primes glue over any finite prime set, but not unimodularly

The [binary cyclic trace projections](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) can be extended to any characteristic, with the same proof of directed girth after counting base-p digits. This gives common integral projections passing any **specified finite prime bank**. There is also a sharp obstruction to promoting these particular local orientations to a bank working at every prime: the odd-prime trace lift fixes the one-erasure sign incorrectly.

## The cyclic construction in characteristic p

Fix a prime p, k≥2 and c∈F_p^×. Put n=p^k−1 and write S for the cyclic shift on n names. In F_p[z] set
```
L(z)=Σ_{j=0}^{k−1} z^(p^j),
E_c(z)=1−(L(z)−c)^(p−1),
P=E_c(S).
```
The shift diagonalizes over F_(p^k) on the nonzero elements z. At z its eigenvalue is 1 precisely if Tr(z)=c and zero otherwise. Trace is nonzero as a linear function, because L is nonzero of degree p^(k−1)<p^k. The class c≠0 has exactly p^(k−1) elements and excludes zero. Thus P is idempotent of rank p^(k−1).

Its polynomial has zero constant term, and every support exponent is a nonzero sum of at most p−1 powers of p from {1,p,...,p^(k−1)}. Reduction modulo n is not needed for a single exponent, as (p−1)p^(k−1)<n. If fewer than k such exponents gave a closed walk, their total digit budget would be less than k(p−1). Cycle carries replace p copies of p^j by one copy of p^(j+1), using 1 at the wraparound. This strictly reduces the number of copies, never making the list empty. A nonempty vector of digits bounded by p−1 with residue zero mod n must be the all-(p−1) vector, exceeding the original budget. So there are no shorter cycles. The support includes every (p−1)p^j, with coefficient −1, and taking each once gives a simple k-cycle. Thus the girth is exactly k.

For every set J of fewer than k names, the principal determinant det((I−P)[J,J]) is exactly 1 in F_p: no nonidentity permutation can contribute without a short cycle. At p=2 this is exactly the original trace projection. At p=3,k=4 it gives a rank-27, 80-name no-short-cycle bank modulo 3.

## One integral frame for finitely many primes

Choose a nonempty finite set of primes `P0`, a positive rank r divisible by p^(k−1) for every p∈P0, and a common size at least
```
max_(p∈P0) (r/p^(k−1)) (p^k−1).
```
Over each p take that many copies of its trace block and pad with zero names to the common size. Each resulting projection has rank r and is conjugate to diag(I_r,0). Choose a conjugating matrix of determinant one by rescaling a basis vector, which commutes with the diagonal idempotent. These finitely many conjugators lift simultaneously to a single integral special linear matrix: over each field, elementary matrices generate SL; lift an elementary coefficient by CRT so it agrees at its own prime and is zero at the other specified primes; multiply the lifted lists. Conjugating diag(I_r,0) by that one matrix gives the required integral projection and, by taking its first r columns and the corresponding rows of the inverse, a precommitted integer bank. Each deletion of fewer than k names is invertible at every specified prime.

## Why these local marks necessarily lose some new prime

Suppose the specified set includes an odd prime. The integral projection just constructed, or *any* integral projection reducing to the same local trace projection at that prime, has each diagonal entry zero modulo that odd prime. Its single-deletion determinants are therefore 1 modulo that prime. If all the integral single-deletion determinants were units ±1, they would all have to be +1. That would make every diagonal entry exactly zero, contrary to the positive integral trace r. Consequently at least one single-deletion determinant is a nonunit. It is nonzero and prime to every specified prime, so it introduces a bad prime outside the chosen set. This is why enlarging the local bank by CRT does not converge to a proof of integral unimodularity. The nonsymmetric binary Paley lift can work over Z precisely because nothing at the binary place forbids its negative deletion signs.

This glues local projections for a finite bank in an ordinary integral lattice, not the variable-depth Lean operators or a cross-prime Frobenius action.
