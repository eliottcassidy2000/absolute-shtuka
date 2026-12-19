# A shared residue reservoir can fail in several directions at once

December 19, 2026. Extend [Euler's exact two-test law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba34a33e82a26ed3db61e28f8ea7de0d4253b7e8/research/euler-shared-residue-reservoir-two-lift-failure.md). In the same ordinary local model, let H tests share d=a+s columns in an a-dimensional deficit space, with s≥0, and give test i an independent private bank of b_i columns. Let K be the cokernel dimension of the shared bank.

Conditional on K=k the tests fail independently, with respective probabilities f_(b_i)(k) as in Euler's note. Hence the probability of simultaneous failure is exactly Σ_(k=1)^a P(K=k)Π_i f_(b_i)(k). For fixed sizes as q tends to infinity it is
```
M q^(−E*) (1+O(1/q)),   E*=min_(1≤k≤a) E(k),
E(k)=k(s+k)+Σ_i max(b_i−k+1,0).
```
Here M is the number of minimizing k. Conditioned on simultaneous failure, K converges to the uniform distribution on precisely those minimizers.

## Location of the dominant missing directions

The increment is
```
E(k+1)−E(k) = s+2k+1 − #(i : b_i≥k).
```
It strictly increases, by at least two at each step. Use the first nonnegative increment (or the right endpoint if all are negative); a zero increment gives exactly two adjacent minimizers. Thus M is always one or two.

For a≥2, one shared missing direction is uniquely dominant iff the number of nonempty private banks is less than s+3. At equality it ties with two directions. Above it, at least two directions dominate. When the private widths are all b, the minimizing k is a closest integer to (H−s)/2 after clipping to [1,min(a,b+1)]; an eligible half-integer gives the two-way tie. For example, take a=d=4 and private width 3. Three tests tie between k=1 and k=2 (failure begins at 2q^(−10)). Six tests are dominated by k=3 (failure begins at q^(−15)); the contribution from k=1 only starts at q^(−19). So the two-test mechanism does not persist under repeated coupled checks.

The proof uses the uniform matrix rank count: P(K=k)=q^(−k(s+k))(1+O(1/q)). Given k≥1, f_b(k)=q^(−max(b−k+1,0))(1+O(1/q)), including the case k>b when failure is certain. Each term therefore has leading coefficient one. Strict growth of the increments proves all statements about the minimizers. This depends on the tests using the same quotient frame and independent private columns. It is not a Frobenius compatibility result.
