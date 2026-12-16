# Optimal reserve support can jump up and down on one fixed precision tower

The [one-digit support overhead](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3f57756db899ec8e0898608f076fa01b340e257/sources/two-anchor-sharp-support-overhead-every-odd-prime.md) and the [genuine-principal single-jump feasibility theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b573e162cab8c800f79e8533d8e2fea55259794a/sources/two-anchor-genuine-principal-precision-single-jump.md) address different things. Here there is one fixed rational multiplier, one fixed set of anchors, and one fixed reserve. A singleton-sized block remains feasible throughout, but the determinant optimizer can switch **sparse → dense → sparse** on consecutive principal digits. The middle support inflation can be arbitrarily large.

## Exact finite-depth construction for any odd p

Choose k≥2, N=p^k, L=(N−1)/2, B≥2 and A=(L−1)B−1. Split the reserve into A first-block and B second-block primes. At fixed tame primes impose equality within each block **modulo N**, one equality per nonleading member. This is realized by choosing distinct ℓ≡1 mod N with primitive order-N generators, assigning a generator and its inverse to the two coordinates of the row, and assigning 1 to other reserve primes at that place. Put D=p∏ℓ and keep the rational multiplier tau=1+D. Because v_p(D)=1, tau generates the principal units modulo p^(j+1) at every depth j.

At the principal place, prescribe the prime residues modulo p^(k+2) by assigning logarithm 3 to the first leader, logarithm b=L^(-1) mod p^(k+1) to the second leader, and zero to every other reserve prime, all in base tau. Thus at depths j≤k, writing y,z for the common block exponents modulo p^j, the equation is exactly 3y−2z=1: L≡−1/2 mod N. At j=k+1 the equation is 3y+bz=1 modulo p^(k+1) on the leading exponents, while the tame block congruences remain at their original modulus N.

These CRT prescriptions are reduced residue classes. As in the [prime-weight realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b931d4a133dc7bc82f7f1fa601bd49276320fef/sources/two-anchor-prime-digit-sharp-support-factor-all-odd-primes.md), take all distinct reserve primes in (Y,2Y) for sufficiently large Y using the prime number theorem in fixed progressions. Exact determinants then respect every strict centered-weight gap discussed below: if the smaller weight is at most LB, choosing Y>2^(LB) is enough. Exponents are integers and signed products give primitive two-anchor frames.

- At each j<k, the minimum centered weight is B·(p^j−1)/2 on exactly the B second-block primes, with all their exponents (p^j−1)/2. Any nonzero first-block residue costs at least A, more than this. The centered lower bound is attained with identical actual exponents within each block, so it respects the unchanged stronger tame test.
- At j=k, the dense vector of all ones costs A+B=LB−1. The sparse vector y=0,z=L costs LB. The other possible absolute-one first-block residue is y=−1, which forces z=−2 and costs A+2B>LB; every other nonzero first-block residue has weight at least 2A>LB. Thus the dense vector is the unique determinant optimizer despite the B-prime feasible support. The support ratio is L−1/B.
- At j=k+1 the same sparse vector still realizes the target since bL≡1. Any vector of centered weight at most LB projects to either the dense or sparse solution at depth k, and can only be its original centered lift: the next lift of an exponent of magnitude L raises the weight, and changing any ±1 at the dense vector costs at least N−2>1. The dense vector now fails because 3+b≠1 mod p^(k+1): its equality would force −2L≡1, whereas −2L=1−N. So the unique optimum is sparse again.

The second leader alone is a generator of the principal group but can violate the fixed tame equalities when B>1. It is the whole second block with a **common** exponent that remains feasible even at every later finite precision: its leader's logarithm is a p-adic unit (from the first digit), and contributions from the other second-block primes are divisible by p. No optimality claim is made past the displayed transition.

## Literal three-prime example

The small case A=2,B=1 can be checked directly rather than using the general weight gap. Take anchors 0 and 57, rational multiplier 58, tame place 19, and fixed reserve (37567,10531,11173), certified prime by trial division. Their residues modulo 81 are (64,1,76) = (58³,1,58⁷), and their residues modulo 19 are (4,5,1), with 4 of order 9 and 5 its inverse. The exact minima, by enumerating centered exponent residues while retaining the full tame condition, are:

| Principal modulus | Minimizing exponent vector | Minimum determinant |
|---|---|---:|
| 9 | (0,0,1) | 11173 |
| 27 | (1,1,1) | 4420240774321 |
| 81 | (0,0,4) | 15584009169293041 |
| 243 | (−2,−2,1) | 1748727155013865000717 |

For a replay take discrete logs of each prime in the base 58 modulo p^(j+1) (here exhaustive multiplication of the principal unit subgroup), enumerate the first two exponents in the centered interval for p^max(j,2), retaining equality mod 9, and solve the third exponent from the log equation mod p^j. Center it and compare exact prime products. At j=1 one can restrict the first two to coincident centered representatives mod 3 because doing so attains every lower bound and the coordinate costs only increase under any other lift. The support alternates 1,3,1,3 on these four rungs, with no change of target or permitted primes.

## Three archive lenses

- [Grid-symmetric tournament fibres](https://github.com/eliottcassidy2000/math/blob/dcc77ec8bbd31351f30d99d98678e4ac0d40d25c/01-canon/theorems/THM-644-gridsym-fiber-law-and-anti-redei.md): a symmetry can remain allowed while its cheapest representative changes. The finite verification of the fibre is distinct from the general parity conjecture, just as feasibility here is distinct from the optimizer.
- [Riesz depth-ladder measurements](https://github.com/eliottcassidy2000/math/blob/ddca3e19c6d0d605fc9749f13b465e29cbdb73a5/05-knowledge/results/lrc14_riesz_depth_ladder_kps.out): increasing the number of levels does not simply multiply the observed effect. Here the change is an exact discontinuity in the chosen support, not an extrapolation from that numerical ladder.
- [MRB complex zero ladders versus Bott clocks](https://github.com/eliottcassidy2000/math/blob/483d085b5612128b56dc3709eb84683354b95a2b/05-knowledge/results/mrb_7_8_bott_phase_ladder_20261205/README.md): repeating an input rule is not periodicity of the selected output. The fixed rational mark and chosen support again give different clock data.

This stays in the two-anchor sector; it gives neither a common integral frame at all depths nor an unrestricted absolute-shtuka construction.
