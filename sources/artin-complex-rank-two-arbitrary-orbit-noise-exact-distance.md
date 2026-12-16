# Exact arbitrary-orbit trace distance in complex rank two

This extends the [rank-one calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78e89e3474054e3c69c9136fa33eabe9b0827641/sources/artin-complex-rank-one-arbitrary-orbit-noise-exact-distance.md). Let each factor have two eigenvalues, counted with multiplicity, among the m-th roots of unity, with m>1. Read the power trace at each divisor of m, one named slot per Galois orbit as in the source. If a≥b are the two largest exponents in the prime factorization of m (put b=0 for a prime power), the exact minimum distance between distinct unordered spectra is
```
τ(m) / ((a+1)(b+1)).
```
Thus for e wrong reports and u flagged erasures, rank two has an ambiguity exactly when 2e+u reaches this number. For m=12 the distance drops from two in rank one to one in rank two; spectra with eigenvalue indices {0,2} and {6,8} differ only at divisor 1. For m=30 it drops from four to two.

## Reduction to matching or antipodal cancellation

Two unordered pairs on the complex unit circle with a nonzero common sum are identical: the two intersection points of the circle with its translate about their common midpoint determine the pair. A zero sum instead means an antipodal pair. For spectra (x,y),(z,w), let Q,R be the least common multiples of the quotient orders for the straight and crossed matchings respectively. Both exceed one. Their powered spectra match at the divisors divisible by Q or R. Equality without matched powered spectra occurs only when both powered sums are zero.

For an odd m that exception is absent. Select a prime from Q and a prime from R, permitting the same prime twice. Every divisor omitting these primes gives a disagreement. The number of such divisors is at least the claimed formula. For the upper bound, let ξ,η have orders two distinct primes with the largest exponents. The rectangle {1,ξη} versus {ξ,η} agrees once either prime divides the read. At the other divisors, the difference is (1−ξ^d)(1−η^d), nonzero even at even m. For a prime power, use a common eigenvalue plus a changed eigenvalue of quotient order p; the lower bound is the trivial one differing slot (or invert the finite Fourier transform, using all conjugates).

## Why antipodality does not improve the minimum

Suppose m is even and not a prime power. Put A=v₂(m) and let B be the largest exponent among its odd primes. A whole fixed 2-adic divisor layer, restricted further by omitting any single odd prime, has size at least τ(m)/((A+1)(B+1)), hence at least the claimed minimum. Let I be the least common multiple of the two internal quotient orders, and use odd subscripts for odd parts. If the two internal 2-parts have unequal order, or one has order one, simultaneous antipodality never happens. Otherwise they both have order 2^k, and a zero-sum exception needs precisely v₂(d)=k−1 and I_odd|d. The matching orders cannot both be odd, since their quotients together generate the internal quotients at 2.

* For k≥2, take v₂(d)=0; no zero-sum exception is possible and at most one matching order is odd. If it is odd it exceeds one, so omit one of its odd prime factors; if neither is odd, the whole layer disagrees.
* For k=1 and both matching orders even, take v₂(d)=0 and omit an odd prime dividing I_odd, if one exists.
* If I_odd=1 and k=1, both original spectra are antipodal. For even d each pair collapses to a double eigenvalue. These doubles agree iff the quotient x/z has order dividing d. Distinct spectra imply that this quotient has an odd prime factor or a 2-part of order at least four. In the first case take the layer v₂(d)=1 and omit that odd prime. In the second take the full layer v₂(d)=1.
* It remains that k=1, one matching order Q is odd, and I_odd>1. If R_odd=1, use v₂(d)=0 and omit any odd prime in Q. That prime also divides I_odd: any odd prime in one of Q,R,I is in at least one of the other two, because internal quotients and either matching generate the other matching, while the two matchings generate the internals. If R_odd>1, the three nonempty odd-prime supports of Q, R and I have a hitting set of at most two primes (first hit two with a common prime, then hit the third). Omitting the chosen primes gives disagreements in **every** 2-adic layer, again at least the claimed minimum.

The named slots here are for local power traces, not a claim that the associated spectral data lift to global Artin factors.

## Rigidity and exact-order counts at odd composite order

Assume m is odd and has at least two distinct prime factors. At minimum distance Q and R must themselves be **distinct primes** p,q realizing the two largest exponents. In fact a common prime, or picking the same prime from both, gives a strictly larger lower bound. For distinct picked primes, adding any extra prime or exponent to either matching order strictly enlarges its disagreement set: there is a divisor divisible by that picked prime alone that no longer satisfies either matching. Thus the only minimum erasures are the divisors coprime to pq for these prime pairs.

Put h=m/(pq). For a fixed optimal {p,q}, every collision at this minimum is the pair of diagonals of a two-by-two rectangle in one coset of the subgroup of order pq. The two surviving reads at p and q specify the two projected multisets; if either coordinate repeats there is only one reconstruction, otherwise there are exactly two. Hence the number of nontrivial fibers is
```
h * binom(p,2) * binom(q,2).
```
If both spectra must have exact order m, replace h by φ(h), and the minimum distance stays the same. Indeed a coset has one fixed residue modulo h, and every prime dividing h is fully represented in the order exactly when that residue is nonzero modulo the prime. A prime dividing m but not h is p or q with exponent one, and its two distinct coordinates already guarantee that one eigenvalue is nontrivial there. For m=45 the single minimum erasure gives 90 binary fibers, 60 of them with both factors of exact order 45. This rigidity statement is for odd m; even antipodal cancellations can create further minimizing configurations.

## Replay

Common rotation of the two pairs allows the first eigenvalue of the first pair to be 1. The exact congruence in the replay counts matches and zero sums without floating-point roots of unity.

```js

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=m=>Array.from({length:m},(_,i)=>i+1).filter(i=>m%i===0);
function run(m){
 let best=Infinity,ex=[],ds=div(m), typ=new Set();
 const ord=Array.from({length:2*m+1},(_,i)=>m/gcd(m,i-m));
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=b;c<m;c++){
  if(!b&&c===a)continue;
  const q=lcm(ord[m-b],ord[m+a-c]),r=lcm(ord[m-c],ord[m+a-b]),t=ord[m+a],u=ord[m+b-c];
  let n=0,bonus=0;
  for(const d of ds)if(d%q&&d%r){
   if(t%2===0&&u%2===0&&d%t===t/2&&d%u===u/2){bonus++;continue;}
   n++;
  }
  if(n<best){best=n;ex=[];typ.clear();}
  if(n===best){if(ex.length<4)ex.push([a,b,c,q,r,bonus]);typ.add(bonus>0?"antipodal":"match");}
 }
 return [m,best,[...typ],ex];
}
function want(m){
 const a=[];let k=m;
 for(let p=2;p<=k;p++)if(k%p===0){let e=0;while(k%p===0){k/=p;e++;}a.push(e+1);}
 a.sort((a,b)=>b-a);
 return div(m).length/a[0]/(a[1]??1);
}
for(let m=2;m<=80;m++){
 if(run(m)[1]!==want(m))throw Error("rank two at "+m);
}

```
