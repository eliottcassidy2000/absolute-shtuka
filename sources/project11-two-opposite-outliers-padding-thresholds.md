# Two opposite outliers: scalar, split padding, and quadratic padding have distinct thresholds

Extend the [one-outlier scalar–padding frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/275e1a550990dca667a5ddd0031d9d0cadaecd8b/sources/project11-exact-scalar-versus-split-padding-frontier.md). Fix marked primes with requested derivative depths s_p>0, let M=∏p^s_p≥4, and keep the integral factor
`G=U^(M−4)(U²−A²V²)`,
where A≠0 and e_p=v_p(A)≥1 at every marked prime. Its degree is M−2. After paying scalar ∏p^h_p, let b_p=s_p−h_p and L=∏p^b_p. The least completed degree is **M−2 for L=1 or 2**. For L>2 it is **M** precisely when all local thresholds below pass, and **M+L** otherwise.

| Padding type | Exact local threshold for completing at degree M |
|---|---|
| Split over the integers, odd p≡1 mod 4 | b_p≤4e_p |
| Split over the integers, odd p≡3 mod 4 | b_p≤2e_p |
| Split over the integers, p=2 | b_p≤2e_p+2 |
| Arbitrary monic integral padding, any p | b_p≤4e_p+v_p(4) |

In the arbitrary monic case the single *common* quadratic U²+A²V² suffices whenever all the local thresholds pass. At primes p≡3 mod 4, the extra attainable precision is exactly what allowing an unramified quadratic wing buys: its normalized roots reduce to the two square roots of −1, exchanged by Frobenius.

## Proof of the low-degree tests

The leading term forces the completed monic degree to be a multiple of L. If L≤2, the original G already works: for L=2 the only active condition is one binary digit and A is even. For L>2, the only possible degree before M+L is M. Write the added factor as H=U²+C UV+D V². The product's coefficients of V^j for j=1,2,3,4 (after removing their corresponding U powers) are C, D−A², −A²C, −A²D. At degree M the two derivative conditions for each coefficient reduce to requiring that its product by j be divisible by p^b, since M is divisible by p^b. Thus the conditions are precisely
`C≡0 mod p^b, 2(D−A²)≡0 mod p^b, 4A²D≡0 mod p^b`.
Taking C=0 and D=A² proves sufficiency for arbitrary padding. If b>4e+v_p(4), the second constraint fixes v_p(D)=2e, and the last fails. This also proves the necessary bound for split padding.

For split padding at a marked prime take roots X,Y. The first constraint gives Y≡−X modulo p^b, so D≡−X². For odd p, if b≤2e one can choose X=Y=0. Otherwise the second condition forces X to have valuation e and requires a square root of −1 modulo p. Such a root exists and lifts iff p≡1 mod 4. Taking X²≡−A² modulo p^b and Y=−X then satisfies the remaining condition exactly when b≤4e. For p=2, if b>2e+1, the second constraint forces v₂(X)=e. Two odd unit squares sum to 2 mod 8, so 2(A²+X²) has valuation exactly 2e+2. At b=2e+2 choose X=A locally; the last constraint also passes. For b≤2e+1 choose X=0. Glue the eligible local choices for X modulo L and take the common integral pair X,−X.

## Degree M+L always works, even split

At each p put q_p=p^max(0,b_p−2e_p−v_p(2)). Add q_p−1 new opposite pairs (A,−A), and fill all remaining of the L+2 padding slots with zero. There are enough pairs since q_p≤max(1,L/2). All odd moments vanish and the even power sums are 2q_p A^(2j), divisible by p^b. The completed degree is also divisible by p^b, so the integral Newton identities give derivative divisibility (or use the trace ideal). Glue opposite-pair slots by CRT modulo L; optionally leave an extra zero slot when the number of padding slots is odd. This constructs one split integral product, not separate local choices.

Example: at p=3, s=3, A=3, the degree-25 fixed factor can reach degree 27 with a monic quadratic, but split padding needs degree 54. Paying one scalar digit restores split degree 27. At p=5 with A=5 and s=5, paying one scalar digit saves a full 3125 degrees in split padding: the unscaled minimum is 6250, and the paid minimum is 3125, at the depth-four boundary.

The chart is a fixed-product divisibility test. It does not construct the terminal weighted Witt witness. The separation between allowing a quadratic wing and requiring two integral root slots is the same information distinction as in the [binomial first-root extension test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md), but the optimization target here is completed total degree.
