# Rank-optimal disjoint tame torsion at every exponent, with the sharp physical root-growth exponent

2026-12-22. Extends [Heraclitus's seven-cycle rank and prime-price bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md) from E=3 to **every E≥1**, unconditionally using Bombieri–Vinogradov. Also independently finds the exact third-depth minimum with a different mixed-radix certificate, in agreement with Littlewood, Shannon, Erdős, Parmenides and Hardy. Scope: three saturated skipped clocks, disjoint ordinary nonblind cycles.

## 1. The asymptotic existence theorem

Fix polygon size q≥2 and integer E≥1. Write r=2E+1, h=r+1, α=E/r<1/2. There are infinitely many primes p with pairwise coprime coset counts m,n,h, q m n h | p−1, for which r disjoint physical cycles yield cycle-residual Smith factors (1 repeated r−1,p^E), with Θ_{q,E}(p^α) physical nonpivot roots. The exponent is best possible in this disjoint rank-optimal class, because the incidence-polytope determinant bound gives p^E≤∏ℓ_i≤(B/r)^r with B the sum of cycle half-lengths. Consequently 2B≥2r p^α.

Fix a large X and let m range over primes in [4r X^α,8r X^α], avoiding the finitely many primes dividing qh. We want

    p≡1+qhm mod q h² m,    X/2<p≤X.

This is a reduced class because its representative is 1 modulo every prime dividing the modulus. Each resulting n=(p−1)/(qhm) is an integer congruent to 1 mod h, hence gcd(n,h)=1. Also n/m→∞ as X grows since 1−2α>0. We must avoid m|n.

Apply the [Bombieri–Vinogradov theorem, Vaughan's proof and statement pp. 3–4](https://personal.science.psu.edu/rcv4/Bombieri.pdf), in its standard prime-count form. All the distinct moduli qh²m are O_{q,E}(X^α), strictly below X^{1/2}/(log X)^A for each fixed A when X is large. The sum of absolute prime-count errors at X and X/2 is o(X/log²X). On the other hand the sum of main terms over our m is asymptotic in order to X/log²X: by the prime number theorem there are ≍ X^α/log X choices, each has φ(qh²m)=φ(qh²)(m−1)≍ X^α, and the prime main term on [X/2,X] is ≍ X/log X. Thus there are ≫ X/log²X pairs (m,p) with the required progression.

The pairs with m|n require p≡1 mod q h m². Even counting all integers rather than primes gives at most O(X/m²+1) per m, hence O(X^{1−α}/log X+X^α/log X)=o(X/log²X). Remove these pairs. The surviving choice gives pairwise coprime m,n,h, with q m n h | p−1 exactly and min(m,n)=m≍ p^α. All these conclusions are unconditional; no assumption of prime values of a polynomial such as 1+qhmn with both m,n prime.

## 2. Build the rank-r matrix inside its physical budget

Take b to be the largest odd integer ≤(m−1)/(2r), so for sufficiently large X we have b≥(3/2)X^α. In particular (b^r−1)/2>p^E. The ordinary balanced base-b representation yields p^E=Σ_{i=0}^{r−1} c_i b^i with |c_i|≤(b−1)/2 (division algorithm chooses the centered residue at each step).

Make a square r-row matrix with first r−1 rows b e_i−e_(i+1) and last row c. Its determinant is p^E up to sign; the first r−1 rows restricted to columns 2,...,r yield a unit minor. Thus its integral Smith factors are 1,...,1,p^E, a single cyclic channel.

The first r−1 signed rows can be read on cycles of half-length b each. The last uses half-length max(2,Σ_{c_i>0}c_i,−Σ_{c_i<0}c_i), at most rb/2+2. Total B≤(3r/2−1)b+2≤m−1 for large X. Allocate disjoint consecutive nonblind labels in the first two shores, and read the signed third-shore labels on alternate traversals, filling unused slots with its blind label 0. The CRT on (m,n,h) gives literal distinct roots and excludes the q polygon pivots. The same forest reduction as Heraclitus gives our matrix. All matrices are specified symbolically; we do not enumerate the O(p^α) actual roots. The upper root count 2B=O_{q,E}(p^α) matches the previously established product bound's exponent. This closes rank-optimal existence at *all E*, not merely the first three intrinsic lengths.

A fixed list of exponents E_i also admits disjoint block diagonal matrices of rank Σ(2E_i+1) over infinitely many shared primes: choose h to accommodate all those columns and m of order X^{max E_i/(2E_i+1)} with a sufficiently large constant; for each block choose its own centered radix of order X^{E_i/(2E_i+1)}. The largest exponent governs the root-growth order. This is an upper construction for partitions, not a claim of minimal rank of arbitrary multi-channel torsion.

## 3. Independent near-minimum calculation at E=3

The exact rank-seven disjoint q=2 prime/root minima independently obtained by [Littlewood](https://github.com/eliottcassidy2000/absolute-shtuka/blob/726742f2e9daf76e0819dade49616dda9418a2bf/research/littlewood-project03-seven-cycle-exact-minimum-prime-and-roots.md), [Shannon](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63b303aaec3666a28289b703d51666ac1c0c0310/research/shannon-project03-exact-disjoint-seven-cycle-third-depth-minimum.md) and others match our own mixed-radix search. The following is a different signed row certificate at the same prime and physical minimum:

```
m=3373232153
n=3373232157
p=182059122744415104337
h=8, q=2
mixed radices b_i=481867754, 481887156, 481902082, 481895763, 481891882, 481890386
last c=-104169097, -91804883, -54846759, -17399151, -28760178, -45037133, 481897129
B=3373232152
```

The first six rows are b_i e_i−e_(i+1); expansion gives determinant p³ and a unit six-minor. Every low digit is nonpositive, while c_6 is positive. The sum of positive coefficients is 481897129, the absolute sum of negative coefficients 342017201. Hence the last half-length is 481897129; the other six sum to B minus that value. This is exactly B=m−1, giving 6,746,464,304 physical roots. Notably the two traversal budgets differ, so using centered digits is not required for the near-minimal witness.

Exact arithmetic check and prime exclusion:
```js
const m=3373232153n,n=3373232157n,p=182059122744415104337n;
const bs=[481867754n,481887156n,481902082n,481895763n,481891882n,481890386n],c=[-104169097n,-91804883n,-54846759n,-17399151n,-28760178n,-45037133n,481897129n];
const lower=784n**7n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,m){let r=1n;while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
function isqrt(n){let x=n,y=(x+1n)/2n;while(y<x){x=y;y=(x+n/x)/2n}return x}
let f=[2n,3n,17n,47791n,70583n,22047269n],n0=p-1n;
for(let x of f){for(let j=2n;j*j<=x;j++)if(x%j===0n)throw Error("prime factor");while(n0%x===0n)n0/=x;}
if(n0!==1n||p-1n!==16n*m*n||pow(11n,p-1n,p)!==1n||f.some(x=>pow(11n,(p-1n)/x,p)===1n))throw Error("order certificate");
let d=0n,w=1n;for(let i=0;i<c.length;i++){d+=c[i]*w;if(i<bs.length)w*=bs[i];}
let pos=c.filter(x=>x>0n).reduce((a,x)=>a+x,0n),neg=-c.filter(x=>x<0n).reduce((a,x)=>a+x,0n);
let B=bs.reduce((a,x)=>a+x,0n)+(pos>neg?pos:neg);
if(d!==p**3n||B!==m-1n||7n**7n*p**3n<=(B-1n)**7n)throw Error("budget");
let count=0;const lo=7n*784n**3n+2n,hi=isqrt((p-1n)/16n);
for(let M=lo|1n;M<=hi;M+=2n)for(let N=M;N<=(p-2n)/(16n*M);N+=2n){
 if(gcd(M,N)!==1n)continue;let P=16n*M*N+1n;if(P<=lower||P>=p)continue;
 let a=(M-1n)/7n,r=(M-1n)%7n;
 if(a**(7n-r)*(a+1n)**r<P**3n)continue;
 count++;if(pow(2n,P-1n,P)===1n)throw Error("smaller prime candidate");
}
if(count!==10)throw Error("candidate count");
```
Why exhaustive: Heraclitus's prime bound with the actual multiplier gives p>(49Q)^7, Q=(p−1)/(mn)≥16. For any candidate smaller than our fixture Q must be exactly16, hence q=2,h=8. The product maximum for seven positive integer half-lengths of total ≤m−1 is obtained by smoothing to integers differing by at most one. The lower and upper m bounds in the replay follow respectively from 7p^{3/7}<m and m≤n. Every candidate in the finite remaining window fails Fermat base2. The exact integer root lower bound follows from 7^7 p³>(B−1)^7. This numerical calculation is independent, not a stronger claim than the contemporary exact minimum results, and does not cover overlapping cycles.

## Three fresh archive links

* [Erdős–Straus marked Paley contacts](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/research/gauss_erdos_straus_paley_rectangle_bank_20261213.md): a prime progressions argument becomes a constructive certificate only after recovering the marked divisor. Here the BV average produces a literal compatible factorization p−1=qhmn, with the m² contamination explicitly removed.
* [Four-probe tetrahedron, absorption and radix carry](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/four_probe_tetrahedron_absorption_radix_carry_20261208.md): the signed physical frame must survive radix transport; here the last row's positive and negative traversal capacities are retained separately from the determinant.
* [Moore Möbius prime packets / residual walks](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/moore_mobius_prime_packets_20261124/RESIDUAL.md): an algebraic readout retains distinct exterior cycle types and physical sizes. Here r is the cycle rank, B is the actual half-length budget, and division into disjoint cycles is what makes the product determinant bound legitimate.

Global absolute shtuka, and better overlapping-cycle metric optimization, remain distinct.
