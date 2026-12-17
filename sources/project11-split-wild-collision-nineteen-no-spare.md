# At nineteen, the split wild collision pays for its own linear moment

The [prime-17 minimum](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c6f3fc8d6a801d163d2fb8dd92c9567bb47a2796) and the other tested primes 5 through 17 all need one extra normalized-zero residue root. At 19, the sharp minimum is **304=19·16**, without any such root. This holds for the first wild cutoff a=19e+1 at every cluster depth e≥1 with all powered base residues available. As usual the comparison is against the all-zero transcript, at nominal degree divisible by 19^a, counting nonzero roots with multiplicity. Use the [two-digit criterion and lifting theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md).

**Exact census.** Write the occupancy of each nonzero normalized residue u as 19m_u and B=Σm_u. There are no passing inventories for B≤15. At B=16, 126 labeled inventories pass when allowed one extra root, and 18 pass without it. By occupied nonzero support size s, the counts (extra allowed, no extra) are s=13: (36,0); 14: (18,0); 15: (54,18); 16: (18,0). The 18 cost-minimizing inventories form one unit-dilation orbit, since the explicit inventory below has one doubled residue, so its stabilizer is trivial.

**Witness.** Take U=(1,2,3,4,5,6,7,8,9,10,11,12,13,15,16). All m_u=1 except m_8=2. The first-displacement sums in the same order are S=(7,14,11,10,16,16,10,16,18,3,14,10,1,1,8). Substitution gives g=Σm_u u=16 mod 19, and Σ(m_u u^j+j S_u u^(j−1))=0 mod 19 for every j=1,…,18, so the first moment needs no residue-zero root. The archived named-pair lifting theorem therefore produces D(z)≡1−16·19^(19e)(z^19−z) mod 19^(19e+1). I also generated actual split normalized roots at e=1,2,3 by that lift and verified exact products using modular BigInt coefficients. D evaluates to 1 at every base probe, but the needed scalar changes from 1 to 19.

**Why the search is exhaustive.** Let A=∏(x−u) over U and d=p−2−s. For h=0,…,d, define F_h as the antiderivative of x^h A with constant term zero. The orthogonality tests eliminating all S are Σm_u F_h(u)=0 for h≥1; add h=0 precisely when no spare root is permitted. This follows because a left relation among the moment rows corresponds to a zero-constant polynomial whose derivative vanishes at all u; using only j≥2 means the derivative is also divisible by x. A short preliminary support bound comes from L(P)=Σ(m_uP(u)+S_uP′(u)). For the allowed-spare case on degree ≤p−1, L(P)=B·P(0)+L(x)P′(0). If s<(p−1)/2 then L(xA²)=0 forces L(x)=0 and L(A²)=0 forces B=0 mod p, impossible here. Without a spare, L(x)=0 already, so s=(p−1)/2 is excluded too.

The replay takes one representative of each support under unit dilation. It weights each passing inventory by the orbit size of its **support**, because all multiplicity assignments on the representative are tested. The remaining search splits the excess multiplicities m_u−1 into two halves and matches the h≥1 residue sums, retaining h=0 and g as separate checks. All integers in the packed keys are exact for p=19.

```js
function tally19(){
const p=19,max=16;
const n=p-1,M=x=>((x%p)+p)%p,I=[0];
for(let j=1;j<p;j++){let z=1;while(j*z%p!==1)z++;I[j]=z;}
let T=Array.from({length:max+1},()=>[0,0]);
const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>1<<((i+1)*(j+1)%p-1)));
const P=Array.from({length:p},(_,u)=>{let a=[1];for(let j=1;j<p;j++)a[j]=a[j-1]*u%p;return a;});
for(let mask=1;mask<2**n;mask+=2){
 const B=[];for(let t=mask;t;t&=t-1)B.push(31-Math.clz32(t&-t));
 const s=B.length;if(s<n/2||s>max)continue;
 let stabilizer=0,early=false;
 for(const k of B){let image=0;for(const j of B)image|=D[I[k+1]-1][j];if(image<mask){early=true;break;}if(image===mask)stabilizer++;}
 if(early)continue;
 const U=B.map(j=>j+1),R=max-s;
 let A=[1];for(const u of U){A.push(0);for(let j=A.length-1;j>=0;j--)A[j]=M((A[j-1]??0)-u*A[j]);}
 const d=p-2-s;
 const X=U.map(u=>Array.from({length:d+1},(_,h)=>M(A.reduce((v,a,j)=>v+a*I[j+h+1]*P[u][j+h+1],0))));
 const target=Array(d+1).fill(0);
 for(let j=1;j<=d;j++)target[j]=M(-X.reduce((a,z)=>a+z[j],0));
 const g0=M(U.reduce((a,b)=>a+b,0)), k0=M(X.reduce((a,b)=>a+b[0],0));
 // Left and right process all allowable extras. Key only on the d needed moments.
 const Z=new Map(),V=Array(d+1).fill(0), left=Math.floor(s/2);
 function walk(i,end,sum,g,cb){
  if(i===end){cb(sum,g);return;}
  const x=X[i],u=U[i];for(let k=0;k<=R-sum;k++){
   walk(i+1,end,sum+k,g+k*u,cb);
   for(let j=0;j<=d;j++)V[j]+=x[j];
  }
  for(let j=0;j<=d;j++)V[j]-=(R-sum+1)*x[j];
 }
 walk(0,left,0,0,(r,g)=>{let key=0;for(let j=1;j<=d;j++)key=key*p+M(V[j]); if(!Z.has(key))Z.set(key,[]);Z.get(key).push([r,g,V[0]]);});
 walk(left,s,0,0,(r,g)=>{let key=0;for(let j=1;j<=d;j++)key=key*p+M(target[j]-V[j]);for(const [q,h,k] of Z.get(key)??[]){
   if(q+r>R||!M(g0+g+h))continue;
   const t=T[s+q+r];t[0]+=n/stabilizer;
   if(!M(k0+k+V[0]))t[1]+=n/stabilizer;
 }});

}
return T;
}
const T=tally19();
if(T.slice(0,16).some(([a,b])=>a||b)||String(T[16])!=="126,18")throw Error(T);
```


The census and the explicit moment vector have been replayed independently. This does not supply the terminal weighted witness.
