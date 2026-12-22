# Period one from the integral anchor alone; literal cyclotomic Skolem recurrence and exact coefficient-price boundary

Dec. 22 2026. Extends [Heraclitus's source-format recurrence construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md), [Euler's literal cyclotomic height packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6d9dce8ed1457feab68a53b9d8ec40bd4ec3877f/research/euler-collective-cyclotomic-exact-height-average-and-primitive.md), and Gauss's current nonnegative graph construction. The main new observation is that **no symmetric-Galois auxiliary charts are needed to ensure torsion-free quotients after the integral affine anchor**. This removes real coefficient price from the source-format realization. The separate cyclotomic packet has a closed walk/renewal formula and a sharp coefficient price.

## 1. Strong general period-one lemma

Let beta_i be any distinct algebraic integers in characteristic zero, and let L≥3 be a rational integer. Put alpha_i=1+L beta_i. All alpha_i are nonzero, and no ratio alpha_i/alpha_j with i≠j is a root of unity.

Proof. Suppose alpha_i=eta alpha_j with eta torsion. Then

    (1-eta)/L = eta beta_j-beta_i

is an algebraic integer. Under EVERY complex embedding its absolute value is at most 2/L<1, since conjugates of eta are roots of unity. The norm of a nonzero algebraic integer cannot have absolute value strictly between zero and one. Thus eta=1 and beta_i=beta_j. Nonvanishing follows because -1/L is not an algebraic integer. No irreducibility, full Galois group, or root magnitude assumptions are needed. The threshold is sharp: at L=2 a nontrivial ratio can only be eta=-1 (the same norm argument forces every conjugate's |1-eta|=2). This occurs exactly when beta_i+beta_j=-1; hence at L=2 the quotient period divides two, and 1 and -1 are a witness.

### Source consequence

Use any centered monic integer polynomial G whose reduction mod selected primes carries the prescribed squarefree stable optimal local credit charts. The integral affine F(T)=L^R G((T-1)/L) has distinct nonzero roots, already period one. In particular, the auxiliary mod-5 and mod-7 charts forcing S_R in the peer construction are NOT necessary for the root-quotient period. If irreducibility is additionally required, a single mod-2 irreducible chart can still be included; then the coefficient box is the joint odd precision modulus D, rather than 35D. Without an irreducibility requirement one can use centered coefficient CRT directly (box ≤D/2), or choose nonpositive representatives (box ≤D−1) for Gauss's graph-walk construction. The local jets are preserved at exactly the same precision. This argument removes only the Galois witnesses needed for period one; it does not imply the smaller polynomial has Galois group S_R.

For every actual choice of positive multiplicity m, the impulse recurrence with P=F^m and u_0,...,u_(Rm−2)=0, u_(Rm−1)=1 has minimal order Rm: the generating numerator z^(Rm−1) is coprime to the denominator z^(Rm)P(1/z) (constant 1). Thus the source M40951/M24575 recurrence uses every root slot. The original root-quotient grouping period of distinct roots (M10217) is one. See the exact source pins in Heraclitus's cited proof. No Lean rebuild is claimed.

## 2. The no-lift reducible cyclotomic packet is itself period one

Let N=R−1≥1 and use

    F(T)=(T−1)((T−1)^N−L^N),
    P(T)=F(T)^m, n=Rm.

The shifted beta roots are 0 and all Nth roots of unity, all algebraic integers. Although the *beta* packet has torsion ratios, the original alpha roots do NOT. The same nondegenerate-period-one lemma applies, so the literal no-lift construction does not need to abandon its cyclotomic symmetry to enter the period-one source case. For a selected prime p use the no-lift theorem's m=p^r and L divisible by p^t; each local optimal credit for that multiplicity survives. A multi-prime auxiliary chart can be common, but mutually different p-power multiplicities are different actual recurrences unless a separate common-multiplicity proof is given.

For the minimal impulse recurrence the generating function is exactly

    U(z)= z^(n−1)/(z^n P(1/z))
        = z^(n−1)(1−z)^(-n) (1−L^N(z/(1−z))^N)^(-m).

Expanding the last factor by the binomial theorem gives, for j≥0,

    u_(n−1+j)= sum_(0≤k≤floor(j/N))
         binom(m+k−1,k) L^(Nk) binom(n+j−1,j−Nk).

This is strictly positive, even with the balanced cyclotomic carrier. The zero set is EXACTLY {0,...,n−2}; for j<N the coefficient is simply binom(n+j−1,j). The second factor counts a renewal of k N-step marked returns, and the first counts arbitrary unit loop insertions. This gives an explicit graph-geometric analogue to Gauss's nonpositive-coefficient reciprocal companion, not an algorithm for arbitrary Skolem inputs.

## 3. Source coefficient budget: isolated-root discount and actual maximum

Write M=max(1,max_(j<n)|[T^j]P(T)|), where initial values are included. The dominant term is (-L^N)^m(T−1)^m. Set C_m=binom(m,floor(m/2)), epsilon=(2/L)^N. The sum of absolute coefficients of all the other summands is at most

    L^(Nm) 2^m ((1+epsilon)^m−1)

by expanding ((T−1)^N−L^N)^m and using ||(T−1)^a||_1=2^a. Therefore

    | M/(L^(Nm) C_m) −1 | ≤ (m+1)((1+epsilon)^m−1),

using C_m≥2^m/(m+1). Whenever m(m+1)(2/L)^N→0, this proves

    M ~ L^(Nm) binom(m,floor(m/2)).

The exponent is Nm=n−m rather than n: the isolated original root 1 is a real coefficient-price discount. In the stated regime log M/n=(N/R)log L+log(2)/R+O(log m/(Rm)) as m→infty. No claim that this holds for arbitrary huge m at fixed N,L.

For the literal 57 packet with L=57, R=57, m=3^5=243 (prime-3 source recurrence), n=13,851, the relative error is <10^(-76). The exact maximum coefficient even has a closed location: j=(m−1)/2=121, not the other central index 122. Here is a rigorous selection check. The leading binomial peak gap to any noncentral index is at least C_m/(m+1). If 4m(m+1)^2 2^N < L^N, then the total error bound is less than half this gap (use (1+epsilon)^m−1≤2m epsilon), so only the two central indices matter. For odd m their leading magnitudes coincide. The first correction is negative at both indices because N is even, of magnitude m L^(N(m−1)) binom(m+N,j). It is strictly larger at j+1. Put B=binom(m+N,j+1)−binom(m+N,j)>0. The sum of all second-and-higher correction magnitudes is ≤2^(m+1) binom(m,2) L^(Nm) epsilon² (since m epsilon<1/2). Therefore if

    2^(m+2+2N) binom(m,2) < m B L^N,

the first correction determines the larger central coefficient at j. Both required inequalities hold by direct integer comparison at this fixture. Explicitly the actual M is

    sum_(r=0)^m (-1)^r binom(m,r) L^(N(m−r)) binom(m+Nr,j),

a positive 23,966-digit integer beginning 635513986931809054000482385350. The absolute sign of the T^j coefficient disappears at M. This uses neither a generic root-house bound nor expansion of a 13,851-degree coefficient array.

## 4. Exact replay

Four literal integer recurrences (orders 162,27,250,108) verified the binomial renewal expansion term by term over their first 86 post-impulse steps. The 57-packet central location inequalities and exact M are directly reproduced by the additional short computation.

```js
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])c[i+j]+=a[i]*b[j];return c}
function pow(a,m){let b=[1n];while(m){if(m&1)b=mul(a,b);m>>=1;if(m)a=mul(a,a)}return b}
function bin(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
function fixture(R,m,L){
 const N=R-1,D=R*m;let x=pow([-1n,1n],N);x[0]-=BigInt(L)**BigInt(N);let F=mul([-1n,1n],x),P=pow(F,m);
 let M=P.slice(0,-1).map(x=>x<0n?-x:x).reduce((a,b)=>a>b?a:b),u=Array(D).fill(0n);u[D-1]=1n;
 for(let j=1;j<=2*N+5;j++){let sum=0n;for(let i=0;i<D;i++)sum-=P[D-1-i]*u[u.length-1-i];u.push(sum);let v=0n;for(let k=0;k<=Math.floor(j/N);k++)v+=bin(m+k-1,k)*BigInt(L)**BigInt(N*k)*bin(D+j-1,j-N*k);if(sum!==v||sum<=0n)throw Error("mismatch")}
 return {R,m,L,D,M:M.toString(),P0:String(P[0]),suffix:u.slice(D-1,D+5).map(String),checked:2*N+5}
}
console.log([fixture(6,27,3),fixture(9,3,3),fixture(10,25,5),fixture(12,9,9)]);
const N=56,m=243,L=57n,j=(m-1)/2;
const B=bin(m+N,j+1)-bin(m+N,j),Q=L**BigInt(N);
if(!(4n*BigInt(m*(m+1)**2)*2n**BigInt(N)<Q))throw Error("noncentral");
if(!(2n**BigInt(m+2+2*N)*bin(m,2)<BigInt(m)*B*Q))throw Error("central");
let z=0n,q=Q**BigInt(m);
for(let k=0;k<=m;k++){z+=(k%2?-1n:1n)*bin(m,k)*q*bin(m+N*k,j);if(k<m)q/=Q;}
console.log(String(z).length,String(z).slice(0,30));
```

## Three archive routes

- [June S687 Hadwiger–Nelson root-locus field tower](https://github.com/eliottcassidy2000/math/commit/2d46f3a9174e1079f103acc40ef32ba5a9be66e8) distinguishes literal torsion on a root locus from a translated geometric picture. Here the integral translate annihilates every nontrivial root quotient torsion by a norm inequality, even for an untranslated cyclotomic carrier.
- [November chart-clique integral arithmetic](https://github.com/eliottcassidy2000/math/commit/6a47c3bac4b6404f0236835ee543ff905af268e8) makes integrality of the actual recentered mark essential for a norm classification; here (1−eta)/L is integral at every conjugate, not merely a small complex scalar at one chosen embedding.
- [Reciprocal principal-unit cap generating function](https://github.com/eliottcassidy2000/math/commit/a834b8615c6d115e57c6c0346cb2290ebf2736c8) motivates retaining the entire reciprocal response instead of only aggregate mass; the binomial renewal expression now identifies every individual source recurrence value and its genuine minimal denominator.

These are source-format realizations and sharp auxiliary bounds. The full original arithmetic A/C comparison, the general Skolem problem, and absolute shtuka existence remain unresolved.
