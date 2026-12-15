# A floor-sum decoder for corrupted Project 11 slack packets

Use the [unit-B Euclidean chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d7a0f9b061d3ebdad7c9e2618f444f4434d0a547/sources/project11-unit-B-chart-and-slack-height-detection.md). Fix the same integer m>1 in every packet. The canonical normalized coordinate is V=c/Q where Q=mc+d, 0≤d<m. The source has Q a power of its base prime; the decoder requires only Q≤X and that Q be a unit at the reported places. Slack is U=1−mV.

Discard known erasures and trim each remaining p-adic slack packet at precision n to its usable modulus p^max(0,n−v_p(m)) for V. Technically, take (1−U)/p^v_p(m) and divide by the unit part of m. If a visible low digit contradicts U=1 mod p^min(n,v_p(m)), the packet is a detectable error and may be erased. CRT combines the remaining readings into r mod M. Let B be a supplied upper bound on the product of the effective moduli of the undetected bad packets. Then the sufficient recovery condition is
```
B² X (m−1) < m M.
```
Under that condition the decoder below exactly recovers V. It does not need to guess the bad primes, enumerate prime powers, or compare two candidate source charts.

## One-sided lattice certificate

Put L=mM and a=1−mr mod L. If the product of the bad effective moduli is b, the true pair of positive denominator and nonnegative remainder gives a lattice point
```
(q,z)=(bQ,bd),     z ≡ a q mod L.
```
Indeed aQ−d=m(c−rQ), and M divides b(c−rQ): each good factor divides c−rQ, and each bad factor divides b. The point lies in the rectangle 1≤q≤B X, 0≤z≤B(m−1). Any two lattice points in that rectangle have determinant in Lℤ. The determinant has absolute value at most B²X(m−1), with **no factor of two** because the two products being subtracted are nonnegative and individually bounded. Thus all such points are collinear with the true point, and any one recovers
```
V = (q−z)/(mq).
```
The recovering lattice point need not itself be a canonical chart or be divisible by the true error locator.

## Finding the point without a search over denominators

For Y=B(m−1)<L and integer q, the least residue a q mod L is at most Y iff
```
1 + floor(a q/L) − floor((a q+L−1−Y)/L) = 1.
```
Sum this indicator over 1≤q≤N using two Euclidean floor sums. The standard recurrence divides out the integral parts of the slope and intercept, then swaps numerator slope and modulus by counting the same lattice staircase from the other axis. Binary search the first N at which the count is positive. This uses O(log(BX) log(mM)) integer arithmetic steps for the search, beyond the initial CRT. An empty rectangle certifies that the height/error premises cannot all hold. A nonempty rectangle gives a candidate coordinate, not an independent check that the source hypotheses hold.

The replay below corrupts the p=7 packet modulo 49 and reads at p=17 to precision 17², where one digit is lost to m. It recovers 14/243 with M=4,352,425 and X=300. Neither the decoder nor the sufficient bound gives a simultaneous original Lean cutoff, a source-prime selection theorem, or an absolute shtuka. It recovers a normalized coordinate, not necessarily the raw slots.

```js
function inv(a,m){
 let [r,s,u,v]=[a,m,1n,0n];
 while(s){const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
 if(r!==1n)throw Error("not a unit");return (u%m+m)%m;
}
const mod=(a,m)=>(a%m+m)%m;
function floorSum(n,m,a,b){
 let ans=0n;
 while(true){
   if(a>=m){ans+=(n*(n-1n)/2n)*(a/m);a%=m;}
   if(b>=m){ans+=n*(b/m);b%=m;}
   const y=a*n+b;
   if(y<m)return ans;
   [n,b,a,m]=[y/m,y%m,m,a];
 }
}
function decode(m,X,B,r,M){
 const L=m*M,K=B*X,Y=B*(m-1n),a=mod(1n-m*r,L);
 if(K*Y>=L)throw Error("height certificate fails");
 function count(N){return N+floorSum(N,L,a,a)-floorSum(N,L,a,a+L-1n-Y);}
 if(count(K)===0n)throw Error("no candidate");
 let lo=1n,hi=K;
 while(lo<hi){const q=(lo+hi)/2n;if(count(q))hi=q;else lo=q+1n;}
 const d=mod(a*lo,L);if(d>Y)throw Error("bad residue");
 return [lo-d,m*lo,lo,d];
}
function test(){
 const m=17n,Q=243n,d=5n;
 let r=0n,M=1n;
 for(const [p,n,error] of [[5n,2n,0n],[7n,2n,9n],[11n,1n,0n],[17n,2n,0n],[19n,1n,0n]]){
   let s=0n,ms=m;while(ms%p===0n){ms/=p;s++;}
   if(n<=s)continue;
   const R=p**(n-s),raw=mod(d*inv(Q,p**n)+error,p**n);
   let x=1n-raw;if(x%p**s)throw Error("unusable packet");
   const v=mod(x/(p**s)*inv(ms%R,R),R);
   r+=M*mod((v-r)*inv(M%R,R),R);M*=R;
 }
 const ans=decode(m,300n,49n,r,M);
 if(ans[0]*Q!==ans[1]*14n)throw Error("wrong coordinate");
 return [M,r,...ans].map(String);
}
const out=test();

if(String(out)!=="4352425,3066473,11662,202419,11907,245")throw Error(String(out));
```
