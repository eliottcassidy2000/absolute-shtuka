# Angular moments recover projective vector fields

[Proof](https://github.com/eliottcassidy2000/math/blob/b87376275857887132e3ffbeeca82c73fe9b09de/research/scalar-angular-rank-three-projective-vector-fields-minimum.md). In rank three at reciprocal degree one, the first global denominator cancellation on depth-two ports is exactly the projective vector-field code A modulo scalars. The putative constant zeroth moment would give an incidence lift of the whole plane over Z/p², which the affine successor construction rules out. The minimum number of marked switches is 2(p²−1), with extremizing moment fields corresponding to a plane eigenspace and a complementary eigenline. This is a finite exact comparison on original marks, not a projective Lean lift.

The following independently checks the line matrix rank and the inconsistency of its augmented constant-moment system at four odd primes. The uniform proof does not depend on these samples.

```js
const checks=[];
for(const p of [3,5,7,11]){
 const P=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)P.push([1,x,y]);
 for(let y=0;y<p;y++)P.push([0,1,y]);P.push([0,0,1]);
 const n=2*P.length, mod=x=>(x%p+p)%p, pow=(x,k)=>{let v=1;while(k--)v=v*x%p;return v;}, dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const rows=[];
 for(const y of P){const L=P.map((a,i)=>[a,i]).filter(([a])=>dot(a,y)%p===0);
   // Use restrictions of all degree-(p-2) forms via a basis of the line.
   let idx;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(L.some(([a])=>L.some(([b])=>mod(a[i]*b[j]-a[j]*b[i]))))idx=[i,j];
   for(let t=0;t<=p-2;t++){const R=new Uint8Array(n+1);
    for(const [a,i] of L){const g=pow(a[idx[0]],t)*pow(a[idx[1]],p-2-t)%p;
     a.map((_,s)=>s).filter(s=>s!==a.findIndex(Boolean)).forEach((s,k)=>R[2*i+k]=g*y[s]%p);R[n]=mod(R[n]-g*dot(a,y)/p);}
    rows.push(R);
   }
 }
 let rank=0,plain=0;for(let c=0;c<=n;c++){const t=rows.findIndex((v,i)=>i>=rank&&v[c]);if(t<0)continue;
 [rows[t],rows[rank]]=[rows[rank],rows[t]];const a=rows[rank],inverse=pow(a[c],p-2);
 for(let i=rank+1;i<rows.length;i++){const x=rows[i],mul=x[c]*inverse%p;if(mul)for(let j=c;j<=n;j++)x[j]=mod(x[j]-mul*a[j]);}
 rank++;if(c<n)plain++;
 }
 if(plain!==n-8||rank!==n-7)throw Error([p,plain,rank]);checks.push([p,plain,rank]);
}
console.log(checks);
```
