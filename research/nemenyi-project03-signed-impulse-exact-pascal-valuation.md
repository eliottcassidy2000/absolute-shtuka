# Project 03: exact ternary Pascal valuation of the signed minimal recurrence

2026-12-22. **Theorem**, for the entire signed affine impulse family, independently of Galois group or the signs of the coefficients. Extends the literal minimal recurrence of [Heraclitus](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md). The key distinction from a nonnegative walk proof is that the original centered CRT representative works, with no sign restriction and no price increase. It has an exact valuation at **every** index.

## Statement
Let A>=1, f>=3, A<=f-1, R=3^A+3, m=3^(f-1), N=Rm, H=3^t with t>=1. Write the arbitrary monic integral polynomial in descending form
```
G(X)=X^R+g_1 X^(R-1)+...+g_R.
F(T)=H^R G((T-1)/H), P(T)=F(T)^m.
```
Use the impulse initial state u_0=...=u_(N-2)=0, u_(N-1)=1. Let a_j=u_(N-1+j), B_j=binom(N+j-1,j). Set v=v_3, v(0)=infinity. Then, in Q_3,
```
v(a_j/B_j - 1) >= min(t+v(g_1)-1, 2t-1)  (j>=0).
```
Consequently if t+v(g_1)>=2, v(a_j)=v(B_j) exactly for *every* j>=0. The zero set is precisely {0,...,N-2}. In particular, the trace-zero residue constraint of the optimal local constellations gives v(g_1)>=1, so t=1 already suffices, for every centered signed CRT lift. The formula also covers t>=2 with no trace requirement. The valuation can be read by Kummer carries when adding j and N-1, without calculating any recurrence term.

## Proof by a relative, not absolute, carry budget
Put C(z)=1+g_1 z+...+g_R z^R and let c_i=[z^i] C(z)^(-m). Reciprocal characteristic series factors exactly:
```
sum_(j>=0) a_j z^j = (1-z)^(-N) C(H z/(1-z))^(-m).
a_j = sum_(i=0)^j H^i c_i binom(N+j-1,N+i-1).
a_j/B_j = 1 + sum_(i=1)^j H^i c_i (j falling i)/(N rising i).
```
This identity retains the top entry of the Pascal triangle for every correction, which is why a fixed absolute congruence is not needed. Expand C^(-m) as sum over k of binom(-m,k)(C-1)^k. For 1<=k<=i the integer identity k binom(-m,k)=(-m) binom(-m-1,k-1) yields
```
v(c_i) >= f-1-floor(log_3 i).
c_1=-m g_1.
```
Since v(N)=f, the i=1 summand has relative valuation at least t+v(g_1)-1. For i>=2 we claim
```
i+f-1-floor(log_3 i)-v(N rising i) >= 1.
```
When i<=3^f, the valuation of the rising factorial is exactly f+v((i-1)!), since v(N+h)=v(h) for 0<h<3^f. Legendre gives v((i-1)!)<=(i-2)/2, so the left side is at least i/2-floor(log_3 i)>0. In the remaining range use
```
v(N rising i)=f+v((i-1)!)+v(binom(N+i-1,i-1)).
```
By Kummer the last term is at most floor(log_3(N+i-1)); N<3^(2f-1), and for i>=2,N+i-1<=3^(2f-1)i. With L=floor(log_3 i)>=f>=3 the left side is therefore at least i/2-(2f-1)-2L >= 3^L/2-4L+1>0 (increasing from L=3). Integrality proves the claim. Multiplication by H^i rather than 3^i adds (t-1)i>=2(t-1) to the budget, so all i>=2 correction summands have valuation >=2t-1, even before counting any numerator factors. The claimed bound follows by the nonarchimedean inequality. No asymptotic or nonnegativity assumption appears.

## Sharpness and the boundary trace
For t=1, regardless of whether g_1 is a unit, the same calculation gives
```
a_j/B_j == 1 - (g_1/(R/3))*j mod 3.
```
If g_1 is a unit then precisely one of the three residue classes of j may have a valuation increase. The trace condition is necessary for unconditional valuation preservation throughout the t=1 family: take g_1=R/3; the first noninitial successor a_1=N-mH g_1 is then zero. This is an example in the larger signed family, not an optimal local chart.

The uniform relative precision is sharp over the unrestricted coefficients: j=1 gives exact v=t+v(g_1)-1 for a nonzero g_1. With g_1=0 and g_2 a unit, j=2 has relative correction valuation 2t-1 since c_2=-m g_2 and v(N(N+1))=f. Thus neither part of the min bound can be generally improved.

## Source consequence
Use the original characteristic polynomial and reversal convention in [M40951](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L16). The trace-zero constellation implies g_1=0 modulo 3, and the centered CRT lift retains it. The previously established minimal order N and root-quotient period one are unchanged; our assertion needs neither, so it also applies to signed charts outside S_R. Unlike a walk count, it determines the exact 3-primary divisor of each nonzero term, including terms subject to arbitrarily many carries. The degree-54 centered fixture has a_0 through a_5 equal to 1,54,8775,426240,40990104,1846357605. For example v(a_190)=5 and v(a_676)=6, even though a uniform absolute precision would not certify either. This is not a Skolem theorem for arbitrary initial states or arbitrary recurrences, nor a proof of the source arithmetic A/C inequality.

## Historical recombination
- [AMM12592 July Catalan/Riordan substitution and corrected atom shape](https://github.com/eliottcassidy2000/math/commit/7eaf7167be54ce10d8da04d557109ccc7bc406dc): the exact change w=u/(1+u) removes a block-length nuisance. With sign reversed, z/(1-z) removes the N-dependence of the correction series, preserving the common Pascal row.
- [THM-1775 weighted toral nullcone](https://github.com/eliottcassidy2000/math/commit/7ccab6d5f18b3076a349f22d12290fd9dab81335): factorial weights in a Gaussian moment require a joint Kummer/Legendre estimate rather than angular counting alone. Here the binomial negative-power coefficient and the rising factorial denominator are likewise priced jointly; the displayed inequality closes this particular carry-budget problem, not the general Gaussian moment one.
- [October finite Gilbreath strip, Pascal control and exact binary mixing](https://github.com/eliottcassidy2000/math/commit/8794c17afdb664cb5b5d561a667e3d32d7664fd8): an integer defect can be invisible to a finite parity read. Here a fixed absolute congruence can hide an arbitrarily deep carry; the normalized relative unit preserves its full valuation. This suggests retaining a normalized path-count certificate, not just the XOR shadow, when studying marked absolute differences.

## Exact replay
Node-compatible JavaScript. 9,152 signed recurrence valuations and relative precisions (including the first 1,025 terms of the literal degree-54 fixture), plus 229,977 factorial budget checks. The proof is independent of the finite check.
~~~js
function v(x){if(x===0n)return Infinity;let k=0;while(x%3n===0n){x/=3n;k++}return k}
function bin(n,k){n=BigInt(n);k=BigInt(k);if(k<0n||k>n)return 0n; if(k>n-k)k=n-k;let r=1n;for(let i=1n;i<=k;i++)r=r*(n-i+1n)/i;return r}
function vfact(n){let r=0;while(n){n/=3n;r+=Number(n)}return r}
function log3(n){let r=0;while(n>=3n){n/=3n;r++}return r}
function powSeries(b,m,L){let a=[1n];for(let k=1;k<=L;k++){let s=0n;for(let i=1;i<=Math.min(k,b.length-1);i++)s-=BigInt(k-i+1)*b[i]*a[k-i] + (m*BigInt(i)-1n)*b[i]*a[k-i];if(s%BigInt(k))throw Error("division");a.push(s/BigInt(k))}return a} // derivative: k a_k = - sum (k-i + m i) b_i a_{k-i}
function actualReverse(g,t,L){let R=g.length-1,H=3n**BigInt(t);return Array.from({length:Math.min(L,R)+1},(_,k)=>{let a=0n;for(let i=0;i<=k;i++)a+=g[i]*H**BigInt(i)*bin(R-i,k-i)*((-1n)**BigInt(k-i));return a})}
let checks=0,bt=0,first=[];
for(let A=1;A<=12;A++)for(let f of (A==1?[3]:[A+1,A+2])){let R=3n**BigInt(A)+3n,N=R*3n**BigInt(f-1);for(let i=2n;i<=10000n;i++){let b=Number(i)+f-1-log3(i)-(vfact(N+i-1n)-vfact(N-1n));if(b<1)throw Error("bound"+[A,f,i,b]);bt++}}
for(let A=1;A<=4;A++)for(let f of(A==1?[3]:[A+1,A+2]))for(let t=1;t<=3;t++)for(let trial=0;trial<3;trial++){const R=3**A+3,m=3n**BigInt(f-1),N=BigInt(R)*m,L=128;const g=Array.from({length:R+1},(_,i)=>i===0?1n:i===1?BigInt(3*(trial-1)):BigInt((i*i+7*trial)%13-6));const a=powSeries(actualReverse(g,t,L),m,L);for(let j=0;j<=L;j++){let b=bin(N+BigInt(j)-1n,j);if(v(a[j])!==v(b)||v(a[j]-b)<v(b)+Math.min(t+v(g[1])-1,2*t-1))throw Error("valuation"+[A,f,t,trial,j]);checks++}}
const fixture=[1n,0n,-90n,40n,14n,89n,35n],a=powSeries(actualReverse(fixture,1,1024),9n,1024);
for(let j=0;j<=1024;j++){let b=bin(53+j,j);if(v(a[j])!==v(b))throw Error("fixture");checks++;if(j<6)first.push(String(a[j]));}
console.log({checks,bt,first,fixtureAt190:String(v(a[190])),fixtureAt676:String(v(a[676]))})
~~~
