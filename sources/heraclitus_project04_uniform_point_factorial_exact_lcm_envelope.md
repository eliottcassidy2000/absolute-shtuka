# Project 04 uniform point assembly: exact least common multiple, not factorial

The [reading edition's field-bound map #1003](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/ff683960cf1963060ab6db9ee065ca4765deb9dc) is unchanged since the last pass. Follow [M44144:66](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M44144.lean#L66) to [M20565 w411932](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M20565.lean#L19-L55), independently of the earlier [affine box-budget improvement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f54d05d8df6d68da5e56a5cbd974e131d71ed0b/sources/heraclitus_project04_box_descent_exact_dimension_affine_bound.md).

## Exact interface and smallest universal witness

[M20565 w861019, lines 14–18](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M20565.lean#L14-L18) chooses s large enough for three explicit lower bounds, and then `f(n,m)=(2C(n,m)+B(s))!`. Its conclusion asks for positive f, the growth ceiling, and divisibility `l | f` for positive l satisfying either `l≤2C(n,m)` or `l≤B(s)`. Keep the same s and put N=max(2C(n,m),B(s)). Replace its f by
```
L_N=lcm(1,2,…,N), with L_0=1.
```
The tested union is exactly [1,N], so this is the least witness at the stated divisibility interface. It remains below the *same* original growth ceiling because it divides the old factorial. An equivalent direct computation retains only the top prime power of each prime ≤N, not each requested level or the redundant intermediate powers. The minimality is for the interface as stated, not a claim that every abstractly allowed level actually occurs in the geometric theorem.

In the caller, the n=0 branch bypasses the divisor. On n>0 the source chooses the least positive geometric level l, and `w584089` transports it upward using precisely the proof `l | f(n,m)` and positivity. The two branches bound l by 2C or B(s), respectively. No step needs the factorial product's multiplicities. As a separate check, the earlier [M38482 w445910](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M38482.lean#L60-L111) chooses `m₁*(2C)!`; its small-level branch uses divisibility from l≤2C and the other branch uses m₁ dividing the product. The positive lcm of m₁ and L_(2C) satisfies both calls and is the least positive integer meeting these two scalar obligations.

## Elementary size bound without a prime-counting asymptotic

For N≥1, L_N≤4^(N−1). If h=ceil(N/2), a prime whose top retained power p^a is new above h has p^(a−1)≤h; the quotient L_N/L_h therefore charges at most p once. The top power contributes one to the p-adic valuation of binom(N,h) by the floor formula, and all other powers contribute nonnegatively. Thus the quotient divides binom(N,h). For even N the binomial is at most 2^N; for odd N it is at most 2^(N−1) because there are two equal central coefficients. Induction, with L_1=1, gives 4^(N−1) in both parity cases. The envelope has O(N) bits, whereas the same-N factorial has Θ(N log N) bits even before the extra cost of replacing max with sum. This is an output-size saving, not an efficient implementation of every source branch or a replacement for the source growth calculus.

The next consumer [M86168 top](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M86168.lean#L12-L30) uses a positive-multiple rule to carry lower dimensions forward. This shows a further lcm recurrence is admissible at the divisibility level, but its new closed-form Ackermann cutoff is not established here. No fresh Lean compilation and no recovery of a global Frobenius comparison datum.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
let L=1n,F=1n;
for(let n=1n;n<=200n;n++){
 L=lcm(L,n);F*=n;
 if(F%L||L>4n**(n-1n))throw Error("growth envelope");
 for(let i=1n;i<=n;i++)if(L%i)throw Error("failed divisor");
 for(const b of [1n,3n,12n,97n]){
  const V=lcm(L,b);
  if(V%b||V%L||(b*F)%V)throw Error("older caller");
 }
}
```
