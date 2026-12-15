# Two Smith slots can hide fewer cycle counts than their marginal spectra predict

In the split, common-rank cycle model of [the scalar last-collision calculation](https://github.com/eliottcassidy2000/math/blob/87d61529139c9f74c7d731f4393365c5b2d46b6c/research/project11-weighted-cycle-last-precision-collision.md), supply two ordered Smith valuations on each of m named labels. Fix an integer K>0. In the first slot use 0 on U and K elsewhere; in the second use K on V and 2K elsewhere. Suppose U and V are disjoint, each has size k≥1, and at least one label lies outside U∪V. Thus the slots are always correctly ordered, and the two label sets with the smaller valuations really differ. Precision N>2K makes every slot live.

Put T=min(2k,m−k−2). Let T* be T if K is even or T is odd, and T−1 otherwise.

**Exact last collision.** If T*≤1, the scalar weighted saving already determines cycle count at every saturated integer precision. Otherwise the largest collision precision is **(3+T*)K/2**, and different cycle parities actually collide there. For real precision the last collision, when it lies above 2K, is (3+T)K/2. The distinction between integral and real thresholds cannot be recovered from the marginal Smith lists alone.

## Reduction to two kinds of cold cycles

For a partition into c cycles let q count cycles contained entirely in U or entirely in V. The weighted saving is
```
S(N) = (2N−3K)c + K q.
```
Every set partition can be realized as the cycle partition of a permutation. At fixed c the possible q have extrema
```
q_max(c)=min(2k,c−1),
q_min(c)=max(0,2k−2(m−c)).
```
For the maximum, put as many low labels as possible in singleton cycles; an outside label automatically requires one noncold cycle. For the minimum start from all singletons. Each merge kills at most two cold cycles, and pairing one U-label with one V-label realizes all the losses until no cold cycles remain. Further merges cannot create one.

For adjacent cycle counts c and c+1, the maximum possible positive gap q(c)−q(c+1) is T: before c=m−k−1 the maximum q(c) is nondecreasing while the minimum q(c+1) is zero; afterward the minimum increases by two per step while the maximum increases by at most one. For a higher excess h≥2, the maximum gap is at most T by monotonicity of q_min, so its normalized gap is at most T/2. A collision requires 2N−3K=K(q(c)−q(c+h))/h. The real maximum is attained at h=1 using the extremal partitions above. If integer precision rejects that maximum, K is odd and T is even. The next gap T−1 is realized at h=1 by replacing one U–V pair in the higher-cycle partition with a low–outside pair, leaving the other low label a singleton. No higher excess can beat it: for T≥2 one has T/2≤T−1. Saturation demands the normalized gap be strictly above one. This proves the formula including the noncollision cases.

## Same per-slot data, different last collision

Take m=6, k=2 and K even. With disjoint low sets, the last collision is at 5K/2. A three-cycle partition can have two cold singleton cycles; a four-cycle partition can pair both low sets across and have none. In contrast, with **the same two marginal valuation lists** but U=V, the last collision is at 7K/2: after removing the per-slot shift K the two slots give the same scalar observer at effective precision N−K/2, and the scalar formula gives its last collision at 3K. The two-slot bottleneck keeps the joint label assignment, not just the multiset in each slot.

This is a finite split cycle calculation. It does not assume arbitrary original Project 11 operators diagonalize jointly. The replay enumerates all set partitions for 96 small parameter choices and checks the opposite-parity witness at the last saturated collision.

```js
let checked=0;
for(let m=3;m<=9;m++)for(let k=1;2*k<m;k++){
 const P=[],U=(1<<k)-1,V=U<<k;
 function add(x,A){if(x===m){P.push([A.length,A.reduce((s,y)=>s+Number((y&U)===y)+Number((y&V)===y),0)]);return;}
 for(let i=0;i<A.length;i++){A[i]|=1<<x;add(x+1,A);A[i]^=1<<x;}add(x+1,A.concat(1<<x));}
 add(0,[]);const pairs=[...new Set(P.map(x=>x.join()))].map(s=>s.split(",").map(Number));
 const T=Math.min(2*k,m-k-2);
 for(let K=1;K<=6;K++){
  const tt=T-Number(K%2&&T%2===0),pred=tt>1?(3+tt)*K/2:2*K;let last=2*K,odd=false;
  for(let N=2*K+1;N<=Math.floor((3+T)*K/2)+1;N++){
   const D=new Map;let col=false,par=false;
   for(const [c,q] of pairs){const s=c*(2*N-3*K)+K*q,A=D.get(s)??[];if(A.some(b=>b!==c))col=true;if(A.some(b=>(b^c)&1))par=true;A.push(c);D.set(s,A);}
   if(col){last=N;odd=par;}
  }
  if(last!==pred||(last>2*K&&!odd))throw Error([m,k,K,T,last,pred]);
  checked++;
 }
}
console.log({checked});
```
