# Exact Artin ambiguity rank for rational factors along a prime-chain erasure

Here is a rational-sector companion to the [prime-chain permutation result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md) and the [rational single-trace result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47795063c976c53fce61e46df5ab733ea1b75fc6/sources/artin-one-missing-trace-rational-and-exact-order-thresholds.md). Suppose the known order is a divisor of m=p^J M, p not dividing M, and the erased traces are d p^j for a fixed d|M and j in E. The rank read T(m) is retained. Put R=rad(M/d) and k=omega(R).

For a maximal erased interval [a,b], the exact costs are
```
closed (b<J):    d phi(R) 2^k phi(p^(a+1))
terminal (b=J):  d phi(R) 2^(k-1) p^a.
```
The threshold is the minimum of these costs. Terminal intervals occur only if k>=1. In particular in the rational order-12 example erasing traces 2 and 4 jointly gives rank **4**: **2V_1+2V_2 versus V_3+V_6**. Losing trace 2 alone costs rank 8. These are rational local factors, not claims for arbitrary complex characters or arithmetic holomorphy.

## Transform the same erased chain into a weighted suffix register

Let A_j denote the trace difference at d p^j with A_{-1}=0. By the linked integral divisor-basis calculation, write
```
A_j-A_(j-1) = d R p^j x_j,     x_j an integer.
z_i = sum_(j>=i) x_j,          z_(J+1)=0.
w_0=1, w_i=phi(p^i) for i>=1.
```
After expanding the signed permutation coordinates in rational cyclotomic irreducibles, the coefficient at p^i times a divisor of dR separates: the p-leg is z_i, and the other legs give the same signed product of p'-1 factors as in the one-trace rational calculation. Summing absolute cyclotomic dimensions multiplies Σ w_i |z_i| by d phi(R) 2^k. The positive and negative ranks are equal (the rank read is retained), so the first common rank for this trade is half that quantity.

The retained-read constraints in this basis are exact:
```
A_t / (dR) = sum_(i=0)^t w_i z_i - p^t z_(t+1).
```
They follow by summation by parts. In particular, before the first nonzero A_a, the prefix z_0,...,z_a is constant. A nonzero trace at a forces z_a != z_(a+1).

## Sharp lower bounds even if different erased runs interact

Take the *first nonzero* erased trace at exponent a. If its run reaches J, either the constant initial z is nonzero and the weighted norm is >=p^a, or it is zero and the entry z_(a+1) weighs at least phi(p^(a+1))>=p^a. In either case this is no smaller than the cost evaluated at the beginning of that terminal run. The second case requires a<J; at a=J the nonzero trace already forces nonzero initial z.

Otherwise let t, t>=a+1, be the next retained read. If z_(t+1) !=0 then the partial signed mass has size >=p^t, and its next coordinate costs at least phi(p^(t+1)). The norm is at least p^(t+1)>=2 phi(p^(a+1)). If z_(t+1)=0, the partial signed mass vanishes. A nonzero early constant is then divisible by p-1 because the remaining weights are multiples of phi(p^(a+1)), so its signed mass is at least phi(p^(a+1)). If the constant is zero, the first nonzero coordinate has at least that weight directly. Either way cancellation requires as much weight of the opposite sign. Thus the weighted norm is at least 2 phi(p^(a+1)), even if later runs are available to save cost. Evaluating at the actual start of the closed run only lowers the bound.

For attainment in a closed run beginning at a, let x_a=p and x_(a+1)=-1, with all other x zero. The trace jumps once and immediately returns; the weighted norm is exactly 2 phi(p^(a+1)). For a terminal run take x_a=1 and all others zero, giving norm p^a. Taking positive and negative cyclotomic multiplicities realizes the two factors, and adding common trivial summands gives every larger rank.

For m=12,p=2,d=1 and erasures at exponents 1 and 2, the terminal construction has signed permutation trade three 2-cycles minus one 6-cycle. Expanding its rational coefficients cancels common irreducibles and leaves exactly the rank-four pair displayed above. This is the gain from observing the same Frobenius through rational eigenvalue sectors rather than requiring separate nonnegative orbit counts.
