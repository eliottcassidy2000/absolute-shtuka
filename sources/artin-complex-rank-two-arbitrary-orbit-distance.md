# Complex rank two: exact arbitrary-orbit trace distance, even and odd order

Let m>1 be the order bound, retain the rank, and report one named trace for each Galois orbit of powers. Put A≥B for the two largest prime exponents of m (B=0 if there is only one prime). For two distinct multisets of two eigenvalues, the minimum Hamming distance between their reported words is exactly
```
tau(m) / ((A+1)(B+1)).
```
Thus e wrong reports and u marked erasures first allow ambiguity when 2e+u reaches this number. This extends the [rank-one orbit calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78e89e3474054e3c69c9136fa33eabe9b0827641/sources/artin-complex-rank-one-arbitrary-orbit-noise-exact-distance.md), where only the largest exponent enters. The rank-two word at order 12 needs just **one** erasure, versus two at rank one: spectra with exponent pairs {0,10} and {6,4} first differ only at the primitive-power orbit. The bound concerns local trace data.

## Lower bound: two matchings and the only extra zero

Index each report by the order d|m of its character, so comparing the reported powers is comparing two sums of d-th roots. Two multisets of two unit complex numbers with a common **nonzero** sum must coincide: each summand is an intersection of the unit circle with the circle centered at the common sum. The only extra way to agree is for both sums to be zero, with both pairs antipodal.

For labels (a,b) and (c,f) modulo m, matching the powered unordered pairs is the union of two divisor ideals, one for each pairing. Their top moduli are gcd(m,a-c,b-f) and gcd(m,a-f,b-c), both proper since the original multisets differ. Each proper ideal can be enlarged to a maximal proper ideal, restricting one prime exponent by at least one. If the two restrictions are on distinct primes p,q, at least tau(m)/((v_p(m)+1)(v_q(m)+1)) reports miss both; if they are on the same prime the lower bound only improves. This proves the claimed lower bound if there is no extra antipodal agreement.

All antipodal agreements, when possible, have one fixed 2-adic exponent s with 1≤s≤v_2(m), namely one plus the common valuation of a-b and c-f capped in the sense that differences divisible by 2^v_2(m) never qualify. The odd modulus part ranges over the divisors of gcd(odd part of m,a-b,c-f). Let d_* be the largest such modulus (the full odd gcd times 2^s). If the two unordered pairs match at d_*, all antipodal agreements are already in the matching ideals.

Otherwise, look at the odd part of d_*. On each of its prime-power components the two roots of each pair have the same residue. If the two pairs disagree on any one such component r^k, both matching ideals require v_r(d)<k. Every additional zero agreement still requires v_2(d)=s. Consequently all moduli with full r-exponent and 2-exponent different from s are disagreements, at least
```
tau(m) v_2(m) / ((v_r(m)+1)(v_2(m)+1)).
```
This is no smaller than the claimed bound. If no odd component disagrees, failure to match at d_* means the classes of the two antipodal pairs already differ modulo 2^(s−1). At every modulus with 2-exponent s−1 they then fail to match and cannot both be antipodal, giving tau(m)/(v_2(m)+1) disagreements. This completes the even-order argument.

## Construction and replay

For distinct primes attaining A,B use the crossed pairs {0,L+K} versus {L,K}, with L=m/p and K=m/q. They match at every modulus dividing L or K, leaving exactly the target number of reports. For prime powers pad a minimum-distance rank-one pair with one shared eigenvalue. The following independent finite check uses only integer matching or parity, never floating complex traces.

```js
for(let m=2;m<=36;m++){
 const ds=Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0), words=[];
 for(let a=0;a<m;a++)for(let b=a;b<m;b++)words.push(ds.map(d=>{
  const x=a%d,y=b%d,S=Math.abs(x-y);
  return d%2===0&&2*S===d?-1:Math.min(x,y)*d+Math.max(x,y);
 }));
 let min=ds.length;
 for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++)
  min=Math.min(min,words[i].reduce((s,x,k)=>s+Number(words[j][k]!==x),0));
 let n=m;const ex=[];
 for(let p=2;p<=n;p++)if(n%p===0){let a=0;while(n%p===0){n/=p;a++;}ex.push(a);}
 ex.sort((a,b)=>b-a);
 if(min!==ds.length/((ex[0]+1)*((ex[1]??0)+1)))throw Error(m);
}
console.log("All exact rank-two distances through order 36 verified.");
```
