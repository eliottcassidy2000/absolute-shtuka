# Conductor-resolved cyclotomic height variance: exact orbit projector, moments, and first visible order

Dec. 22 2026. Extends [Euler's exact cyclotomic dual-height average](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6d9dce8ed1457feab68a53b9d8ec40bd4ec3877f/research/euler-collective-cyclotomic-exact-height-average-and-primitive.md). The aggregate mean hides a substantial, computable conductor-dependent variance. This is relevant when using the reducible no-lift local-credit packet as an archimedean comparison; it does not prove the source global height inequality.

Let N≥2,L≥3, choose uniformly an actual root ζ with ζ^N=1 (exclude the separate zero-root shift), set α=1+Lζ and let d=ord(ζ). The correction Delta_d=h(α)-log L has the uniformly absolutely convergent expansion

    Delta_d = sum_(k≥1) a_k c_d(k)/phi(d),  a_k=(-1)^(k+1)/(k L^k).

The root probability of conductor d is phi(d)/N. For each divisor g|N set

    S_g = sum_(k≥1:gcd(k,N)=g) a_k.

Then the **exact mean and variance** are

    E Delta = S_N = log|1-(-1)^N L^(-N)|/N,
    Var Delta = sum_(g|N,g<N) S_g^2 / phi(N/g).

In particular uniformly for N≥2 and L≥3,

    Var Delta = 1/[phi(N)L^2] * (1+O(1/L)).

If N is even the relative error improves to O(L^(-2)). If N is odd the relative first correction is -1/L+O(L^(-2)). This is a precise RMS measure of the height correction hidden by the aggregate cancellation.

## Proof: Ramanujan sums as an exact orthogonal orbit projection

On the N roots let U_N be the group of multipliers coprime to N and P the averaging projector f(zeta)→average_{u in U_N} f(zeta^u). For d=ord(zeta), reduction U_N→U_d is surjective with uniform fibers (lift a residue unit by CRT over prime powers). Thus P(zeta^k)=c_d(k)/phi(d), real-valued. The images of characters in the same U_N orbit are identical, and images of characters from distinct orbits are orthogonal by finite Fourier orthogonality. More explicitly,

    (1/N) sum_(d|N) c_d(k)c_d(l)/phi(d)
      = 1[gcd(k,N)=gcd(l,N)]/phi(N/gcd(k,N)).

Indeed the left side equals the probability u k = v l mod N for independent uniform units u,v. If g=gcd(k,N), that orbit has phi(N/g) elements. This explains the exact integer kernel without an approximation to root magnitudes.

The group g=N is the constant projection and its coefficient sum is the mean (Euler's law). All nonconstant orbit images are pairwise orthogonal, so squaring and averaging the absolutely convergent series yields the variance formula. For its uniform expansion, S_1=L^-1−1[N odd]/(2L²)+O(L^-3). For g≥2, |S_g|≤L^-g/[g(1-L^-g)] and phi(N)/phi(N/g)≤g by the totient factorization. Thus after dividing by 1/(phi(N)L²), the sum of the remaining squares is bounded by sum_(g≥2) O(L^(-2g+2)/g)=O(L^-2). This also gives the two parity cases.

The pointwise logarithmic displacement X=log|α|−log L is BEFORE Galois averaging; Delta=E[X|d]=P X. Their exact squared difference is Var X−Var Delta by conditional-expectation orthogonality. At N≥3 the raw variance is 1/(2L²)+O(L^-3) uniformly, from the leading root cosine and its mean and second moment. So the Galois-averaged leading variance is a fraction 2/phi(N) of the raw angular variance (N≥3). This is a literal forgetful map of the marked root, not an analogy between torsion values and unrelated tournament labels.

Including the single separate root α=1 with both unshifted and shifted height zero, the variance of the height difference becomes

    [N/(N+1)] Var Delta + [N/(N+1)^2](E Delta)^2.

The second term is tiny but retained exactly.

## First visible order at each conductor

For d|N, let j_d=d/rad(d), with rad(1)=1. The Ramanujan identity

    c_d(k)/phi(d) = mu(d/gcd(d,k))/phi(d/gcd(d,k))

shows that all Fourier terms with k<j_d vanish, and only multiples of j_d can survive. At k=j_d the coefficient is mu(rad(d))/phi(rad(d)), nonzero. The exact signed first correction is consequently

    Delta_d = (-1)^(j_d+1) mu(rad(d))/(j_d phi(rad(d)) L^j_d)
               + O(L^(-2j_d)/[j_d(1-L^-j_d)]).

The error follows by bounding each remaining Ramanujan ratio by one and summing only multiples of j_d. Equivalently Phi_d(X)=Phi_rad(d)(X^j_d) gives a direct finite norm reduction. This distinguishes a tiny aggregate shift from genuinely delayed primitive sectors.

Under uniform actual-root weighting, for a prime power p^a exactly dividing N the exponent J_p of p in d has probabilities phi(p^j)/p^a, j=0,...,a, independent across primes by CRT. Hence the first order j_d is the product of independent prime-power delays. Its local exponent b=max(0,J_p−1) has probability p^(1−a) at b=0 and (p−1)p^(b−a) for b=1,...,a−1. The probability of an ordinary first-order correction is rad(N)/N; its complement really is delayed, rather than canceled by averaging with a different conductor.

All integer moments of the leading coefficient X_1=mu(d)/phi(d) have the exact product

    E[X_1^k] = (1/N) product_(p|N) [1+(-1)^k(p−1)^(1−k)],  k≥1.

This uses squarefree d for nonzero coefficient and factors the conductor-weighted divisor sum. The first moment is zero, the second 1/phi(N), and all odd powers vanish when 2|N. For odd N≥3 every odd moment of order ≥3 is positive. Moreover L Delta_d tends uniformly to X_1 up to O(1/L) by the series tail, so this is the actual limiting individual-root height register, not an unmarked mean.

## The local shared-credit 57 example

N=56=2^3·7, L=57: the delay j_d is 1,2,4 with probabilities 1/4,1/4,1/2. Exact variance formula gives approximately 1.28290645e−5 (leading 1/(24*57²)=1.28244588e−5); the mean correction is about −8.3718e−101. Thus the apparent cancellation of the global average is not a uniform reduction of root heights. The leading primitive phase variance factor from the raw root is 2/24=1/12, with the same actual cyclotomic local credits preserved. At conductor 56 the fourth-order correction is approximately −3.9472e−9; at conductor 2 the first-order correction is about −0.0176996. Both are conjugacy-invariant heights.

## Exact replay

The Ramanujan-kernel equality was tested by clearing denominators over BigInt for every N=2..100 and k,l=1..40 (158,400 comparisons). Numeric individual heights/variance are only illustrations; the exact mean uses log1p to avoid catastrophic cancellation.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function divs(n){let a=[];for(let d=1;d<=n;d++)if(n%d===0)a.push(d);return a}
function phi(n){let a=0;for(let j=1;j<=n;j++)if(gcd(j,n)===1)a++;return a}
function mob(n){let z=n,v=1;for(let p=2;p*p<=z;p++)if(z%p===0){z/=p;v=-v;if(z%p===0)return 0;while(z%p===0)z/=p}return z>1?-v:v}
const ram=(d,k)=>divs(gcd(d,k)).reduce((a,e)=>a+e*mob(d/e),0);
const bgcd=(a,b)=>b?bgcd(b,a%b):a;
let checks=0;for(let N=2;N<=100;N++){let D=divs(N),f=D.map(phi),Q=f.reduce((a,x)=>a*BigInt(x)/bgcd(a,BigInt(x)),1n),C=D.map(d=>Array.from({length:41},(_,k)=>ram(d,k)));
for(let k=1;k<=40;k++)for(let l=1;l<=40;l++){let z=0n;for(let i=0;i<D.length;i++)z+=BigInt(C[i][k]*C[i][l])*(Q/BigInt(f[i]));let g=gcd(k,N),h=gcd(l,N);if(g===h){if(z*BigInt(phi(N/g))!==Q*BigInt(N))throw Error("orth");}else if(z!==0n)throw Error("cross");checks++}}
function packet(N,L){let D=divs(N),mean=0,v=0,vals=[];for(let d of D){let f=phi(d),delta=0;for(let k=1;k<=100;k++)delta+=(-1)**(k+1)*ram(d,k)/(k*f*L**k);mean+=f*delta/N;v+=f*delta*delta/N;let delay=1;while(!ram(d,delay))delay++;vals.push({d,f,delay,delta})}return {N,L,mean,exactMean:Math.log1p(-((-1)**N)*L**(-N))/N,variance:v-mean*mean,leading:1/(phi(N)*L*L),vals}}
console.log({checks,packet:packet(56,57)});
```

## Three archive mechanisms

- [March S62b anti-Ramanujan spectral concentration and HHI](https://github.com/eliottcassidy2000/math/commit/ccd8cfdbe056cb0d15d80043bd5d8fc8193c0ef1): one small average or uniform mode never certifies the strength of individual modes. Here the exact Fourier orbit norm gives the 1/phi(N) variance price.
- [Galois QR/NQR trace cancellation for LRC14](https://github.com/eliottcassidy2000/math/commit/b882a59ef5b6e5ebc127e8d6bc5b2e811d7c9d4c): averaging without matching physical orbit weights is invalid. Here uniform actual roots provide the precise phi(d)/N weights, not uniform conductors.
- [Erdős #25 delayed conductor variance](https://github.com/eliottcassidy2000/math/commit/ebec945cdebba1eba6df82b90f4016b11ca4d699): retains exact-conductor Fourier modes through a common mask rather than block entropy alone. In this distinct cyclotomic carrier the first surviving displacement is d/rad(d) and the covariance kernel is an exact orbit projection.

Finite reducible auxiliary carrier only. For irreducible CRT carriers one cannot assume these cyclotomic orbit identities survive.
