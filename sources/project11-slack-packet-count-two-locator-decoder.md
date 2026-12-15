# Packet-count CRT decoding without squaring the largest packet

In the [floor-sum decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/52b6d0981068f1dce4953852552ecbca998a0f87/sources/project11-slack-error-locator-floor-sum-decoder.md), replace a multiplicative bound on bad blocks by a bound of t on their number. Order the usable whole prime-power packet moduli R_1≥⋯≥R_n, put M=∏R_i and C=∏_(i≤min(2t,n)) R_i. A certified denominator divisor G (unit at these primes) may also be supplied, as in [the divisor decoder](https://github.com/eliottcassidy2000/math/blob/dd4a575cd3885f2a64f3c34141b890c2757c5fec/research/ramanujan_project11_slack_decoder_known_denominator_factor.md). The sufficient condition for recovery is
```
C floor(X/G) (m−1) < mM.
```
The search uses at most 2^t floor-sum decoders, independent of the total number of packets (beyond CRT and validation). At t=1 this uses the product of the two biggest *distinct packets*, rather than the square of the biggest one.

## The two-locator geometry and the algorithm

Two eligible source charts Q_i=G q_i, d_i=Q_i−mc_i can disagree only within the union of their two bad sets, whose modulus product is at most C. On all other packets c_1q_2−c_2q_1≡0 by invertibility of G. Therefore q_2d_1−q_1d_2 is divisible by m times the common good modulus, which is at least mM/C. Its absolute value is at most floor(X/G)(m−1) since both products are nonnegative. The displayed bound forces it to vanish and hence both charts have the same V.

For decoding, guess only which among the largest t packets are bad, and erase that subset F. Write A=∏_(i∈F) R_i and take B to be the product of the largest t−|F| moduli outside the top t. Run the Hardy–Ramanujan floor-sum decoder with remaining CRT modulus M/A and horizontal budget floor(X/G). Indeed A B²≤C: match one B copy to the un-erased part of the top t, whose entries are each at least as large, and the other B copy to the next t slots. The correct guess thus has a valid observation rectangle and the recovered slope is the actual one. For all guesses, reduce the candidate and validate it against the original packet list and source bounds. In the relaxed chart model with G, use the smallest scalar lifting the reduced denominator to a multiple of G; larger scalars only increase the nonnegative remainder and the denominator. The previous determinant argument guarantees all surviving guesses agree. A prime-power source constraint can be checked separately and is not assumed in this decoder.

The old corrupted-packet example has biggest moduli 49 and 25, m=17 and M=4,352,425. The guaranteed X increases from 1,926 to **3,775**, with no known divisor and no change in the packets. This improves the uniform certificate, not the example-specific [ray census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/359a53295d2500b8e8cfad5eb46b62a93fce4bef/sources/project11-slack-exact-ray-census.md) which independently proves uniqueness beyond that point. No claim about unknown Project 11 source primes or Lean cutoffs.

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

function decodePackets(m,X,T,packets,G=1n){
 const ordered=packets.slice().sort((a,b)=>a[0]>b[0]?-1:1);
 const full=ordered.reduce((x,[R])=>x*R,1n);
 let g=G,h=full;while(h){const k=g%h;g=h;h=k;}if(g!==1n)throw Error('G must be a unit at packet primes');
 const top=ordered.slice(0,T), rest=ordered.slice(T);
 const C=ordered.slice(0,2*T).reduce((x,[R])=>x*R,1n);
 if(X/G*(m-1n)*C>=m*full)throw Error("height certificate fails");
 const result=new Map();
 for(let S=0;S<(1<<top.length);S++){
   const keep=top.filter((_,i)=>!(S>>i&1)), deleted=top.length-keep.length;
   const B=rest.slice(0,T-deleted).reduce((n,[R])=>n*R,1n);
   let M=1n,r=0n;
   for(const [R,v] of [...keep,...rest]){
      r+=M*mod((v-r)*inv(M%R,R),R); M*=R;
   }
   const L=m*M,K=B*(X/G),Y=B*(m-1n),a=mod(G*(1n-m*r),L);
   if(K*Y>=L)throw Error("branch did not inherit the bound");
   const count=N=>N+floorSum(N,L,a,a)-floorSum(N,L,a,a+L-1n-Y);
   if(!count(K))continue;
   let lo=1n,hi=K;
   while(lo<hi){const q=(lo+hi)/2n;if(count(q))hi=q;else lo=q+1n;}
   const x=G*lo,z=mod(a*lo,L);
   let c=x-z,Q=m*x, i=c,j=Q;
   while(j){const t=i%j;i=j;j=t;}
   if(i<0n)i=-i;c/=i;Q/=i;
   if(c<0n||Q>X)continue;
   const unit=ordered.every(([R])=>{let a=Q,b=R;while(b){const t=a%b;a=b;b=t;}return a===1n;});
   if(!unit)continue;
   let a0=Q,b0=G;while(b0){const t=a0%b0;a0=b0;b0=t;}
   const Q0=Q*G/a0;
   if(Q0>X || (Q-m*c)*(Q0/Q)>=m)continue;
   if(ordered.filter(([R,v])=>mod(c-v*Q,R)!==0n).length>T)continue;
   const f=c+"/"+Q;result.set(f,[String(c),String(Q)]);
 }
 return [...result.values()];
}
const m=17n,Q=243n,d=5n;
const packets=[[5n,2n,0n],[7n,2n,9n],[11n,1n,0n],[17n,2n,0n],[19n,1n,0n]].map(([p,n,error])=>{
 let s=p===17n?1n:0n, ms=m/p**s, R=p**(n-s);
 const raw=mod(d*inv(Q,p**n)+error,p**n);
 return [R,mod((1n-raw)/(p**s)*inv(ms%R,R),R)];
});
const x=decodePackets(m,3775n,1,packets);
if(JSON.stringify(x)!=='[["14","243"]]')throw Error(JSON.stringify(x));

```
