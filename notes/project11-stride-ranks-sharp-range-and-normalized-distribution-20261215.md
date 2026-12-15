# Sharp complete range of prime-field descent ranks for one Frobenius stride

[Shannon's scalar-expanded relations](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf1707bbfb3b5bbf621ebdd137063e1a424b727e/notes/project11-strided-frobenius-prime-descent-20261215.md) show why coefficient ranks fail to specify which prime-field witnesses survive. [Cauchy's rank bounds](https://github.com/eliottcassidy2000/math/blob/8545f32205183c57cb7450eabfab0a3346e2293e/research/project11_strided_frobenius_trace_rank_bounds.md) give the endpoints of a possible interval. Every integer in that interval is attainable even with a full coefficient return period. There is also an exact rank distribution in a specified normalized model. These are results about one fixed chosen witness and a supplied stride, not a claim about which witness the original Lean source chooses or about common heights across primes.

## Exact range

Let L=F_(p^e); a stride of a Frobenius powers fixes E=F_(p^g), g=gcd(a,e). For the coefficient list let V be its F_p-span of dimension R, and U=EV its E-span of dimension t. At t stride copies the coefficient functionals on U over E give all E-descents, by the [fixed-field Moore argument](https://github.com/eliottcassidy2000/math/blob/45aa6e9c3e6059f851d896bd69c5c90bd76b71b1/research/project11-strided-frobenius-exact-hidden-field-descent.md). A prime-field descent is precisely an E-linear functional U→E that takes V into F_p. For g=1 its dimension is t=R. For g>1 set k=R−t and b=g−1. The exact set of possible prime-field dimensions is all integers
```
max(0,t−bk)  ≤  d  ≤  t−ceil(k/b).
```
The admissible parameters satisfy t≤[L:E] and 0≤k≤bt. In particular the quadratic case g=2 forces d=2t−R.

Choose t vectors of V forming an E-basis, so the normalized V contains F_p^t⊂E^t. Choose an F_p-basis 1,η₁,…,η_b of E. The additional k independent vectors modulo F_p^t give k independent b×t scalar matrices. A functional that is prime-valued on the chosen E-basis is a row of t scalars from F_p. To be prime-valued on all V, that row must annihilate the row span of all k matrices. Call its dimension s; then d=t−s. Since there are bk rows, s≤min(t,bk). Conversely all k independent matrices lie in the space of matrices whose rows are in a common s-space, of dimension bs; thus s≥ceil(k/b).

For any admissible s, if s≥k partition the first s coordinate directions into k nonempty groups of size at most b. Within each group's matrix put one distinct direction in each row. If s<k, use k distinct matrix units supported on the first s columns, hitting every column; capacity bs≥k assures enough. These give independent matrices spanning exactly the desired s-space. Convert them back through the η-basis and add the normalized E-basis as named coefficients. To force full coefficient period e choose the first original E-basis vector to be a generator of L over F_p, then extend it to an E-basis of U. This leaves all relations unchanged while one named coefficient already has full return period. Hence period plus the ranks R,t can never narrow this interval without extra structure.

## Exact normalized-model distribution

Fix the embedded F_p^t inside E^t and choose uniformly a k-dimensional subspace of E^t/F_p^t (equivalently, a k-space of b×t scalar matrices). Write [n j]_p for the Gaussian binomial. The number of choices with combined row span dimension s is
```
[t s]_p · Σ_(j=0..s) (−1)^(s−j) p^binom(s−j,2) [s j]_p [b j k]_p,
```
where the last factor means the Gaussian binomial [b·j choose k]_p. For a fixed s-space S, the number of k-spaces whose rows lie in a given j-subspace J of S is [b·j choose k]_p. Invert the subspace lattice inside S (the Möbius coefficient for a codimension m inclusion is (−1)^m p^binom(m,2), from the Gaussian binomial identity), then choose S. The denominator for probabilities is [bt k]_p. For p=2, g=3, t=2 and R=3, there are **9** normalized packets of descent dimension 1 and **6** of dimension 0: these are the nine rank-one and six invertible nonzero binary 2×2 matrices. This distribution is only for that explicit random model, not for a field-selected Project 11 witness.

The [partial cyclic-read and erasure tests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e8f270e359b00b6418aec5503da38adbe1775ff/notes/project11-frobenius-erasure-trace-dual-rank.md) concern a different resource. The present interval shows exactly what can be decided from the two ranks while the individual scalar-expanded constraints are not yet known. No change of input Q and no lifting across different primes is involved.

Replay: 6,752 constructed rank triples, 44,444 small binary matrix banks, and 15,280 distribution checks.
```js
function rank(rows,p){
 const a=rows.map(r=>r.slice());if(!a.length)return 0;
 const mod=n=>(n%p+p)%p;let k=0;
 for(let j=0;j<a[0].length;j++){
  let u=k;while(u<a.length&&!a[u][j])u++;
  if(u===a.length)continue;
  [a[k],a[u]]=[a[u],a[k]];
  let inv=1;while(inv*a[k][j]%p!==1)inv++;
  for(let i=k+1;i<a.length;i++){const m=a[i][j]*inv%p;for(let l=j;l<a[i].length;l++)a[i][l]=mod(a[i][l]-m*a[k][l]);}
  k++;
 }
 return k;
}
function build(g,t,k,s){
 const b=g-1,newM=()=>Array.from({length:b},()=>Array(t).fill(0)),out=[];
 if(s>=k){
  let c=0;for(let i=0;i<k;i++){
   let m=newM();const n=Math.min(b,s-c-(k-i-1));
   for(let j=0;j<n;j++)m[j][c++]=1;
   out.push(m);
  }
 }else{
  for(let i=0;i<k;i++){let m=newM();m[Math.floor(i/s)][i%s]=1;out.push(m);}
 }
 return out;
}
let constructed=0,exhaustive=0;
for(const p of [2,3,5,7])for(let g=2;g<=6;g++)for(let t=1;t<=8;t++)for(let k=0;k<=(g-1)*t;k++)
 for(let s=Math.ceil(k/(g-1));s<=Math.min(t,(g-1)*k);s++){
  const M=build(g,t,k,s);
  if(rank(M.map(x=>x.flat()),p)!==k||rank(M.flat(),p)!==s)throw Error("construction");
  constructed++;
 }
for(const [b,t] of [[1,3],[2,2],[3,2]]){
 const masks=Array.from({length:(1<<(b*t))-1},(_,i)=>i+1);const sets=Array.from({length:b*t+1},()=>new Set());
 const vec=x=>Array.from({length:b*t},(_,i)=>(x>>i)&1);
 for(let i=0;i<masks.length;i++)for(let j=i;j<masks.length;j++)for(let k=j;k<masks.length;k++){
  const M=[masks[i],masks[j],masks[k]].map(vec),r=rank(M,2);
  const m=M.flatMap(x=>Array.from({length:b},(_,i)=>x.slice(i*t,(i+1)*t)));
  const s=rank(m,2);if(s<Math.ceil(r/b)||s>Math.min(t,b*r))throw Error("bounds");
  sets[r].add(s);exhaustive++;
 }
 for(let k=1;k<=Math.min(3,b*t);k++)for(let s=Math.ceil(k/b);s<=Math.min(t,b*k);s++)
  if(!sets[k].has(s))throw Error("missing intermediate dimension");
}
console.log({constructed,exhaustive});
```
```js
function gauss(p,n,k){
 if(k<0||k>n)return 0n;
 const q=BigInt(p);let a=1n,b=1n;
 for(let i=0;i<k;i++){a*=q**BigInt(n-i)-1n;b*=q**BigInt(k-i)-1n;}
 return a/b;
}
function count(p,b,t,k,s){
 let total=0n;
 for(let i=0;i<=s;i++){
  const e=s-i;
  total+=BigInt((-1)**e)*BigInt(p)**BigInt(e*(e-1)/2)*gauss(p,s,i)*gauss(p,b*i,k);
 }
 return gauss(p,t,s)*total;
}
let num=0;
for(const p of [2,3,5,7])for(let b=1;b<=5;b++)for(let t=1;t<=8;t++)for(let k=0;k<=b*t;k++){
 let sum=0n;
 for(let s=0;s<=t;s++){
  const v=count(p,b,t,k,s);
  if((s>=Math.ceil(k/b)&&s<=Math.min(t,b*k))!==(v>0n))throw Error("support");
  sum+=v;num++;
 }
 if(sum!==gauss(p,b*t,k))throw Error("distribution");
}
if(count(2,2,2,1,1)!==9n||count(2,2,2,1,2)!==6n)throw Error("example");
console.log(num);
```
