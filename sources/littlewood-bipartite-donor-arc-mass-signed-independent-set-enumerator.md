# Arc-mass counting reads a signed independent-set polynomial

The [first carry threshold L=B](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a02103ba2087841e6c9d09fa5f2e1e393a53023a/sources/bombieri-lang-donor-all-span-carry-lattice-and-bipartite-count.md) of a connected bidirected bipartite donor chart counts independent sets after forgetting the labels. Retaining their *total arc mass* gives a finer invariant already at that threshold. This is the actual affine label cap, not the original Lean coefficient mass. On a bidirected graph all carry weights are nonnegative, so this does not require [failure of meet closure on a directed chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ffaef4512eaa032a75b203ea1522c66f79b7a22/sources/bombieri-lang-donor-arc-mass-first-meet-failure-period-two.md).

For shores U,V and m undirected edges, define the Laurent polynomial
```
I_G(y) = Σ over independent sets S of y^(deg(S∩V)−deg(S∩U)),
```
where deg sums ordinary undirected degrees. Let z mark the sum of labels on both oriented arcs of each edge, and w=z^(B−1). The full mass enumerator is:
```
Σ_(d,e≠(B−1,B−1)) z^(m(d+e))
+ (1+z^(2m)) w^(2m)
+ z^(Bm)(I_G(w)+I_G(1/w)) − 2z^m
+ Σ_(j=2)^(B−1) z^(jm)
    [∏_(u∈U)(1+w^deg u) + ∏_(v∈V)(1+w^deg v) − 2].
```
The first sum runs over all base-B digit pairs except the all-(B−1) alias. If the shore degrees are known, the unmarked mass enumerator gives the symmetrized signed independence polynomial. Keeping the named phase (0,1) alone gives the unsymmetrized polynomial after a monomial shift.

## Proof

The zero-carry mass at phase (d,e) is m(d+e). A vertex carry adds B per outgoing arc and subtracts 1 per incoming arc, so its increment on a bidirected graph is (B−1)deg(u). The two extra uniform lifts in phases 00 and 11 give the second term. A (0,j) phase with j≥2 permits arbitrary carries only on the zero-digit shore, giving the last sum, with the empty lifts already counted in the first sum.

At phase (0,1), the allowed carry pairs across an edge are 00, 10 and 11 in (U,V) order. Thus an independent set is exactly the zero-carry vertices in U together with the one-carry vertices in V. The degree sum of the carried set is m+deg(S∩V)−deg(S∩U). Including the baseline m gives mass Bm+(B−1)(deg(S∩V)−deg(S∩U)). The other mixed phase reverses the sign. Remove the two baselines already counted in the first sum to get the displayed third term.

## Same unweighted count, different cap

The [seven-vertex pair from the second carry threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b64f216a8823bdcb79dbc8059079bfcf1c442398/sources/littlewood-bipartite-donor-second-carry-path-counts.md) has identical shore degree multisets and 31 independent sets. Both boards have 92 lifts at numerical base 3 and span 3. Yet **exact mass 21 occurs 8 versus 10 times**, and **mass at most 21 occurs 50 versus 51 times**. The edge-label cap detects a difference at the first carry threshold, two span units before the unweighted counts separate.

## Exact replay

```js
function brute(B,a,b,E){
 const n=a+b,D=B*B-1,z=Array(n).fill(0), H={};
 for(let p=0;p<D;p++){
  const F=[p,B*p%D],dig=F.map(j=>Math.floor(B*j/D));
  function go(i){
   if(i===n){let s=0;for(const [u,v] of E){const x=dig[0]+B*z[u]-z[a+v],y=dig[1]+B*z[a+v]-z[u];if(x<0||y<0||x>B||y>B)return; s+=x+y;}H[s]=(H[s]??0)+1;return;}
   const cap=Math.floor((B*D-(B-1)*F[+(i>=a)])/((B-1)*D));for(let j=0;j<=cap;j++){z[i]=j;go(i+1);}
  }go(0);
 }return H;
}function signed(a,b,E){
 const W=Array(a+b).fill(0);for(const [i,j] of E){W[i]--;W[a+j]++;}
 const Z=Array(2*E.length+1).fill(0);
 for(let s=0;s<1<<(a+b);s++)if(E.every(([i,j])=>!(s>>i&1)||!(s>>(a+j)&1))){
   const d=W.reduce((t,x,i)=>t+(s>>i&1?x:0),0);Z[d+E.length]++;
 }
 return Z;
}
function formula(B,a,b,E){
 const m=E.length,q=B-1,H={};const add=(x,v=1)=>{H[x]=(H[x]??0)+v;};
 for(let i=0;i<B;i++)for(let j=0;j<B;j++)if(i!==B-1||j!==B-1)add((i+j)*m);
 add(2*q*m);add(2*m+2*q*m);
 const S=signed(a,b,E);add(m,-2);
 for(let i=0;i<S.length;i++)if(S[i]){add(B*m+q*(i-m),S[i]);add(B*m-q*(i-m),S[i]);}
 for(let j=2;j<B;j++)for(const [n,d] of [[a,Array.from({length:a},(_,i)=>E.filter(z=>z[0]===i).length)],[b,Array.from({length:b},(_,i)=>E.filter(z=>z[1]===i).length)]]){
  for(let s=1;s<1<<n;s++)add(j*m+q*d.reduce((z,v,i)=>z+(s>>i&1?v:0),0));
 }
 return H;
}
function check(a,b,E,B){
 const R=brute(B,a,b,E),F=formula(B,a,b,E);
 for(const k of new Set([...Object.keys(R),...Object.keys(F)]))if((R[k]??0)!==(F[k]??0))throw Error([a,b,E,B,k,R[k],F[k]]);
 return R;
}
const E0=[[0,0],[0,2],[0,3],[1,1],[1,2],[2,0],[2,1]],E1=[[0,2],[0,3],[1,0],[1,1],[1,2],[2,0],[2,1]];
for(const [E,x,y] of [[E0,8,50],[E1,10,51]]){
 const R=check(3,4,E,3);if(R[21]!==x||Object.entries(R).reduce((s,[k,v])=>s+(Number(k)<=21?v:0),0)!==y)throw Error("cap");
}
let c=0;
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let mask=1;mask<1<<(a*b);mask++){
 const E=Array.from({length:a*b},(_,i)=>[Math.floor(i/b),i%b]).filter((_,i)=>mask>>i&1);
 let reach=1;for(let j=0;j<a+b;j++)for(const [u,v] of E){const xy=1<<u|1<<(a+v);if(reach&xy)reach|=xy;}
 if(reach!==(1<<(a+b))-1)continue;
 for(const B of [3,4,5]){check(a,b,E,B);c++;}
}
if(c!==759)throw Error(c);
```
