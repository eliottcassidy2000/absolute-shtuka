# Five candidates remain in the size-seven isolated Lean gate

The [size-six exact spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/167d0cf1e84cad5422b5e798441563a4900e0f61/sources/bombieri-lang-size-six-exact-multiplication-table.md) has been pushed one size farther. At g=7 the known multiplication table has 4,646 distinct entries. The existing prime-power, endpoint-allocation, and high Horner bounds leave 110 possible nontable multipliers. A rational-state search finds **no rational-coefficient witness for any of these 110**. Keeping the algebraic branches that survive the exact disk and source-mass filters leaves six multipliers, and a final affine endpoint check excludes 3718. The only cases still unresolved by this replay are **1859, 2431, 2527, 3059, 3179**. This is a shortlist, not an exact classification at size seven.

When the first candidate irrational coefficient is the penultimate digit, the remaining relation is linear in it and the final digit. Given a rational residual n/q, after sign-folding the penultimate digit to x, the last digit is up to sign Cx−C²|n|/q. The primitive minimal polynomial of that affine transform can be checked without finding its roots. At 3718 all candidate branches have this form: the residual is −31/152145 and the possible quadratics are 41T²−64T+25 and 43T²−63T+23. In either case the primitive transformed polynomial already has leading magnitude above 127. The other five cases can introduce an irrational digit earlier, so this last-pair test alone does not rule them out.

The exact replay builds only a **superset** of possible irrational coefficients from the source test. The 104 candidates rejected before the final affine check have no such branches at any rational state; the 105th is 3718. This makes the remaining computation explicit without claiming the surviving branches construct any actual relation.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const abs=a=>a<0n?-a:a;
function bank(M){const Q=[];for(let b=1n;b<=M;b++)for(let a=-(M+1n-b);a<=M+1n-b;a++)if(gcd(a,b)===1n)Q.push([a,b]);return Q.sort(([a,b],[c,d])=>a*d<c*b?-1:a*d>c*b?1:0);}
function first(A,cmp){let l=0,r=A.length;while(l<r){const j=(l+r)>>1;if(cmp(A[j]))r=j;else l=j+1;}return l;}
function gate(C0,g){
 const C=BigInt(C0),M=(1n<<BigInt(g))-1n, V=C-1n,Q=bank(M);const mag=[];
 let st=new Map(Q.slice(first(Q,([a])=>a>0n),first(Q,([a,b])=>a*V>=M*b)).map(a=>[a.join(),a]));
 const sizes=[st.size];const info=[];let zero=[];
 for(let j=1;j<=g&&st.size;j++){
  const next=new Map();
  for(const [n,q] of st.values()){
   const A=C*abs(n), D=q*V, r=M*q,lo=A*V-r, hi=A*V+r;
   if(j<g){
    let types=[];
    for(let d=2n;d<=BigInt(g);d++)for(let a=1n;a<=M;a++){
     if(lo>0n&&a*lo**d>M*D**d||a*hi**d<D**d)continue;
     const ub=a**(2n*d-2n)*d**d*r**(d*(d-1n)),db=D**(d*(d-1n));
     if(ub<(d===2n?3n:1n)*db)continue;
     const tl=(a*d*lo>=0n?(a*d*lo+D-1n)/D:a*d*lo/D),th=a*d*hi/D;
     if(tl>th)continue;
     types.push([Number(d),Number(a)]);
    }
    if(types.length)info.push([j,String(n),String(q),types]);
   }
   let low=-C*n*V-M*q,high=-C*n*V+M*q;
   for(let i=first(Q,([a,b])=>a*D>low*b);i<Q.length;i++){
    let [a,b]=Q[i];if(a*D>=high*b)break;
    const u=C*n*b+a*q,v=q*b;
    if(!u){zero.push([j,String(n),String(q),String(a),String(b)]);continue;}
    const d=gcd(u,v),x=u/d,y=v/d;next.set(x+','+y,[x,y]);
   }
  }
  st=next;sizes.push(st.size);
 }
 return {C:C0,sizes,info,zero};
}
const floor=(a,b)=>a<0n?(a-b+1n)/b:a/b, ceil=(a,b)=>-floor(-a,b);
function choose(n,k){let s=1n;for(let j=1;j<=k;j++)s=s*BigInt(n-j+1)/BigInt(j);return s;}
function fromDisk(C,n,q,d,a,M){
 const mid=C*abs(n)*(C-1n),rad=M*q,den=q*(C-1n),w=[a],res=[];
 function rec(j){
  if(j>d){if(w.at(-1)&&w.reduce(gcd,0n)===1n)res.push(w.slice());return;}
  const J=BigInt(j),Q=den**J;
  let value=0n;for(let l=0;l<j;l++)value+=w[l]*choose(d-l,j-l)*mid**BigInt(j-l)*den**BigInt(l);
  const rho=a*choose(d,j)*rad**J;
  let lo=ceil(-rho-value,Q),hi=floor(rho-value,Q);
  if(j===d){if(lo < -M)lo=-M;if(hi>M)hi=M;}
  for(let c=lo;c<=hi;c++){w.push(c);rec(j+1);w.pop();}
 }
 rec(1);return res;
}
function source(f,g,cap){
 const d=f.length-1, head=f[0], max=g-d;
 for(let k=0;k<=max;k++){
  const b=[];
  function search(i,H){
   if(i===k+1){
     if(!b.at(-1))return null;
     for(let j=i;j<=k+d;j++){let z=0n;for(let l=1;l<=d&&l<=j;l++)if(j-l<=k)z+=f[l]*b[j-l];H-=abs(z);}return H>=0n?b.slice():null;
   }
   let d0=0n;for(let j=1;j<=d&&j<=i;j++)d0+=f[j]*b[i-j];
   let lo=ceil(-H-d0,head),hi=floor(H-d0,head);if(i===0&&lo<1n)lo=1n;
   for(let c=lo;c<=hi;c++){b.push(c);const ok=search(i+1,H-abs(head*c+d0));b.pop();if(ok)return ok;}
   return null;
  }
  const h=search(0,cap);if(h)return h;
 }
 return null;
}


const M=127,T=new Set();for(let a=1;a<=M;a++)for(let b=1;b<=M;b++)T.add(a*b);
const F=[];for(let C=1;C<=M*M;C++)if(!T.has(C)){
 let n=C,Q=[];for(let p=2;p<=n;p++)if(n%p===0){let e=0,B=0;while(n%p===0){n/=p;e++;}for(let x=p;x<=M;x*=p)B++;Q.push([e,B]);}
 if(Q.some(([e,B])=>e>2*B)||Q.every(([e,B])=>e>=B))continue;
 if((2*C-M*(M-1))*(C-1)>2*M*M&&(C-1)**2>M**3)continue;F.push(C);
}
const early=[],undec=[],possible=[];let dead=0,states=0;let Zmax=0;
for(const c of F){
 if((c-1)**2<=M**3){undec.push(c);continue;}
 const r=gate(c,7);if(r.zero.length)throw Error('rational relation '+c);
 states+=r.sizes.reduce((s,v)=>s+v,0);
 if(r.info.length)possible.push(c);
 let live=false;
 for(const [j,n,q,types] of r.info)for(const [d,a] of types)for(const f of fromDisk(BigInt(c),BigInt(n),BigInt(q),d,BigInt(a),127n)){
  if(d===2){const D=f[1]*f[1]-4n*f[0]*f[2];if(D>=0n&&BigInt(Math.round(Math.sqrt(Number(D))))**2n===D)continue;}
  if(!source(f,7,128n))continue;live=true;early.push([c,j,n,q,...f.map(String)]);
 }
 if(!live)dead++;
}

const rem=new Map();
for(const [c,j,ns,qs,...F] of early){
 const C=BigInt(c),n=BigInt(ns),q=BigInt(qs),f=F.map(BigInt),d=f.length-1;
 if(j!==6){rem.set(c,(rem.get(c)||0)+1);continue;}
 const V=C*C*abs(n),B=C*q,A=Array(d+1).fill(0n);
 for(let k=0;k<=d;k++)for(let i=0;i<=d-k;i++)A[i]+=f[k]*choose(d-k,i)*q**BigInt(i)*V**BigInt(d-k-i)*B**BigInt(k);
 const g=A.reduce(gcd,0n),Q=A.map(x=>x/g).reverse();
 if(abs(Q[0])<=127n&&abs(Q.at(-1))<=127n&&source(Q,7,128n))rem.set(c,(rem.get(c)||0)+1);
}
const remaining=[...rem.keys()];
if(T.size!==4646||F.length!==110||undec.length||dead!==104||
 remaining.join()!=='1859,2431,2527,3059,3179')throw Error('shortlist '+remaining);
```
