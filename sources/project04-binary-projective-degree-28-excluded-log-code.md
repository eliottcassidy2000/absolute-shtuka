# Projective degree 28 is impossible for a binary four-trace obstruction

The binary projective direction-surjectivity bracket is now **29–36**. This strengthens the [degree-27 exclusion and degree-36 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2c1d8bc37cea2bfc9b38ef9cf72292614728169/sources/project04-binary-four-trace-projective-degree-at-least-28.md). Infinity is allowed as a preimage. The affine problem is separate.

The [single-Frobenius and logarithmic reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e9b955b6b1ee2a825f45c4504816eb5bd4e3f16/sources/project04-binary-first-rungs-projection-tangent-collapse.md) restricts any degree-28 candidate to total logarithmic pole degree \(E=50,52,54\). The support is a set of places carrying binary target directions. For a fixed support, rule it out *without assigning any directions*: its scalar logarithmic coefficient space never has dimension four under the necessary cancellation conditions.

## The actual support sets

Let \(z\) be the total degree of selected nonpole places. The three rational places and the unique quadratic place are forced into the selection by the [joint place ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b44eee994fd882d16266a1e600604a5b2b0c67d/sources/project04-binary-log-ledger-joint-selected-and-pole-budget.md). Exactly fifteen distinct places occur in the union of selected nonpoles and all poles, because the cheapest sixteen cost 59 whereas \(E+z\le55\) in the remaining branches. Thus each is assigned a distinct target and there are no unselected poles.

At \(E=50\), necessarily \(z=3\) with the cheapest place histogram of degree 53. At \(E=52\), the ledger allows \(z=1\) or \(2\). If \(z=2\), the cheapest support of degree 54 replaces one quintic by a sextic. Walsh inversion eliminates three patterns: an inactive cubic at \(E=50\), and an inactive quadratic or two inactive linears at \(E=52\). In these three cases subtract from \(e_b=(w_b-(E-28))/2\) the inactive-place charges on the seven orthogonal rows. The residual weights \(y_b\) sum to 14. For an active direction of degree \(m\), its residual projection sum is \(2m\); for an inactive direction of degree \(m\), it is \(4m\). The target histogram for the half-sums is thus the original degree histogram with inactive weights doubled. The second moment demands \(\sum y_b^2=\sum_x(\text{half-sum})^2-196\), namely 54, 50 and 44. Enumerate partitions of 14 with these square sums and assign positive parts to distinct binary rows. None fits the requested histogram.

Hence the cases are:
- \(E=50\): all three linears inactive, or one linear and the quadratic inactive. Move one inactive rational place to infinity. The two finite supports are the 14 finite irreducibles through degree five with both finite linears dropped, or with the quadratic dropped.
- \(E=52\): one inactive linear, which can be moved to infinity. All 14 finite irreducibles through degree five are active.
- \(E=54,z=0\): the complete ledger has degree 54, so replace one quintic in the cheapest ledger by one sextic. Infinity is active. This gives 54 finite support sets.
- \(E=54,z=1\): move the inactive linear to infinity. The complete ledger has degree 55. Replace a quartic by a sextic, a quintic by a septic, or two quintics by two sextics. This gives 675 finite support sets.

A parameter change in \({\rm PGL}_2(\mathbf F_2)\) preserves degrees, projective direction coverage, and active or inactive status. No assertion about preserving a finite-only chart is used here.

## The logarithmic code rank

Let \(F\) be the finite irreducible list, \(S_0=\prod_{f\in F}f\). Every coordinate of the raw vector is in the binary span of \(B_f=f'S_0/f\). Its finite common factor is a square \(G^2\) coprime to \(S_0\). If infinity is inactive, then \(\deg S_0=E\) and \(\deg G=k\) satisfies \(2k\le E-30\). The raw numerator coordinates must all have degree at most \(28+2k\), encoding the common infinity zeros. If infinity is active, \(\deg S_0=E-1\) and the same degree bound and \(k\le(E-30)/2\) are necessary; allowing all these \(k\)'s is harmless. For every coprime monic \(G\) in range use a binary syndrome column for each place \(f\), consisting of \(B_f\bmod G^2\) and the coefficients above degree \(28+2k\). A candidate needs four independent binary vectors in its kernel, since constant linear independence of the four coordinate polynomials implies coefficient-vector independence. This is a logarithmic syndrome on entire Frobenius orbits, with infinity included as a separate named condition. For squarefree \(G\), the doubling of zero orders is the classical binary Goppa phenomenon (compare [Patterson](https://doi.org/10.1109/TIT.1975.1055350)); the replay uses \(G^2\) directly, so repeated factors of \(G\) require no additional hypothesis.

Every matrix has kernel dimension at most three. There are 284 and 828 checks on the two \(E=50\) supports, 399 on \(E=52\), and 43,038 (active infinity) and 549,504 (inactive infinity) on \(E=54\). This closes projective degree 28.

## Replay


```js

function dg(x){return x===0n?-1:(x>>32n?63-Math.clz32(Number(x>>32n)):31-Math.clz32(Number(x)));}
function mul(a,b){let c=0n;for(let j=0;b;b>>=1n,j++)if(b&1n)c^=a<<BigInt(j);return c;}
function rem(a,b){const d=dg(b);for(let j;(j=dg(a)-d)>=0;)a^=b<<BigInt(j);return a;}
function div(a,b){const d=dg(b);let q=0n;for(let j;(j=dg(a)-d)>=0;){q|=1n<<BigInt(j);a^=b<<BigInt(j);}if(a)throw Error("division");return q;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
function derivative(a){let b=0n;for(let j=1;j<=dg(a);j+=2)if(a>>BigInt(j)&1n)b|=1n<<BigInt(j-1);return b;}
function sq(x){return mul(x,x);}
function hit(P){
 let k=0;const d=Math.max(...P.map(dg)),inf=P.reduce((s,z,i)=>s+((dg(z)===d?1:0)<<i),0);
 for(let x=1;x<=15;x++){if(x===inf){k++;continue;}let a=0;while(!(x>>a&1))a++;
 let g=0n;for(let j=0;j<4;j++)if(j!==a)g=gcd(g,P[j]^((x>>j&1)?P[a]:0n));if(dg(g)>0)k++;}
 return k;
}
function solve(F, maxD=28, infInactive=true){
 const S=F.reduce(mul,1n),E=dg(S),B=F.map(f=>mul(derivative(f),div(S,f))),D=E-(infInactive?2:1)-maxD;
 if(D<0||D%2)throw Error([E,D]);
 let stats=Array.from({length:D/2+1},()=>({mods:0,kernels:0,spaces:0,max:0})), states=[];
 for(let k=0;k<=D/2;k++){
   const D0=2*k, high=maxD+D0+1, hs=stats[k];
   for(let G=1<<k;G<2<<k;G++){
     if(gcd(BigInt(G),S)!==1n)continue;
     hs.mods++;const Q=sq(BigInt(G)),Bv=new Map(),Z=[];
     for(let i=0;i<F.length;i++){
       let x=rem(B[i],Q)^((B[i]>>BigInt(high))<<BigInt(D0)), y=1<<i;
       while(x){const j=dg(x), p=Bv.get(j);
        if(!p){Bv.set(j,[x,y]);break;}x^=p[0];y^=p[1];}
       if(!x)Z.push(y);
     }
     if(Z.length<4)continue;hs.kernels++;states.push([k,G,Z.length]);
     const A=[];
     for(let a=0;a<Z.length;a++)for(let b=a+1;b<Z.length;b++)for(let c=b+1;c<Z.length;c++)for(let d=c+1;d<Z.length;d++){
      const p=[a,b,c,d],fr=[];
      for(let j=0;j<4;j++){A[j]=1<<p[j];for(let z=p[j]+1;z<Z.length;z++)if(!p.includes(z))fr.push([j,1<<z]);}
      function go(j){
       if(j<fr.length){go(j+1);const [r,b]=fr[j];A[r]^=b;go(j+1);A[r]^=b;return;}
       hs.spaces++;
       let P=A.map(x=>{let y=0;for(let j=0;j<Z.length;j++)if(x>>j&1)y^=Z[j];let z=0n;for(let j=0;j<B.length;j++)if(y>>j&1)z^=B[j];return z;});
       let u=P.reduce(gcd);if(!u)return;P=P.map(x=>div(x,u));if(Math.max(...P.map(dg))>maxD)throw Error("height");
       const n=hit(P);hs.max=Math.max(hs.max,n);
       if(n===15)throw Error(JSON.stringify({P:P.map(String),G,F:F.map(String)}));
      }
      go(0);
     }
   }
 }
 return {E,stats,states};
}

function walsh(degrees,inactive){
 const pp=Array.from({length:15},(_,i)=>i+1),par=x=>x.toString(2).replaceAll("0","").length&1;
 const H=degrees.slice();for(const i of inactive){H[i]--;H[2*i]++;}
 const target=H.reduce((a,n,i)=>a+n*i*i,0)-196;
 let partitions=0,survivors=0;const A=[],B=[];
 function part(t,m,s){
  if(!t){if(s)return;partitions++;assign(0,1,0);return;}
  for(let j=1;j<=Math.min(m,t);j++)if(j*j<=s){A.push(j);part(t-j,j,s-j*j);A.pop();}
 }
 function assign(i,span,used){
  if(i===A.length){
   const C=H.map(()=>0);
   for(const x of pp){
    const m=B.reduce((s,y,j)=>s+(par(x&y)?A[j]:0),0)/2;
    if(!Number.isInteger(m)||m<1||m>=C.length)return;
    C[m]++;
   }
   if(String(C)===String(H))survivors++;return;
  }
  for(let z=1;z<=Math.min(15,span);z++)if(!(used>>z&1)){
   B.push(z);assign(i+1,z===span?2*span:span,used|1<<z);B.pop();
  }
 }
 part(14,14,target);return [target,partitions,survivors];
}
const w0=[0,3,1,2,3,6,0],w1=[0,3,1,2,3,5,1];
if(JSON.stringify([walsh(w0,[3]),walsh(w1,[2]),walsh(w1,[1,1])])!=="[[54,3,0],[50,5,0],[44,5,0]]")
 throw Error("Walsh subcases");
const irr=k=>Array.from({length:1<<k},(_,i)=>BigInt((1<<k)+i)).filter(f=>{
 for(let g=2n;2*dg(g)<=k;g++)if(rem(f,g)===0n)return false;return true;
});
const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61].map(BigInt),I4=F.filter(f=>dg(f)===4),I5=F.filter(f=>dg(f)===5),I6=irr(6),I7=irr(7);
const replace=(a,b)=>F.filter(f=>!a.includes(f)).concat(b);
const PA=[],PI=[];
for(const a of I5)for(const b of I6)PA.push(replace([a],[b]));
for(const a of I4)for(const b of I6)PI.push(replace([a],[b]));
for(const a of I5)for(const b of I7)PI.push(replace([a],[b]));
for(let p=0;p<I5.length;p++)for(let q=0;q<p;q++)for(let j=0;j<I6.length;j++)for(let k=0;k<j;k++)
 PI.push(replace([I5[p],I5[q]],[I6[j],I6[k]]));
const checks=[[[replace([7n],[])],true,284],[[replace([2n,3n],[])],true,828],[[F],true,399],[PA,false,43038],[PI,true,549504]];
for(const [A,inactive,want] of checks){
 let n=0;for(const F of A){
  const z=solve(F,28,inactive);
  if(z.states.length)throw Error("kernel dimension four");
  n+=z.stats.reduce((a,v)=>a+v.mods,0);
 }
 if(n!==want)throw Error(JSON.stringify([A.length,n,want]));
 console.log({supports:A.length,moduli:n,kernels:0});
}

```
