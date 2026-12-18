# Forgetting all labels, but retaining the marked configuration up to permutation

The [fourteen-dimensional all-triples classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c8514fffeeef514494953889812893fb5ca5be89/sources/riemann-witt-fourteen-room-unique-cubic-profile.md) gives a single unmarked algebra. [Littlewood's count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243d1a19faabc17f19eaf9c970aeba9ddf8525af/sources/witt-all-triples-fourteen-filtered-paley-orbit-count.md) retains seven marks up to Paley automorphisms. Here we forget labels by **all** permutations, keeping the configuration itself: the orbit counts are **803,328** for seven marks and **51,249,792** for eight marks.

Fix the standard affine coset Q in V=F2^4. All chosen sets of seven points are equivalent; for seven points put the missing point at the affine zero. At eight points use Q itself. Write L:F2^n→V for the linear map whose columns are these points. A higher correction is a linear map F2^n→J², modulo the maps factoring through L, because the higher automorphisms can arbitrarily change four linear basis lifts. Thus the remaining correction space is exactly Hom(ker L,J²). The remaining group is GL(3,2) at seven points (the affine stabilizer of the missing point), and AGL(3,2) at eight points. Its action on this Hom space is linear, and a correction is fixed exactly when it intertwines the action on ker L and J².

For seven points, the multiplicities of intertwiner dimensions 6,9,15,27 are 48,98,21,1. At eight points the dimensions 6,7,9,12,13,18,21,23,36 have multiplicities 384,224,168,392,84,42,42,7,1. Average 2^dimension by Burnside. This computation needs at most a 36-column binary matrix and never enumerates named ideals.

## Exact replay
```js
const masks=[3,5,9,6,10,12,11,13,14];
function ext(a,g){
 let z=1;
 for(let i=0;i<4;i++)if(a>>i&1){
  let w=0;
  for(let m=0;m<16;m++)if(z>>m&1)for(let j=0;j<4;j++)
   if((g[i]>>j&1)&&!(m>>j&1))w^=1<<(m|1<<j);
  z=w;
 }
 return masks.reduce((a,m,j)=>a|((z>>m&1)<<j),0);
}
function basis(A){
 const B=[];
 for(let x of A){for(const r of B)x=Math.min(x,x^r);
  if(x){B.push(x);B.sort((a,b)=>b-a);}}
 return B;
}
function rank(A){
 const B=[];let r=0;
 for(let x of A)while(x){const j=x.toString(2).length-1;
  if(B[j])x^=B[j];else{B[j]=x;r++;break;}}
 return r;
}
for(const n of [7,8]){
 const Q=Array.from({length:n},(_,i)=>16-n+i);
 const K=basis(Array.from({length:1<<n},(_,i)=>i).filter(x=>
  Q.reduce((s,v,i)=>s^((x>>i&1)?v:0),0)===0));
 const coord={};
 for(let x=0;x<1<<K.length;x++)coord[K.reduce((s,k,i)=>s^((x>>i&1)?k:0),0)]=x;
 let sum=0n,N=0;const hist={};
 for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)
 if(basis([a,b,c]).length===3)for(let sh=0;sh<(n===8?8:1);sh++){
  const g=[a,b,c,8|sh], act=x=>g.reduce((s,y,i)=>s^((x>>i&1)?y:0),0);
  const perm=Q.map(x=>Q.indexOf(act(x)));
  const kact=K.map(k=>coord[perm.reduce((s,j,i)=>s|((k>>i&1)<<j),0)]);
  const wact=masks.map(a=>ext(a,g)), rows=[];
  for(let i=0;i<K.length;i++)for(let b=0;b<9;b++){
   let r=0n;
   for(let j=0;j<K.length;j++)if(kact[i]>>j&1)r^=1n<<BigInt(j*9+b);
   for(let j=0;j<9;j++)if(wact[j]>>b&1)r^=1n<<BigInt(i*9+j);
   rows.push(r);
  }
  const d=9*K.length-rank(rows);hist[d]=(hist[d]||0)+1;
  sum+=1n<<BigInt(d);N++;
 }
 const ans=sum/BigInt(N);
 if(sum%BigInt(N)||ans!==(n===7?803328n:51249792n))throw Error('census');
 console.log(n,hist,String(ans));
}
```

In the exterior calculation the missing cubic mask 7 is the defining zero relation. This orbit count retains the actual unordered generating configuration and is not a count of algebra forms over another field.
