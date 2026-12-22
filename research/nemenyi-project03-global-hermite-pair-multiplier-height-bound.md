# Project03: global Hermite pair multiplier with multiplicity-sensitive house

This extends the [row/jet Cramer estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31820a16e09995a3673b452942735232c40e5674/research/heraclitus-project03-cramer-row-jet-height-factorization.md) and [exact local Hermite denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md). The local formula separates units from colliding differences; here a single explicit integral multiplier glues all places and retains a substantially smaller global house in the repeated-root regime. It is a replacement existential witness for the mathematical interpolation specification of M29836.w414228, **not** the original determinant, an optimal denominator, a Lean rebuild, or a global arithmetic proof.

## Statement

Let distinct nonzero algebraic integers alpha_i (1<=i<=r) have house <=H=M+1, m_i>=1, N=sum m_i, M>=0. The first N initial values b_k are algebraic integers of house <=M. Write their unique exponential-polynomial interpolant as sum_i P_i(k) alpha_i^k, deg P_i<m_i. Set
```
F = (max_i m_i - 1)!
C = sum_{i<h}(m_i+m_h-1)
A = C + N-r = rN-r(r+1)/2
            = N(N-1)/2 - (N-r)(N-r-1)/2
Delta = F * product_i alpha_i^(m_i-1)
          * product_{i<h}(alpha_h-alpha_i)^(m_i+m_h-1).
```
Then Delta is nonzero integral, and every coefficient of Delta P_i is integral. At every complex embedding,
```
|Delta| <= F 2^C H^A
sum_{j=0}^{m_i-1} |[k^j] Delta P_i|
  <= M F 2^C H^A * sum_{j=0}^{m_i-1} 2^j binom(N-1-j,m_i-1-j).
```
The second bound controls the sum of coefficient houses at each simultaneous embedding, hence also the house of each coefficient. For an integer radius covering both multiplier and coefficients, use H F 2^C H^A times the largest displayed binomial sum. No denominators are left over.

Unlike the Cramer height with H exponent S=N(N-1)/2, this removes binom(N-r,2) powers of H. In the all-simple branch r=N there is no H-exponent improvement (use the existing sharper Hadamard bound instead). With N=10, m=(5,5), A=17 instead of S=45, C=9, F=24, binomial sum 386 on both roots. At M=2,H=3 the joint coefficient bound using M (also dominating the multiplier) has log10 about 15.09. This compares to the old order-only ~154.27 and the row/jet-sensitive Cramer bound. The gain comes from *changing the common multiplier*, not merely sharpening the estimate on the same Cramer numerator.

## Hermite cardinal interpolation and integrality

Use the moment functional L_b on polynomials of degree <N with L_b(X^k)=b_k. Let
```
Q_i(X)=product_(h!=i) (X-alpha_h)^m_h,
t_{i,l}=[Y^l] 1/Q_i(alpha_i+Y).
H_{i,j}(X) = (X-alpha_i)^j Q_i(X)
              * sum_(0<=l<m_i-j) t_{i,l}(X-alpha_i)^l.
```
These are the Hermite cardinal polynomials, having Taylor-coefficient 1 at jet (i,j), zero at every other jet of order <m_h. Consequently the unique ordinary-power coefficient polynomial satisfies
```
P_i(k)=sum_(j<m_i) L_b(H_{i,j}) alpha_i^(-j) binom(k,j).
```
This is standard interpolation on the exact source matrix: apply the Taylor evaluation functionals to X^k and use its Hermite expansion.

Expand t_{i,l} by the negative binomial series:
```
t_{i,l}=sum_(sum_h s_h=l)
 product_(h!=i) (-1)^s_h binom(m_h+s_h-1,s_h)
                      /(alpha_i-alpha_h)^(m_h+s_h).
```
Every exponent m_h+s_h <= m_h+m_i-1-j, so the corresponding pair factors in Delta pay all differences. Alpha_i^j divides the designated root factor of Delta, and j! divides F. After multiplying each term of P_i by Delta, all factors are algebraic integers, including the coefficients of (k)_j=j! binom(k,j). This proves simultaneously integral coefficients at all places without summing local valuations. (When r=1 the inverse product is 1 and only l=0 contributes.)

## House bound by cancellation before estimation

Fix one embedding. Write n_i=N-m_i. For a term indexed j,l and a composition of l, first divide the explicit difference and alpha powers out of Delta. The remaining difference factors have total degree C-n_i-l and modulus <=(2H)^(C-n_i-l); the remaining root powers are bounded by H^(N-r-j). The polynomial factor (X-alpha_i)^(j+l) Q_i(X) has coefficient absolute sum <=(1+H)^(n_i+j+l) <=(2H)^(n_i+j+l). Multiplying these three charges yields H^A 2^(C+j), independently of l. The functional L_b costs <=M times that absolute sum. Finally the coefficient absolute sum of (k)_j is j! (evaluate the absolute coefficient polynomial at 1), so the division by j! costs no additional factor in this norm. The residual F remains.

For fixed j, sum the positive composition coefficients over 0<=l<m_i-j. Their generating function is (1-x)^(-n_i), hence the truncated sum equals binom(N-1-j,m_i-1-j) by the hockey-stick identity. With n_i=0 it equals 1, the same displayed binomial. Summing j proves the claimed bound. This argument is uniform over embeddings and expressly preserves the degree cancellation that an independent norm for numerator and denominator would lose.

## Exact integer replay

161 deterministic integer-root fixtures, arbitrary positive multiplicities up to four per root with total order up to ten, and 851 coefficient checks. Rather than use the constructive Hermite coefficients, independently compute each original Cramer numerator, multiply by Delta, divide by det V, and verify integrality and bounds. All checks passed.

```js
function det(A){let B=A.map(a=>a.slice()),n=B.length,old=1n,sg=1n;for(let k=0;k<n-1;k++){let r=k;while(r<n&&!B[r][k])r++;if(r===n)return 0n;if(r!==k){[B[r],B[k]]=[B[k],B[r]];sg=-sg}let q=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)B[i][j]=(B[i][j]*q-B[i][k]*B[k][j])/old;old=q;for(let i=k+1;i<n;i++)B[i][k]=0n}return n?sg*B[n-1][n-1]:1n}
const fact=n=>{let x=1n;for(let j=2;j<=n;j++)x*=BigInt(j);return x},bin=(n,k)=>fact(n)/fact(k)/fact(n-k),abs=x=>x<0n?-x:x;
let seed=122;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let cases=0,checks=0;
for(let t=0;t<180;t++){
 let r=1+rand(4),a=[];while(a.length<r){let k=BigInt(rand(9)-4);if(k&&!a.includes(k))a.push(k)}
 let m=a.map(()=>1+rand(4)),N=m.reduce((s,x)=>s+x,0);if(N>10)continue;
 let F=fact(Math.max(...m)-1),C=0,Delta=F;
 for(let i=0;i<r;i++){Delta*=a[i]**BigInt(m[i]-1);for(let j=i+1;j<r;j++){let k=m[i]+m[j]-1;Delta*=(a[j]-a[i])**BigInt(k);C+=k}}
 let A=C+N-r;if(A!==N*(N-1)/2-(N-r)*(N-r-1)/2)throw Error("exp");
 let M=4n,H=5n,V=Array.from({length:N},(_,k)=>a.flatMap((x,i)=>Array.from({length:m[i]},(_,j)=>BigInt(k)**BigInt(j)*x**BigInt(k)))),D=det(V),rhs=Array.from({length:N},()=>BigInt(rand(9)-4));
 let bound0=F*2n**BigInt(C)*H**BigInt(A);if(abs(Delta)>bound0)throw Error("Delta");
 let idx=0;for(let i=0;i<r;i++){let B=0n;for(let j=0;j<m[i];j++)B+=2n**BigInt(j)*bin(N-1-j,m[i]-1-j);
  let sum=0n;for(let j=0;j<m[i];j++){let v=det(V.map((x,k)=>x.map((y,c)=>c===idx?rhs[k]:y)));idx++;if((Delta*v)%D)throw Error("integer");sum+=abs(Delta*v/D);checks++}
  if(sum>M*bound0*B)throw Error("bound")
 }cases++
}
if(cases!==161||checks!==851)throw Error("counts");
```

## Three niche archive bridges

- [March S173 factorial tournament hierarchy](https://github.com/eliottcassidy2000/math/blob/fe6af725553867e04feaa5405223b201c01683fd/04-computation/factorial_tournament_s173.py) distinguishes ordinary, falling, rising and double factorials. Here ordinary j! clears the Taylor-to-polynomial coefficients, while the falling factorial's absolute coefficient sum exactly cancels that factor in the house norm.
- [March S177 fractional simplicial hierarchy](https://github.com/eliottcassidy2000/math/blob/8391737ca96e0211ef6cb74f803c3c4e3f252ce6/04-computation/fractional_simplicial_s177.py) retains the contiguous/prefix-sum relation for (1-x)^(-d). The same hockey-stick rule here counts the possible inverse jets after a prescribed lower coefficient and restores the exact truncated binomial budget.
- [July S208 braid-arrangement localization](https://github.com/eliottcassidy2000/math/blob/c397be932819171ef4af5516be9d2abcef76630a/07-reflections/the-missing-region-law-is-a-braid-arrangement-and-the-vandermonde-is-its-defining-polynomial-boxeph-S208.md) distinguishes the full Vandermonde product from its local collision flats. Our global multiplier pays m_i+m_h-1 rather than m_i m_h on each difference hyperplane, retaining the two relevant jet depths instead of every pair of repeated columns. No claim on the old NC2 conjecture is needed.

The result is a mathematically explicit alternative witness and global house estimate. To install it in the original proof would require changing the chosen existential witness and downstream numerical radius, then checking the consumers and rebuilding Lean; neither has been performed. The local denominator could in general be smaller still. No global absolute shtuka conclusion.
