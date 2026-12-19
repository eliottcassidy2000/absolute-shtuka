# Exact number of marked entries needed to change a Frobenius stopping time

In the unramified local model, let the common orbit hull have rank \(r\), the residue-field extension degree be \(f\), and the starting images in the hull's residue space both have dimension \(d\). Fix **any** relative Smith list with exactly \(d\) zeros. For any two feasible horizons \(A\ge B\),
\[
  \lceil r/d\rceil\le B\le A\le\min(f,r-d+1),
\]
the minimum number of changed matrix entries *among pairs of representatives having these horizons and that same Smith list* is exactly \(A-B\). The changed entries can lie on distinct named base coordinate axes, with one edit per axis. This is an attainable minimum over choices of boards, not a claim that an arbitrary board can be optimally edited.

This joins the [marked-edit upper bound](https://github.com/eliottcassidy2000/math/blob/60845c99591f52c4276c68b34206c899701e9d1e/research/frobenius-hull-stopping-time-stability-under-marked-edits.md) to the [Frobenius profile realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a15de17301ed76772d884362aaa6fe0173d7c14/research/riemann-frobenius-orbit-window-sharp-profile-classification.md). Equivalently \(s\) entries can move the stop by at most
\[
 \min\{s,\ \min(f,r-d+1)-\lceil r/d\rceil\},
\]
and this bound is attained for each feasible \((r,d,f)\) and each prescribed list.

## Lower bound

Modulo the uniformizer in the common hull, all images of the differences on at most \(s\) changed base coordinate axes lie in a Frobenius-stable subspace of dimension at most \(s\): on each axis their integral span is cyclic and all its conjugates are the same module. At every time the two cumulative spans agree in the quotient by that subspace. When the earlier span reaches the whole hull, the other is at most \(s\) directions short. At every step before completion at least one direction is gained, since a stalled span is Frobenius-stable. Therefore \(A-B\le s\), which applies in particular with \(s\) replaced by the total number of edited entries.

## Sharp construction without moving the final Smith list

Use \(d\) disjoint coordinate blocks, one of length \(A\) and the other \(d-1\) of lengths \(\ell_i\) between 1 and \(B\). This is possible because \(d-1\le r-A\le(d-1)B\); the upper inequality follows from \(r\le dB\) and \(A\ge B\). If \(d=1\), the two feasible horizons are necessarily equal. In each block the marked primitive column has successive powers of one lifted residue element of degree \(f\). Its first \(j\) conjugates span dimension \(\min(j,\ell_i)\) by Vandermonde, so the original horizon is \(A\).

Choose the final \(A-B\) axes of the big block. Assign these axes among the smaller columns so each augmented block has size at most \(B\); their total capacity is \((d-1)B-(r-A)\), at least \(A-B\). For each assigned axis, **leave the big column unchanged** and set a single zero entry of its receiving column to the next power of the same element. The receiving supports are pairwise disjoint, and \(B\) conjugates span each. After quotienting out these supports, the big column is a Vandermonde column on its first \(B\) axes. Thus the edited hull is the same and is reached in at most \(B\) steps. The lower bound forces exactly \(B\).

The first axis of each original block is a named pivot, and the primitive columns restrict to the identity on these \(d\) pivots both before and after editing. Assign each prescribed positive exponent \(h_j\) to one nonpivot axis and add \(\pi^{h_j} e_j\) as a fixed column in both lattices. Integral row shears subtract the primitive columns' nonpivot entries, fixing every \(e_j\) at a nonpivot. This diagonalizes each lattice in the common hull and proves that the arbitrary prescribed Smith list stays fixed. It does not assume all positive depths equal.

The finite replay checks the same construction literally by Frobenius and elimination in 2,521 cases, across small binary residue extensions, for ranks through 18. This only treats a fixed unramified local action. It provides no compatibility between primes and no characterization of edit cost between two prescribed marked boards.

```js
function fixture(f,r,d,A,B){
 const ell=[A,...Array(d-1).fill(1)];
 let rem=r-A-d+1;
 for(let i=1;i<d;i++){const z=Math.min(rem,B-1);ell[i]+=z;rem-=z;}
 if(rem)throw Error("initial capacity");
 const old=Array.from({length:d},()=>Array(r).fill(-1));
 for(let i=0,j=0;i<d;i++)for(let e=0;e<ell[i];e++)old[i][j++]=e;
 const nov=old.map(x=>x.slice());
 for(let i=1,j=B;i<d;i++)for(let e=ell[i];e<B&&j<A;e++,j++){
  nov[i][j]=e;rem++;
 }
 if(rem!==A-B)throw Error("edited capacity");
 return [old,nov];
}
function field(f,poly){
 const q=2**f;
 function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return c;}
 for(let a=1;a<q;a++)if(!Array.from({length:q-1},(_,j)=>j+1).some(b=>mul(a,b)===1))throw Error("not field");
 let x=2;
 for(let j=1;j<=f;j++){x=mul(x,x);if((x===2)!==(j===f))throw Error("degree");}
 const powers=[1];for(let j=1;j<f;j++)powers.push(mul(powers.at(-1),2));
 const inv=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>b).find(b=>mul(a,b)===1)||0);
 function rank0(B,r){
  const a=B.map(x=>x.slice());let h=0;
  for(let j=0;j<r;j++){
   const i=a.findIndex((x,i)=>i>=h&&x[j]);if(i<0)continue;
   [a[i],a[h]]=[a[h],a[i]];
   for(let i=h+1;i<a.length;i++)if(a[i][j]){
    const m=mul(a[i][j],inv[a[h][j]]);
    for(let k=j;k<r;k++)a[i][k]^=mul(m,a[h][k]);
   }h++;
  }return h;
 }
 function stop(G,r){
  let a=G.map(row=>row.map(e=>e<0?0:powers[e])),seen=[],d=rank0(a,r);
  for(let j=1;j<=f;j++){seen.push(...a);if(rank0(seen,r)===r)return [j,d];a=a.map(v=>v.map(x=>mul(x,x)));}
  throw Error("hull");
 }
 return stop;
}
let n=0;
for(const [f,p] of [[2,7],[3,11],[4,19],[5,37],[6,67]]){
 const stop=field(f,p);
 for(let r=2;r<=18;r++)for(let d=Math.ceil(r/f);d<=r;d++){
  const L=Math.ceil(r/d),U=Math.min(f,r-d+1);
  for(let A=L;A<=U;A++)for(let B=L;B<=A;B++){
   let [x,y]=fixture(f,r,d,A,B);
   const edits=x.flatMap((row,i)=>row.flatMap((a,j)=>a===y[i][j]?[]:[j]));
   if(edits.length!==A-B||new Set(edits).size!==A-B||String(stop(x,r))!==String([A,d])||String(stop(y,r))!==String([B,d]))throw Error([f,r,d,A,B]);
   n++;
  }
 }
}
console.log(n);
```
