# The affine clock: full stride Smith spectrum and exact period probabilities
2026-12-22. A literal transfer of the archive's cyclotomic conductor recursion to the signed Project03 recurrence and [Weil's affine constant-column extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/44ef6c3da5de60a2f3cf8c5cddf6a6663a118e3c/research/weil-project03-affine-level-set-constant-column-price-and-singular-seam.md). This computes finite-modulus periods, not ordinary integer-time zeros.

## 1. Use the archived side-prime recursion, not just its analogy
Let p be odd, n≥2, P monic integral of degree n, and all roots of P(1+X)=Q(X) have p-adic valuation at least 1. This includes P(T)=F(T)^m with F(T)=p^(tR)G((T−1)/p^t) for monic integral G, t≥1. Put B=v_p(P(1)), allowing infinity. Write A for the unit shift companion acting on the ordinary integer initial-state lattice. In the signed unit-chain tournament compiler the observation matrix is unimodular, so the output vector in that carrier has exactly the same integral dynamics.

For h=p^k, the cokernel of A^h−I is presented by
 Z_p[X]/(Q(X),(1+X)^h−1).
Indeed A is a cyclic companion (or its transpose for state convention), and replacing T by 1+X is an integral basis change. Interchanging the two monic relations presents the SAME cokernel on the cyclic h-clock, i.e. multiplication by Q(X) on Z_p[X]/((1+X)^h−1). The historical [all odd side-prime Smith conductor theorem](https://github.com/eliottcassidy2000/math/commit/b31dfa97a62524ddd5e38c3509e6fbf8170d7446) applies directly with root valuation bound η=1, degree n, coefficient price B. Its proof uses the actual common conductor quotient at each p-power root-of-unity rung, not independently sampled eigenvalues. Here is its recurrence (including zero Smith exponents):
 S_0=[B].
 At k≥1 put b=p^(k−1), e=(p−1)b.
 If n<b: add one to the last n slots of S_(k−1), append e zeros and sort.
 If n≥b: form e slots a_j=max(0,ceil((n−j)/e)) for 0≤j<e.
 Subtract one from the b slots j=(n−b+i) mod e, i=0,…,b−1.
 Append every slot of S_(k−1) increased by one, and sort.
Drop zero exponents and restore enough zeros to get n slots. These are the Smith exponents on the ordinary recurrence lattice. Multiplying stride by a prime-to-p positive integer makes no difference: A^h−I factors out of A^(hu)−I, and the remaining polynomial in A^h is a unit modulo p since A is unipotent modulo p and u is a unit.

When B=∞ (including a single actual constant eigenform), approximate the zero shifted root by p^J, keeping the other shifted roots fixed. For any chosen precision L the companion and all powers are unchanged modulo p^L once J≥L; use the finite-B recursion and let J tend to infinity. Thus with exactly one constant eigenmode the same recursion, with B=∞ and ∞+1=∞, computes the full group including one free factor. This argument is used below only when Q has exactly one zero root.

## 2. Exact period distribution for every state depth
Fix L≥1 and choose a uniform ordinary initial vector over (Z/p^L)^n. The shift is invertible and of p-power order (unipotent mod p; the kernel of reduction in GL_n is a finite p-group). If E_k is the n-slot list above, then
 F_k(L)=p^(Σ_(s∈E_k) min(s,L))
 is the number of states whose period divides p^k. Exact period p^k count is F_k−F_(k−1) (F_(-1)=0 at k=0), and orbit count is that number divided by p^k. This retains all short periods, not just the maximal period. The scalar observed sequence has the same period as its state: the first n observations form an invertible basis and detect any change.

There is a particularly sharp universal consequence. Put c=ceil(log_p n) (n≥2), b=p^(c−1), m=n−b. The first exponent k with ALL n Smith entries positive is c, since modulo p the shift is one cyclic Jordan block and (A^h−I) mod p is the h-th power of its nilpotent part. At k=c the lower b slots are all positive (their count equals b already at k=c−1), and their raised versions are ≥2. The primitive rail has total exponent sum n−b: the original e primitive slots sum to n, and b owners each lose one. Exactly n−b of the primitive slots must be positive, since there are exactly n positive slots overall. Hence they are **all precisely one** and m is their multiplicity.

For later k, n<p^(k−1) or n=p^(k−1) and the next factor raises every actual n-slot exponent by one. Direct proof also covers the equality: write D=A^(p^c)−I, divisible by p on the ordinary lattice. Then (I+D)^p−I=pD (I+Σ_(j=2)^(p−1) binom(p,j)D^(j−1)/p +D^(p−1)/p), with bracket ≡I mod p since p odd. Thus all exponents advance by one, including the convention for a free component.

Consequently, independently of B or the coefficient chart, the **exact maximal period modulo p^L is p^(c+L−1)** and the fraction of states attaining it is
 1−p^(−m).
For L=1 the nonmaximal states are precisely the kernel at the preceding p-power stride, of dimension b. For L≥2 the preceding stride is the c-list raised by L−2: only its m one-slots still miss full depth, by one digit. This gives the same fraction at every L. In particular the count of longest cycles is (p^(nL)−p^(nL−m))/p^(c+L−1).

A finer limiting law: for uniform states and fixed integer d≥0, once L≥d+1 the probability that period divides p^(c+L−1−d) equals
 p^(−Σ_(s∈E_c) max(0,d+1−s)).
(Interpret infinite s as zero contribution.) This is an exact stable distribution of the period deficit from the maximal clock. For d=1 it is p^(−m), and all subsequent thresholds use the entire conductor spectrum. It is a finite-precision law, not evidence of an actual periodic p-adic/integer recurrence orbit.

## 3. Weil's affine gluing is observable as a clock
Adjoin the genuine eigenvalue 1, making the affine characteristic (T−1)P(T) and the cyclic initial-value lattice on n+1 observations. Its shifted char is XQ(X). The preceding theorem applies with degree n+1 and infinite B.

Contrast the **split** integral lattice in coordinates (u_0,…,u_(n−1),a), w=u−a, with the **cyclic affine** lattice (w_0,…,w_n). In the first n rows u_i=w_i+a. Writing P(T)=T^n+Σ_i P_i T^i, the last row gives
 w_n=−Σ_i P_i w_i−P(1)a.
Thus the integral embedding of the split lattice has one Smith charge exactly B; the normalized version in Weil's theorem additionally prices N! for the final Newton coefficient. This is why the affine constant is not a harmless separate clock on the larger cyclic lattice: over Q_p the extensions split, but modulo finite powers the gluing changes the period register. In the split lattice adding a constant leaves every old period unchanged. In the cyclic affine lattice, n changes to n+1 in the period law. If n is an exact p-power, the maximal period actually multiplies by p. Otherwise the maximal period is unchanged but the fraction of longest periods increases from 1−p^(−(n−p^(c−1))) to 1−p^(−(n+1−p^(c−1))).

For the literal degree-54 ternary trace-zero fixture G=[−13,−4,5,−5,0,0,1] (ascending coefficients), H=3, m=9, B=54. The ordinary 3-clock at k=3 has spectrum
 0×27, 2×9, 3×9, 9×3, 10×3, 28,29,57.
At k=4 every exponent increases by one, and every further lift does likewise. Thus the maximal period is 3^(L+3), fraction 1−3^(−27). In the cyclic affine dimension 55, k=3 is
 0×28, 2×8, 3×10, 9×2, 10×4, 29×2, ∞.
At k=4 everything increases by one. Maximal period remains 3^(L+3), fraction is now 1−3^(−28). The extra free component is real but the distribution of the other components changes. The original one-step constant charge B does not equal the full affine marked determinant cost or the largest stride charge; for instance the original stride 27 largest exponent is 57.

## Three historical connections
1. [Rule90 all odd side-prime Smith conductor recursion](https://github.com/eliottcassidy2000/math/commit/b31dfa97a62524ddd5e38c3509e6fbf8170d7446) is the exact transferred theorem. Its previous carrier was golden/Rule90 overlap visits, whereas here a cyclic recurrence companion swaps the two monic defining relations. No need to reinvent the whole conductor filtration.
2. [Riesel stride-fixed deck subgroup](https://github.com/eliottcassidy2000/math/commit/426b0e21d5f3132e452aec2bcdb1b9f8fd5d4d60) distinguishes the actual fixed subgroup from the equally large cokernel. Here over Z/p^L the observed fixed-state count is computed by truncating every p-Smith slot, and the exact cyclic periods by differences, rather than identifying the two lattices.
3. [Chan–Pak two-stride Rule90 integer Smith clock 8/9](https://github.com/eliottcassidy2000/math/commit/96b653df7513f8149b4a07142d51aa9d8477a1c0) uses the named shift orbit-intersection register, rather than a binary stencil alone. The present recurrence has full unitriangular observability, so the integral state clock is a genuine named scalar sequence clock.

## Replay
1,896 exact modular Smith comparisons across p=3,5,7, orders 2..22, depths 1–2 and multiple signed charts; 1,890 full-period formula checks over L≤5. The degree-54 and degree-55 literal affine fixtures checked separately using BigInt modular elimination to precision 3^150 or stronger. All positive coefficient root valuations are certified by the scaled monic form, not estimated numerically.

```js
function mod(x,M){x%=M;return x<0n?x+M:x}
function pow(a,b){return a**BigInt(b)}
function v(x,p,K=10000){if(!x)return K;let a=0;while(a<K&&x%p===0n){x/=p;a++}return a}
function inv(a,M){let [r,s,rr,ss]=[M,0n,mod(a,M),1n];while(rr){let q=r/rr;[r,rr]=[rr,r-q*rr];[s,ss]=[ss,s-q*ss]}if(r!==1n)throw Error("inverse");return mod(s,M)}
function smith(A,p,K){let M=pow(p,K);A=A.map(r=>r.map(x=>mod(x,M)));let n=A.length,out=[];for(let j=0;j<n;j++){let h=K,x=j,y=j;for(let i=j;i<n;i++)for(let k=j;k<n;k++){let z=v(A[i][k],p,K);if(z<h){h=z;x=i;y=k}}out.push(h);if(h===K)continue;[A[j],A[x]]=[A[x],A[j]];for(let r of A)[r[j],r[y]]=[r[y],r[j]];let pH=pow(p,h),unit=inv(A[j][j]/pH,M/pH);for(let i=j+1;i<n;i++){let z=mod(A[i][j]/pH*unit,M/pH);for(let k=j;k<n;k++)A[i][k]=mod(A[i][k]-z*A[j][k],M)}}return out}
function mul(A,B,M){let n=A.length,C=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i][j])for(let k=0;k<n;k++)if(B[j][k])C[i][k]+=A[i][j]*B[j][k];return C.map(r=>r.map(x=>mod(x,M)))}
function unit(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n))}
function matpow(A,h,M){let U=unit(A.length);while(h){if(h%2)U=mul(U,A,M);h=Math.floor(h/2);if(h)A=mul(A,A,M)}return U}
function stride(P,h,p,K){let n=P.length-1,M=pow(p,K),A=unit(n);for(let i=0;i<n-1;i++)A[i+1][i]++;for(let i=0;i<n;i++)A[i][n-1]-=P[i];let B=matpow(A.map(r=>r.map(x=>mod(x,M))),h,M);for(let i=0;i<n;i++)B[i][i]--;return smith(B,p,K)}
function conv(a,b){let z=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]+=a[i]*b[j];return z}
function pp(a,m){let b=[1n];for(let j=0;j<m;j++)b=conv(b,a);return b}
function pred(p,n,B){let e=Number(p)-1,q=Math.floor(n/e),r=n%e,vals=Array(r).fill(q+1).concat(Array(e-r).fill(q));let a=vals[0];vals[0]=a-1;vals.push(B+1);return vals.filter(x=>x>0).sort((a,b)=>a-b)}
function slots(p,k,n,B){if(!k)return[B];let h=p**(k-1),e=(p-1)*h,l=slots(p,k-1,n,B);if(n<h)return Array(e).fill(0).concat(l.map((x,i)=>x+(i>=h-n?1:0)));let a=Array.from({length:e},(_,i)=>Math.max(0,Math.ceil((n-i)/e)));for(let i=0;i<h;i++)a[(n-h+i)%e]--;return a.concat(l.map(x=>x+1)).sort((a,b)=>a-b)}
function padded(p,k,n,B){let z=slots(p,k,n,B).filter(x=>x>0);return Array(n-z.length).fill(0).concat(z)}
let count=0,period=0;for(let p of [3n,5n,7n])for(let n=2;n<=22;n++)for(let t=1;t<=2;t++)for(let z=1;z<=3;z++){let P=Array.from({length:n+1},(_,i)=>i===n?1n:pow(p,t*(n-i))*BigInt((i*17+z*11)%13-6));if(!P[0])P[0]=pow(p,t*n+1);let B=v(P[0],p),K=B+2*n+10;let k0=0;while(Number(p)**k0<n)k0++;for(let k=0;k<=k0+2;k++){let s=stride(P,Number(p)**k,p,K),b=padded(Number(p),k,n,B);if(String(s)!==String(b))throw Error("archive "+[p,n,t,z,k,s,b]);count++}
let m=n-Number(p)**(k0-1);for(let L=1;L<=5;L++){let s=padded(Number(p),k0+L-2,n,B),z=padded(Number(p),k0+L-1,n,B);let u=s.reduce((a,x)=>a+Math.min(x,L),0),w=z.reduce((a,x)=>a+Math.min(x,L),0);if(u!==n*L-m||w!==n*L)throw Error("period");period++}}
let G=[-13n,-4n,5n,-5n,0n,0n,1n],p=3n,P=pp(G.map((x,i)=>x*pow(p,6-i)),9),B=v(P[0],p),n=54,K=172,fixtures=[];for(let k=0;k<=5;k++){let s=stride(P,3**k,p,K),a=padded(3,k,n,B),f={};if(String(s)!==String(a))throw Error("fixture");for(let x of s)f[x]=(f[x]||0)+1;fixtures.push({k,freq:f,sum:s.reduce((a,x)=>a+x,0)})}
console.log({count,period,fixtures})
// Affine infinite B replay, in the same run:
{
let G=[-13n,-4n,5n,-5n,0n,0n,1n],p=3n,P=pp(G.map((x,i)=>x*pow(p,6-i)),9),n=54,B=v(P[0],p),A=[0n,...P],fixtures=[];
for(let k=0;k<=5;k++){let K=150,s=stride(A,3**k,p,K),a=padded(3,k,n+1,Infinity).map(x=>Math.min(K,x)),f={};if(String(s)!==String(a))throw Error("affine");for(let x of s)f[x===K?"∞":x]=(f[x===K?"∞":x]||0)+1;fixtures.push({k,freq:f})}console.log({affine:fixtures});
}
```

No unrestricted Skolem, Chan–Pak, Gilbreath or shtuka theorem is asserted. These are precise finite-state period laws, compatible with the local analytic zero bounds but not a substitute for an integer-zero decision.
