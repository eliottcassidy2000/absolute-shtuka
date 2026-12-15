# The exact obstruction to projecting before Frobenius descent

[Weil's stable-core test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e8ad58475694925590651474289656eb2/notes/project11-frobenius-partial-core-and-rank-three-two-erasures-20261215.md) computes what descends from a supplied row span. [Hadamard's named-read count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb1f8bcd43f2b8338f2e7e93db3df9ecc42ca9/notes/project11-consecutive-frobenius-descent-threshold-20261215.md) concerns a completed coefficient packet. For an arbitrary partial bank, forgetting coordinates before testing descent can instead report extra prime-field directions that have **no** compatible prime-field lift. Here is the exact obstruction and a sharp bound.

## Lift differences, not just projected ranks

Let L=F_(p^e), σ be coefficientwise Frobenius, W a supplied L-row space, and T a linear read defined over F_p. Put W_i=σ^i W, K=ker T, k=dim K, and K_i=K∩W_i. Write k₀=dim K_i (independent of i), k_*=dim of their intersection, and C(W)=⋂ W_i. Set Y=C(TW). Always T C(W)⊂Y, but equality need not hold.

For each i, choose any L-linear lift l_i:Y→W_i of the visible vector. The difference tuple
```
δ(y) = (l_i(y)−l_0(y))_(i=1..e−1)
       in K^(e−1) / { (u_0−u_i)_(i=1..e−1) : u_i∈K_i }
```
is well defined regardless of sections: changing lifts adds a tuple in the displayed denominator. It is zero exactly when one can correct the lifts to one and the same full vector. Therefore ker δ=T C(W), with no averaging or division by e. Both Y and T C(W) are stable under Frobenius and are defined over F_p. A prime-field vector in the image has a prime-field lift in C(W), by solving in an F_p row-echelon basis. Thus the same dimension difference really counts the excess prime-field directions.

The denominator has dimension Σ_i dim K_i−k_*: the kernel of its map is precisely the diagonal intersection. Consequently
```
dim Y − dim T C(W) ≤ (e−1)k − e k₀ + k_* ≤ (e−1)(k−k₀).
```
If only q conjugates are compared, the identical compatibility formula applies with q in place of e and the corresponding intersection, though that partial image need not be defined over F_p. The penalty is a space of incompatible lifts, not the simple number of missing coordinates.

## Sharpness, even one unseen slot

Let K have dimension one and let 1,b₁,…,b_(e−1) be an F_p-basis of L. Take W to be the graph of y↦Σ b_j y_j on L^(e−1), and T the projection to y. Then each projected conjugate is the whole visible space. A common lift requires Σ(σ^i b_j−b_j)y_j=0 for i=1,…,e−1. The difference matrix is invertible: start from the full Moore matrix for 1,b₁,…,b_(e−1), subtract its first row from every other row, and remove the first column and row. Thus zero directions lift, and one lost slot creates e−1 false directions. The displayed graph construction is a row-space example, not a claim that the actual source supplies that packet.

Use independent graph blocks for each genuinely lost slot, and add a stable k₀-dimensional subspace inside K if desired. Deleting any number of visible columns in the blocks preserves independence of the remaining columns, so every gap up to the bound with k_*=k₀ is attained (and adding free visible directions does not change the gap).

## The sequence of shrinking ranks

There is also a refinement of the no-shrink clock. For I_j=W∩σW∩⋯∩σ^(j−1)W, let d_j=dim I_j−dim I_(j+1). Then d_(j+1)≤d_j. Indeed I_(j+1)⊂σ I_j, and its image in σ I_j/σ I_(j+1) has dimension exactly d_(j+1), by the two-way intersection recurrence. Thus the next drop never exceeds the previous one; after the first drop d₁, at most dim W−dim C(W)−d₁ further nontrivial steps remain. This uses only the known row space, not new copies from the source.

The replay checks the bound and shrinking profile on 1,800 finite-field banks and checks 100 sharp graph examples over degrees 2 through 5. These are exact observation results, not a claim that projection followed by descent suffices for the actual released Project 11 pivot or its cross-prime height.
```js
let state=1723885;const rand=()=>state=(Math.imul(state,1664525)+1013904223)>>>0;
let random=0,sharp=0;
for(const [e,poly] of [[2,7],[3,11],[4,19],[5,37]]){
 const Q=1<<e;
 function mul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&Q)a^=poly;}return r;}
 function pow(a,n){let b=1;while(n){if(n&1)b=mul(b,a);a=mul(a,a);n>>=1;}return b;}
 function basis(rows,n){
  const a=rows.map(r=>r.slice()),p=[];let t=0;
  for(let j=0;j<n;j++){
   let i=t;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
   [a[t],a[i]]=[a[i],a[t]];const iv=pow(a[t][j],Q-2);a[t]=a[t].map(x=>mul(x,iv));
   for(let k=0;k<a.length;k++)if(k!==t&&a[k][j]){let c=a[k][j];a[k]=a[k].map((x,r)=>x^mul(c,a[t][r]));}
   p.push(j);t++;
  }
  return [a.slice(0,t),p];
 }
 function ann(A,n){
  const [B,p]=basis(A,n),out=[];
  for(let i=0;i<n;i++)if(!p.includes(i)){
    const v=Array(n).fill(0);v[i]=1;
    for(let j=0;j<p.length;j++)v[p[j]]=B[j][i];
    out.push(v);
  }
  return out;
 }
 function core(U,n){
  let a=ann(U,n),B=[],pr=[];
  for(let i=0;i<e;i++){
   B=basis([...B,...a],n)[0];pr.push(n-B.length);
   a=a.map(r=>r.map(x=>mul(x,x)));
  }
  const drops=pr.slice(1).map((v,i)=>pr[i]-v);
  if(drops.some((x,i)=>i>0&&x>drops[i-1]))throw Error("profile");
  return ann(B,n);
 }
 function gap(U,m,k){
  const n=m+k,im=a=>a.map(r=>r.slice(0,m)),dim=(a,l)=>basis(a,l)[0].length;
  const C=core(U,n),Y=core(im(U),m),z=dim(im(C),m);
  const k0=dim(U,n)-dim(im(U),m),kk=C.length-z;
  const d=Y.length-z, bound=(e-1)*k-e*k0+kk;
  if(d<0||d>bound||bound>(e-1)*(k-k0))throw Error("bound");
  return d;
 }
 for(let j=0;j<450;j++){
  const m=1+(rand()>>>12)%6,k=1+(rand()>>>12)%4,c=(rand()>>>12)%(m+k+1);
  const A=Array.from({length:c},()=>Array.from({length:m+k},()=>rand()%Q));
  gap(A,m,k);random++;
 }
 for(let k=1;k<=3;k++)for(let k0=0;k0<k;k0++)for(let h=1;h<=(e-1)*(k-k0);h++){
  const x=Array.from({length:h},(_,i)=>Array.from({length:h+k},(_,j)=>j===i?1:(j===h+k0+Math.floor(i/(e-1))?1<<(1+i%(e-1)):0)));
  for(let j=0;j<k0;j++)x.push(Array.from({length:h+k},(_,i)=>Number(i===h+j)));
  if(gap(x,h,k)!==h)throw Error("not sharp");sharp++;
 }
}
console.log({random,sharp});
```

### Every decreasing-drop profile is realized

Apart from nonnegativity, monotonicity, and zero by step e (there are at most e−1 strict drops), there is no further numerical restriction on the sequence of drops when the ambient slot budget is unrestricted. Given such a sequence, choose run lengths ℓ≤e−1 whose numbers at least j are the required d_j. This is the usual conjugate partition. For each run, use its own coordinate block of dimension e. A full-rank witness with an F_p-basis of L as its coefficient list has e independent consecutive Moore rows and Frobenius permutes them as an e-cycle. Take W to contain the span of a contiguous run of ℓ rows in that block. The jth intersection in the block has dimension max(0,ℓ−j+1): a coordinate survives exactly when its j consecutive cyclic positions all belong to that run. Sum the independent blocks and add any number of stable coordinate rows to realize the desired final dimension. Also, whenever a supplied bank from **a single** full-rank witness is a proper subset of its e cyclic coordinates, the same formula sums over the marked runs in that one mask. This gives an exact stopping rule there, not merely a worst-case dimension bound. It is a construction for possible row spaces and full-rank model masks, not a model of the released selection.
