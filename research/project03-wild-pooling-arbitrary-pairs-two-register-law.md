# Pooled wild-jet disagreements without a shared baseline

For p≥5, [the common-baseline pooling theorem](https://github.com/eliottcassidy2000/math/blob/ebc0201c48e7f896814b5dd99f6b0e8c85d3fbed/research/ramanujan-project03-odd-p-pooled-wild-torsion-cap.md) caps all normalized charges at the p-adic separation of two strides. A second bank need not have the same baseline. The correct marks on an arbitrary **unordered stride pair** are its sum and product.

Work in the common logarithmic coordinate with output labels j=1,…,N−1 corresponding to grades j+1. For two nondegenerate pairs (d,e) and (u,v), with all strides in pℤ_p, let

    S=d+e, P=de, S'=u+v, P'=uv,
    t=min(v_p(S'−S),v_p(P'−P)).

Use independent inputs in the two normalized comparisons, dividing each map difference by its own (d−e)/2 or (u−v)/2. After the common output change U_(d,e)^(-1) from the [difference factorization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/230cbdeb509f282a932839e877cf9bedd793cb44/research/project03-normalized-wild-jet-difference-smith.md), the pooled marked image is exactly

    diag(1,…,N−1) R^(N−1) + p^t R^(N−1).

Thus the output charges in p-digits are min(v_p(j),t). Identical unordered pairs give t=∞ and the one-bank result. Equal sums alone are not enough: for p≥5 the pairs (p,3p) and (0,4p) share sum 4p, but their products differ by a unit times p², so pooling still removes every charge above two digits. Here stride zero means the formal limiting normalized sampler; the same theorem works for nonzero pairs. A family of pairs uses the minimum such t over its members. Nothing here replaces the common-prime comparison by global descent.

## Divided powers retain both marked registers

Write E(Z)=(exp Z−1)/Z and let h_m(S,P)=Σ_(i=0)^m d^(m−i)e^i, the weighted-homogeneous polynomial satisfying h_0=1, h_1=S and h_m=S h_(m−1)−P h_(m−2). The j-th column of U, before truncation, has coefficient at shift r−1 given by

    c_(j,r) h_(r−1)(S,P),     c_(j,r)=(2/j)[Z^r] E(Z)^j.

At r=1 this is the unit diagonal. At r=2 and r=3 the constants are respectively (3j+1)/12 and j(j+1)/24, and the corresponding marks are S and S²−P. In particular modulo p^(t+1), the variation at shift one is (3j+1)ΔS/12, and at shift two it is −j(j+1)ΔP/24. The contribution from Δ(S²) vanishes there because S and S' are divisible by p.

For r≥3 the difference of the homogeneous factors has valuation at least t+r−3: a marked S replacement costs at least t and leaves weighted degree r−2, while a P replacement costs at least t and leaves degree r−3. To bound the scalar denominator, expand E^j using k nonconstant factors with positive degrees a_i summing to r. The normalization 1/j pulls out binom(j−1,k−1)/k. The other denominators are (a_i+1)!. Thus the worst valuation loss is bounded by floor(r/(p−1))+floor(log_p r). For r≥6 and p≥5 this is at most r−4 (check r=6,7 directly in the bound, then use log_5 r≤r/4 for r≥8). At r=5 the sharper bound is one digit: for k=5 all a_i=1, and otherwise at most one factorial can contribute p, while k has no p-factor. At r=4 the bound is at most one digit; this possible term only shifts by three. Hence U'−U is divisible by p^t, and after dividing by p^t only shifts one, two and possibly three remain modulo p. Each U separately is the identity modulo p by the same estimates, or by the [first-layer comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b0b1fc0601c9af9d2efe5686e2bb462bb409da68/sources/project03-wild-pooled-second-digit-sharp-prime-five-and-up.md).

## Hit every missing axis

Let j₀ be a positive label divisible by p. If ΔS has valuation t, use normalized live column j₀−1. Its shift-one coefficient divided by p^t is a unit at j₀; further shifts reach only live labels j₀+1 and j₀+2. Otherwise ΔP has valuation t: use column j₀−2. The shift-one change vanishes, and the shift-two coefficient divided by p^t is a unit at j₀, because (j₀−2)(j₀−1) is a unit. A possible shift-three term is again live. The common output change is the identity modulo p, so it preserves these leading marks after dividing the differences by p^t. Every live axis is already in the image of the first bank after that output change. Nakayama's lemma applied to the image of p^tR^(N−1) in the pooled quotient yields exact containment. The reverse containment follows from U'−U being divisible by p^t. This proves equality including all higher digits, rather than only a residue rank. For a family, choose a pair attaining the minimum separation and compare every member to one of those two.

## Replay

The replay checks 108 profiles by rectangular modular elimination, including equal sums with different products, competing valuations, and repeated unordered pairs. It works in the physical logarithmic frame before comparing Smith values.

```js
console.log((()=>{

const K=30,F=[1n],S=Array.from({length:K+1},()=>Array(K+1).fill(0n));S[0][0]=1n;
for(let n=1;n<=K;n++){F[n]=F[n-1]*BigInt(n);for(let j=1;j<=n;j++)S[n][j]=S[n-1][j-1]+BigInt(j)*S[n-1][j]}
function inv(x,m){let a=(x%m+m)%m,b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error('unit');return (u%m+m)%m}
function raw(p,d,e,N,M){
 return Array.from({length:N-1},(_,i)=>Array.from({length:N-1},(_,k)=>{
  let n=i+2,j=k+1;if(n<=j)return 0n;
  let x=2n*F[j]*S[n][j]*(d**BigInt(n-j)-e**BigInt(n-j)),y=F[n]*(d-e)*BigInt(j);
  while(y%p===0n){if(x%p!==0n)throw Error('integral');x/=p;y/=p}
  return (x*inv(y,M)%M+M)%M;
 }));
}
function val(x,p){if(!x)return Infinity;let v=0;while(x%p===0n){x/=p;v++}return v}
function smith(W,p,M){
 let out=[];
 for(let k=0;k<W.length;k++){
  let i=k,j=k;
  for(let x=k;x<W.length;x++)for(let y=k;y<W[0].length;y++)if(val(W[x][y],p)<val(W[i][j],p))[i,j]=[x,y];
  [W[i],W[k]]=[W[k],W[i]];for(let row of W)[row[j],row[k]]=[row[k],row[j]];
  let v=val(W[k][k],p),d=p**BigInt(v),u=inv(W[k][k]/d,M/d);out.push(v);
  for(let i=k+1;i<W.length;i++){let z=W[i][k]/d*u;for(let j=k;j<W[i].length;j++)W[i][j]=((W[i][j]-z*W[k][j])%M+M)%M}
 }
 return out.join(',');
}

let tests=0;
for(const p of [5n,7n,11n])for(const N of [6,12,20,27]){
 const M=p**20n;
 for(const [d,e,u,v] of [
  [p,0n,2n*p,0n],[p,-p,2n*p,-2n*p],[p,3n*p,0n,4n*p],
  [p,3n*p,0n,4n*p+p**3n],[p,3n*p,p+p**2n,3n*p-p**2n],
  [p,3n*p,p,3n*p+p**4n],[p,3n*p,3n*p,p],
  [p,2n*p,3n*p,5n*p],[p,3n*p,2n*p,6n*p]
 ]){
 const t=Math.min(val(d+e-u-v,p),val(d*e-u*v,p));
 const A=raw(p,d,e,N,M),B=raw(p,u,v,N,M);
 const W=A.map((r,i)=>[...r.map((z,j)=>z*BigInt(j+1)%M),...B[i].map((z,j)=>z*BigInt(j+1)%M)]);
 const target=Array.from({length:N-1},(_,j)=>Math.min(t,val(BigInt(j+1),p))).sort((a,b)=>a-b).join(',');
 if(smith(W,p,M)!==target)throw Error([p,N,d,e,u,v,t,target]);
 tests++;
 }}
return tests;
})())
```
