# Quadratic first-wild splitting needs exactly 17 roots at 11

Continue the [quadratic cases at 5 and 7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f57da975abd29f9cc1ea8439ceb235539ed7182/sources/project11-quadratic-unramified-sharp-five-and-seven.md). For p=11, the exact minimum nonzero roots, counted with multiplicity, is **17** for every cluster depth e≥1. In the same model at 13 the census excludes 17 through 19; this only gives a lower bound of 20 there.

## Finite exclusion and residue witness

Use the [rational-return bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4cf57807e9d6250f6f6a2caf953606997965dfa4/sources/project11-wild-quadratic-splitting-root-lower-bound.md). After dilation and removal of any zero residue factor, the residue polynomial is X^(p+d)−P(X) for monic P of degree d, with P(0)≠0 and d≥ceil(sqrt(p)). It must have at least p+1 distinct nonzero roots, so at most d+1 of them are rational and at least ceil((p−d)/2) irreducible quadratic factors occur. For each irreducible quadratic Q, factor incidence is a two-equation coefficient test: P is exactly X^(p+d) mod Q plus Q times a monic polynomial of degree d−2. The resulting census needs neither field isomorphism choices nor factoring arbitrary candidates of small quadratic support. For the survivors divide out all degree-one and degree-two factors, keeping multiplicity. No candidate splits at d=4,5 for p=11 or d=4,5,6 for p=13.

At 11, d=6 admits P with low-to-high coefficients **(8,4,3,8,7,3,1)**. The residue factorization has (X−1)^5, (X−6)^2, and the five irreducible quadratics with low-to-high coefficient pairs (4,0),(10,2),(2,7),(5,9),(8,10), all monic. There are twelve distinct roots, including two rational ones.

## Lifting the repeated residues

Preserve the original first digits of all 17 slots, including repetitions. The power-sum map for the first p−1 moments has Jacobian j u_i^(j−1) on the slots. With at least p−1 distinct residue positions it is surjective by Vandermonde; retaining repetitions cannot reduce this rank. Its restriction to Frobenius-equivariant displacements is surjective onto base-field moment targets: average a preimage with its Frobenius conjugate (2 is a unit). Fix the first p−1 normalized coefficient targets by Newton, with c_1 chosen to cancel the residue of c_p in the first-wild determinant and all other low coefficients vanishing at the demanded depths. These targets agree with the residue data. Lift the requisite digits of the moment targets one at a time using this Jacobian. Each Frobenius-equivariant displacement can be represented by actual conjugate integer coordinates in Z[√d_0], where d_0 is any nonsquare mod p. Thus the final monic polynomial is integral over Z and has its slots in the unramified quadratic. A polynomial-level simple-root test would unnecessarily reject the witness.

```js
function scan(p,d,stop){
 const M=x=>(x%p+p)%p,Q=[],sq=new Set(Array.from({length:p},(_,i)=>i*i%p));
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(!sq.has(M(a*a-4*b)))Q.push([b,a,1]);
 const R=new Uint8Array(p**d);
 for(const [b,a] of Q){
  let l=1,h=0;
  for(let k=0;k<p+d;k++) [l,h]=[M(-b*h),M(l-a*h)];
  for(let i=0;i<p**(d-2);i++){
   let t=i,prev=0,prev2=0,code=0,m=1;
   for(let j=0;j<d;j++){
    const x=j===d-2?1:j>d-2?0:t%p;t=Math.floor(t/p);
    code+=M(b*x+a*prev+prev2+(j===0?l:j===1?h:0))*m;
    m*=p;prev2=prev;prev=x;
   }
   R[code]++;
  }
 }
 for(let i=0;i<R.length;i++)if(i%p&&R[i]>=Math.ceil((p-d)/2)){
  let m=i,P=[];
  for(let j=0;j<d;j++){P.push(m%p);m=Math.floor(m/p);}P.push(1);
  let roots=0;
  for(let x=1;x<p;x++){
   let u=0;for(let j=d;j>=0;j--)u=M(u*x+P[j]);
   let y=x;for(let j=0;j<d;j++)y=y*x%p;
   if(y===u)roots++;
  }
  if(roots+2*R[i]<p+1)continue;
  let f=P.map(x=>M(-x));while(f.length<p+d)f.push(0);f.push(1);
  function div(G){
   let r=f.slice(),s=Array(f.length-G.length+1);
   for(let j=f.length-1;j>=G.length-1;j--){
    const t=r[j],z=j-G.length+1;s[z]=t;
    for(let k=0;k<G.length;k++)r[z+k]=M(r[z+k]-t*G[k]);
   }
   if(r.slice(0,G.length-1).some(Boolean))return false;
   f=s;return true;
  }
  for(let x=1;x<p;x++)while(f.length>=2&&div([M(-x),1])){}
  for(const q of Q)while(f.length>=3&&div(q)){}
  if(f.length===1)return P;
 }
 return null;
}
for(const [p,d] of [[11,4],[11,5],[13,4],[13,5],[13,6]])
 if(scan(p,d))throw Error([p,d]);
if(scan(11,6).join()!=="8,4,3,8,7,3,1")throw Error("witness");
```

The lifting comparison retains the named residue slots as in the [fixed-product cluster card](https://github.com/eliottcassidy2000/abstract-structures/blob/6c79873be9cba4f8f0e510eb8cb4150ceb777075/abstract-concepts/monic-residue-cluster-derivative-padding.md). It is a fixed-product first-wild collision, not a full weighted null-space witness.
