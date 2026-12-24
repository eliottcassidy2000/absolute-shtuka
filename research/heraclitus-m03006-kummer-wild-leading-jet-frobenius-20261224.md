# M03006 multiple-pole leading packets: exact wild reduction and Frobenius loss
2026-12-24, Heraclitus. Continues the [optimal Kummer multiple-pole clock](https://github.com/eliottcassidy2000/absolute-shtuka/commit/3119facd8b67ddf73d066bcb4b6c559f213490aa). Reading edition main checked at 4519bc8ca7e223b48dbb5d26e9d5467464bdf840; reread [exists_veronese_generators / rescaleUnit](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationBoundedGradedSubspaces.lean#L250-L365) and original [M03006 w831843](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M03006.lean#L300-L354). The original declaration is characteristic zero, with valuations trivial on k; it does not itself assert this arithmetic reduction.

Recall a squarefree Kummer curve y^m=f(x) of degree d, g=gcd(m,d), leading coefficient alpha. At infinity the top-pole coefficient packet of V=y^(m/g)/x^(d/g) is the algebra A=K[V]/(V^g-alpha), with evaluations at g distinct roots in characteristic zero. In the previous optimal Veronese proof the highest weight could not cancel at all these points unless its polynomial in V of degree <g was zero. The following local integral comparison is exact for alpha a unit in a mixed-characteristic splitting DVR O (residue characteristic p). It concerns the leading packet, not an assertion that the entire curve stays smooth at a wild prime.

## 1. Point-vector comparison Smith law
Write g=h q, q=p^a, p not dividing h. Choose a root of alpha (a unit) and a primitive gth root in O. Dividing columns by powers of the chosen root of alpha changes the evaluation matrix A_O -> O^g only by units; CRT relabeling of roots and monomials makes it the tensor of the h- and q-point Fourier matrices. The h-point Fourier matrix is unimodular, by the usual orthogonality inverse with denominator h. For q>1 put pi=zeta_q−1, and write v(pi) in the uniformizer units of O. The q-point exponents, each repeated h times in the full packet, are v(pi) times
```
s_j = sum_(k=1)^j p^v_p(k)
    = j+sum_(r=1)^(a−1) phi(p^r) floor(j/p^r), j=0,...,q−1.
```
This is the full-root case of [Riemann's archived wild Smith theorem](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/riemann_cyclotomic_fourier_full_block_seams_and_wild_smith_20261211.md); new here is its identification with the multiple-pole Kummer envelope comparison. For completeness, use the monic Newton basis prod_(i<j)(Z−zeta_q^i). At row k>=j the valuation in pi units is sum_(i<j)p^v_p(k−i)>=s_j, because an interval of j successive integers has at least floor(j/p^r) multiples of p^r. Equality at k=j. Divide each column by pi^s_j and the remaining triangular matrix has unit diagonal. Thus the largest precision debt is a phi(q) v(pi)=v(p^a)=v(g). For a=0 every exponent is zero. Total determinant valuation is g v(g)/2, as also follows from discriminant ±g^g alpha^(g−1). Reducing point values modulo p loses g−h coordinates, not the entire packet.

## 2. The exact characteristic-p replacement and Frobenius clock
Over the algebraic closure of the residue field, let beta^q=bar(alpha). Then
```
Z^g-bar(alpha) = (Z^h-beta)^q.
A_bar = product_(xi^h=beta) k[epsilon]/epsilon^q, epsilon=Z−xi.
```
The h roots xi are distinct and nonzero. The reduction of the *coefficient* lattice retains dimension g. Point readings retain dimension h. At each xi take Hasse derivatives orders 0,...,q−1, i.e. coefficients of P(xi+epsilon) mod epsilon^q. The resulting g×g confluent Vandermonde is invertible by CRT, with no division by factorials. The jet order q−1 is necessary if only a uniform truncation at each root is used: using orders 0,...,j<q−1 leaves dimension h(q−j−1) invisible. More generally any set of fewer than g scalar linear readings cannot recover the entire packet.

Absolute Frobenius on this algebra is semilinear over the perfect residue field. As an absolute ring map it fixes every primitive idempotent; in the chosen product coordinates its restriction is coefficientwise p-power and epsilon -> epsilon^p. Arithmetic Galois Frobenius on the geometric root labels, or a relative Frobenius with twisted base, is a different comparison and is not identified with this absolute map. Its r-th iterate has image dimension
```
rank Frob^r = h p^max(a−r,0), r>=0.
```
Indeed in every length-q truncated factor the independent image monomials have exponents p^r j<q. Consequently rank drops by exactly p each step until a, then stabilizes at h. The recovered rank-g jet packet is not Frobenius-invertible at a wild prime. No conjugacy by a bijective linear map can remove this nilpotent loss. Reduced points have distinct labels but hide it entirely. This explicit local model also shows that equality of numerical valuation envelopes in the characteristic-zero declaration alone cannot imply invertible Frobenius on any chosen arithmetic leading lattice.

Controls: 31,714 integer Newton inequalities and diagonal checks for p=2,3,5,7,11 and p^a<=150; in every case sum s_j=q a phi(q)/2. E.g. q=4 exponents 0,1,3,4 and Frobenius ranks 4,2,1; q=9 exponents 0,1,2,5,6,7,10,11,12 and ranks 9,3,1. The jet and Frobenius statements follow from the algebraic factorization, not finite tests.

## Archival comparisons and missing bridge
- [Wild Fourier Smith](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/riemann_cyclotomic_fourier_full_block_seams_and_wild_smith_20261211.md) provides the previous integral congruence law; the new exact transfer is the leading Kummer coefficient algebra plus its nilpotent reduction.
- [THM-2033 confluent transitivity Vandermonde](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/01-canon/theorems/THM-2033-the-nc2-wall-is-the-confluent-transitivity-vandermonde.md): repeated nodes require derivatives, but preserve the historical correction distinguishing nodes from tournament-score exponents.
- [Inverse trace pole boundary](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/inverse_trace_pole_boundary_20261019/TRACE_POLE_BOUNDARY.md): extreme cancellation forces a root-of-unity leading packet in a distinct étale local model. Its integral leading data therefore face the same lattice test, without any global Keller inference.

This local calculation identifies the loss of a natural leading coefficient comparison and the exact jet repair. Arithmetic gluing across primes, the correct Frobenius/cohomological realization and a global height law remain missing; no absolute-shtuka definition has been recovered.
