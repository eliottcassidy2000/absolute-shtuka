# One wrong Project 03 sample at clean precision: odd-prime optimum and the binary exception

This continues the [one-erasure, order-p+1 test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d51e1f993273524372290fe57d52ee2c0bdf371d/sources/heraclitus-project03-one-erasure-p-plus-one-sharp-precision.md). The [pinned reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Edition/P/Roth/E/ExponentialPolynomialInitialVanishing.lean#L148-L172) uses exact initial vanishing. The theorem here is a finite-precision simple-root extension, not a claim that the Lean proof specified noisy reads or that its actual coefficients satisfy these hypotheses.

Let s=p+1, with distinct x_i in Z_p, all congruent to the same nonzero residue. Sample y_n=sum_i a_i x_i^n (a_i in Z_p) at distinct nonnegative integer times. Let V be the first s rows and D the largest denominator exponent in V^(-1). At common precision t+D, t>=1:

* For odd p, times 0,...,p+2 recover a mod p^t with two flagged erasures or one arbitrary wrong value. The p+3 reads and the precision are both optimal.
* At p=2, times 0,...,6 suffice at the same sharp precision. Seven is the universal minimum: for the single triple (1,3,5) no bank of six distinct nonnegative times works at clean precision.

For the equivalence of the two noise models, coefficient vectors inequivalent modulo p^t must differ at at least three positions modulo p^(t+D). A distance of at most two yields two ambiguous one-error neighborhoods, and distance at least three gives disjoint neighborhoods even though different higher coefficient lifts can encode the same target. Removing any two times when fewer than s+2 are read leaves a rational kernel with an integral vector having a unit entry. No bank at lower precision can beat the clean optimum: the first s rows determine every later row by an integral recurrence, and their worst Smith coordinate already gives ambiguity one digit below the budget.

## Odd primes: the two replacement columns

Scaling all nodes by the inverse of a common residue lift scales sample rows by units, so take x_i=1 mod p. Write y_s=sum_{m=0}^p c_m y_m and set c_{-1}=0. The next recurrence, after subtracting c_p y_s, is sum_m c_{m-1} y_m. Define Z_m=p^D V^(-1)e_m, which is integral. The interpolation formula and (X-1)^p=X^p-1 mod p give
```
Z_1,...,Z_(p-1) = 0 mod p,     Z_0 = -Z_p mod p.
```
Indeed each Lagrange numerator reduces to X^p-1, and the denominator scaling p^D divided by the Lagrange denominator is integral. If both extras are erased, nothing changes. With exactly one initial sample erased, the retained extra sample can replace it if its coefficient is a unit or if the denominator introduced by the replacement is canceled by Z_m.

For 2<=m<=p-1, c_m is congruent mod p² to its value for all nodes 1, because the linear correction in the elementary symmetric function is p times a multiple of binom(p,m). Thus v_p(c_m)=1 and the reduced slopes c_{m-1}/c_m for 3<=m<=p-1 are m/(m-2). Also c_0=-1, c_1=1, c_p=1 mod p. For the lone replacement y_(s+1), at m=1 one has c_p c_1+c_0=(sum x_i)e_p-e_(p+1). Writing x_i=1+p u_i shows this is p mod p²: the baseline is p, and its linear correction is p[p+(p+1)p] sum_i u_i, which vanishes mod p². At m=2 the replacement coefficient is a unit; the remaining cases follow from the slopes and endpoint units. The scaled inverse column argument then works for either extra sample: a single new column can be divided by a unit, or by p if the corresponding Z_m already contains p.

If two initial times i,j are erased, their replacement columns are C_m=(c_m,c_(m-1))^T. Divide columns 3,...,p-1 by p (and put that factor on their unknown y_m). The reduced slopes of columns 0,1,2,p are respectively 0,-1,infinity,0; those of the other columns are m/(m-2). These are all distinct except 0,p, so each other two-column system recovers the scaled unknowns at unchanged precision, and the corresponding Z_m cancels any scaling. For 0,p the determinant has valuation exactly one, since it is c_0 c_(p-1). The vector-valued row (Z_0,Z_p) is proportional mod p to the first row (c_0,c_p), so multiplying it by the inverse two-column matrix uses no denominator. Thus p^D a is recoverable at precision t+D in all cases. This uses the interpolation numerators: determinant valuation alone would report a penalty even on the exceptional pair.

## Binary: four time classes rather than a two-column slope chart

For s=3, row distributions in the recurrence chart reduce mod 2 to X^n in F_2[X]/((X-1)^3). Since X^4=1 there, all times in a class mod 4 have the same reduced row. Any three of the four distinct classes form a basis: the fourth is the sum of the first three and that is the only relation. The bank 0,...,6 has class counts 2,2,2,1, so two erasures leave at least three classes. An integral inverse in the recurrence chart achieves the clean precision.

For necessity take roots (1,3,5), where D=3. Mod 16 the rows repeat with period four. Any two time classes can be annihilated by a coefficient vector with a unit coordinate. For both even classes use (0,1,-1), and shift the coefficients by unit root powers for both odd classes. For a mixed pair, shift to times 0 and odd d in {1,3}; take c=1 and solve (3^d-1)b=-(5^d-1) mod 16, possible as gcd(3^d-1,16)=2, and take a=-b-1. The two largest classes of any six reads contain at least four of them, so this vector is invisible after erasing at most two. Scaling by 2^(t-1) proves failure for every precision target t at the clean digit budget of this triple.

The distinction resembles the [marked folded precision register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): one must follow the surviving coefficient, not charge all missing injectivity to the final read. Here the witness is a Lagrange numerator in an exponential sampling chart; it is not an implication for differential folds on actual primes.

## Exact integer replay

This checks maximum inverse denominator depths by cofactors, not rounded determinants. In the binary rectangular case it searches the surviving subbanks.
```python
def det(A):
    A = [r[:] for r in A]
    n = len(A)
    sign = prev = 1
    for k in range(n-1):
        pivot = next((i for i in range(k,n) if A[i][k]), None)
        if pivot is None: return 0
        if pivot != k:
            A[k], A[pivot] = A[pivot], A[k]
            sign = -sign
        for i in range(k+1,n):
            for j in range(k+1,n):
                A[i][j] = (A[i][j]*A[k][k]-A[i][k]*A[k][j])//prev
            A[i][k] = 0
        prev = A[k][k]
    return sign*A[-1][-1]

def vp(x,p):
    if x == 0: return float('inf')
    k = 0
    while x%p == 0: k,x = k+1,x//p
    return k

def loss(X,T,p):
    A = [[x**n for x in X] for n in T]
    D = det(A)
    if D == 0: return float('inf')
    m = min(vp(det([r[:j]+r[j+1:] for r in A[:i]+A[i+1:]]),p)
            for i in range(len(A)) for j in range(len(A)))
    return vp(D,p)-m

from itertools import combinations
for p in (2,3,5,7,11):
    for h in (1,2):
        X = [1+p**h*i for i in range(p+1)]
        s = len(X)
        d = loss(X,range(s),p)
        bank = tuple(range(s+(4 if p==2 else 2)))
        assert max(min(loss(X,U,p) for U in combinations(T,s))
                   for T in combinations(bank,len(bank)-2)) == d
```
