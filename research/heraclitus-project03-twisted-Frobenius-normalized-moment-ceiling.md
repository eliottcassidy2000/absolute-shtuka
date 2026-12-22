# Nontrivial Frobenius changes the collective Hermite ceiling

Dec 22, 2026. This extends Shannon's [all-depth chart](https://github.com/eliottcassidy2000/absolute-shtuka/commit/80b9b456a652f1b3d8a9f36ff780893dbe6e2116) and [descent/CRT gluing](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b62e5a2fbfb87b98b8dcc19ee1e9502411621346) by removing the restriction f divides r. The cardinality-only ceiling then fails in BOTH directions. The replacement is a marked inverse-Frobenius interpolation register.

## Theorem

Let O be unramified of degree f over Z_p, k=F_Q, p odd, m=p^r with r>=1 (arbitrary), and let x_i be R>=2 distinct residue nodes. Write y_i=x_i^m, g_y(T)=prod(T-y_i). For lifts X_i of x_i define G(T)=prod(T-X_i), c_{i,u}=[Z^u]prod_{l!=i}(1+Z/(X_i-X_l))^(-m), h_i=c_{i,m-1}/p^r. Then h_i are integral. Define the nonempty support
    J={1<=j<=R-1 : A_j=sum_i x_i*y_i^(j-1)/g_y'(y_i) !=0 in k}.
The EXACT maximum over all lifts of C=min_i v_p(h_i) is
    C*=min_{j in J} v_p(j).
For every 1<=ell<=C*, the number of lifts modulo p^ell with C>=ell is
    Q^[(ell-1)+sum_{j=1}^{R-1} min(ell-1,v_p(j))].
For ell>C* the count is zero. For a Frobenius-stable constellation, restricting to Frobenius-compatible lifts changes Q to p, with the same ceiling and the same exponent. In particular, no residue-field degree divisibility hypothesis is needed.

## Proof

Use Shannon's normalized moment N_j=p^(-v_p(j)) M_j with M_j=sum_i G'(X_i)^(-m) X_i^(mj) h_i, for 1<=j<=R-1. M_0=0. The coefficientwise residue identity used in that proof does not require f|r: for 1<=v<=m-2 the middle term has p-divisibility because v_p(v)+v_p(m-1-v)<=r-1; for v=m-1 the divided binomial is the unit u_j=binom(mj,m-1)/p^(r+v_p(j)), reducing to j/p^v_p(j). Thus on the whole unit-difference chart
    N_j = -u_j sum_i X_i^(m(j-1)+1)/G'(X_i)^m + p*(integral analytic function).
The crucial change is its residue: N_j mod p=-u_j A_j, not necessarily zero for j<R-1. Indeed G'(X_i)^m reduces to g_y'(y_i). Its differential mod p in a lift displacement z_i is
    dN_j=-u_j sum_i y_i^(j-1) z_i/g_y'(y_i).
Keep ALL R-1 rows, including the terminal row. Fix any one named physical coordinate; this reduced Jacobian is the full square Vandermonde on the R-1 remaining y_i, times unit row and column factors. Hence the R-1 normalized moments are independent Hensel coordinates on their prescribed residue classes, bijective at every digit precision. No need to fix two coordinates in the twisted case. J is nonempty: if all A_j vanished then the vector (x_i/g_y'(y_i)) would belong to the one-dimensional kernel of the truncated Vandermonde, spanned by (1/g_y'(y_i)), forcing all x_i equal.

The full M_0,...,M_(R-1) comparison on X_i^m is invertible over O, so C=min_j v_p(M_j). Every nonzero A_j forces valuation v_p(M_j)=v_p(j) for ALL lifts. Conversely choose N_j=0 for all A_j=0 and any lift of its required residue for all A_j!=0. Hensel proves simultaneous attainability. At digit ell, if ell<=C*, each j with a_j=v_p(j)<ell has A_j=0 and requires N_j=0 modulo p^(ell-a_j); all others are unrestricted. Each coordinate contributes Q^min(ell-1,a_j), and the fixed-anchor freedom contributes Q^(ell-1). This proves the formula.

For Frobenius-compatible lifts, the marked tangent space descends to a free rank-R Z_p module (one unramified ring of rank orbit length per orbit). Symmetric N_j have values in Z_p. The descended derivative has rank R-1 because its scalar extension is the displayed matrix; choose one integral kernel parameter and a complementary rank-R-1 module. Hensel over Z_p works with any prescribed kernel parameter. The same independent count now has base p. No averaging by the field degree.

If f|r then x_i=y_i, A_j=1[j=R-1] by barycentric interpolation, recovering Shannon's earlier ceiling exactly; the last nonzero-residue coordinate contributes another ell-1 free digits, accounting for the two-anchor version.

## A global cardinality counterexample: the full residue field

Let R=Q and take ALL x in k. Write a=(-r mod f) in {0,...,f-1}. Then x=y^(p^a), g_y(T)=T^Q-T and g_y'=-1. By the multiplicative power-sum law
    A_j=1[j=Q-p^a]  (1<=j<=Q-1).
Thus C*=a, independent of the cardinality defect v_p(Q-1)=0. For p=3,f=2,r=1,R=9 the optimal credit is 1 although the cardinality law predicted zero; p=3,f=3,r=1,R=27 has optimal credit 2. Conversely, in F9 at R=4 or 7 and r=1, every constellation has C*=0 although v_3(R-1)=1 (finite census below). So cardinality alone is not a valid register once Frobenius twists the marked nodes. The finite CRT construction can include primes with p not dividing R-1 when their prescribed twisted chart has positive credit; its modulus must use C* instead, and the previous linear height bound no longer follows from R-1 alone.

## Exact independent small arithmetic replay

Use O/(9)=(Z/9)[i]/(i^2+1), residue F9, p=3 and r=1. Enumerate all 502 subsets of size >=2; compute A_j by finite field product inverses. The categories by R and C* are (2,0):36; (3,0):84; (4,0):126; (5,0):126; (6,0):84; (7,0):36; (8,0):9; (9,1):1. Frobenius-stable subcounts: 6,10,12,12,10,6,3,1. For each subset order residues lexicographically by address a+3b, and test four literal lifts X_i=x_i+3((i+t) mod 3)+3*((2i+t) mod 3)i for t=0,1,2,3 (here the final i is the quadratic generator, and the indexed i in the shifts is the position). Direct formula at m=3:
    h_i=2 sum_{j!=i}(X_i-X_j)^(-2)+3 sum_{j<k, j,k!=i}[(X_i-X_j)(X_i-X_k)]^(-1).
All 2,008 valuations modulo 9 agree with C*. Compute unit inverses by exponent 23 modulo 9, since the unit exponent divides 24; in F9 use exponent 7. These tests do not claim a literal higher-digit replay in F27; that case follows from the proved chart.

## Three archival routes

- [D5 marked Kummer normal slice and Frobenius flux no-go](https://github.com/eliottcassidy2000/math/commit/92824d5f0739f6fc9c13692647fc14bfeda1a51e): its mod-13 telescope creates an actual Frobenius first integral and loses a characteristic-zero obstruction. Here too the Frobenius mark, not just dimensions, changes which moment survives; the two cohomology objects are not identified.
- [Sporadic Keller coordinate dichotomy, degree-bounded interpolation](https://github.com/eliottcassidy2000/math/commit/eb8e7e49faf77c0098c414d7264c082d5353cd6d): the exact finite interpolation certificate recovers a polynomial with a known degree bound, not a sampled statistic. Here A_j are the coefficients at infinity of the unique degree<R inverse-Frobenius interpolant divided by g_y, and its entire support determines the valuation.
- [S208 braid arrangement / confluent Vandermonde localization](https://github.com/eliottcassidy2000/math/commit/c397be932819171ef4af5516be9d2abcef76630a): distinct nodes are the open braid chamber; retaining the full Vandermonde after dividing rows recovers independent local coordinates instead of counting the singular special-fiber matrix.

This is a local equidistant auxiliary comparison; no claim that it yields a source-selected global absolute shtuka or settles any of the major conjectures.
