# Size six: the whole isolated algebraic carry gate is the 63×63 multiplication table

For X=t, Y=Ct^D with positive integer C and **1≤D≤6**, the actual Lean individual coefficient gate at size six admits a relation exactly when C factors as u v with u,v≤63. This includes seven-term windows at D=1 and four-term windows at D=2, beyond the [three-term classification](https://github.com/eliottcassidy2000/absolute-shtuka/commit/95cbfabd258e95059f6844ebce8df6780b3687ca). It is an *isolated* carry theorem, not closure for a family of interacting carries.

The [upper-half theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0ab8f853fca112194e672469f9de0538af901fb8), the local prime-power fence and the [all-length saturated exponent test](https://github.com/eliottcassidy2000/absolute-shtuka/commit/6832ed9c3a05304c755e7e73a615f334b27d1a99) leave 22 candidates below the upper half. The replay checks every candidate for up to seven terms. The leading digit is rational by the small-radius endpoint bound; from there the [size-five disk method](https://github.com/eliottcassidy2000/absolute-shtuka/commit/bdf21bbf6fdd57d419c416f177e7f3fd91afd7d6) enumerates possible primitive irrational minimal polynomials at each exceptional rational prefix. At a penultimate digit, also require the exact affine transform to the last digit to pass the primitive endpoint-sum test. At the final digit rationality is automatic.

## The crucial extra test at C=847

At earlier exceptional states, require the candidate minimal polynomial to divide a **source polynomial** of degree at most six and mass at most 64. Enumerate the integer quotient coefficients from low degree to high, bounding each next quotient coefficient by the remaining mass of the convolution. The source relation has nonzero constant after stripping powers of T; the constant coefficient of its quotient is then nonzero. Gauss's lemma guarantees such a quotient for an admissible root. This tests the actual defining relation instead of assuming a minimal factor inherits a height bound.

At prefix 1/558 four of the 22 candidates pass the factor test, but all four are quadratics with square discriminant. The next problematic prefix −1/1092 has two potentially irrational quadratics after the source-factor and rationality tests. A second-step disk test rules both out. For each candidate its two roots both lie farther than 1/100 from c=−Cn/q, and their separation is greater than 1/100. The replay checks these statements using a discriminant or the signs at the two rational interval endpoints. If α were this next digit, the next residual Cn/q+α would have modulus greater than 1/100 in every embedding. The following coefficient β must be within δ of −C(Cn/q+α), so every conjugate of β has modulus >847/100−63/846>8>sqrt(63). By the primitive constant-endpoint bound β is rational. But a rational value cannot be in both disks around the two distinct centers: their separation exceeds 847/100>2δ. This also works if β is terminal. All late branches use the usual exact affine transform; the rational branches never reach zero.

```js
function factorGate(F,H,g){
 const A=F.map(Number),d=A.length-1;if(A[0]===0||d>g)throw Error('invalid');
 let L=g+1,Q=Array(L-d).fill(0),B=Array(L).fill(0),ans=null;
 function go(i,left){if(i===Q.length){
   let tail=B.slice(i).reduce((s,x)=>s+Math.abs(x),0);
   if(tail>left)return false;ans=Q.slice();return true;
 }
 const x=B[i],a=A[0],q0=Math.ceil((-left-x)/a),q1=Math.floor((left-x)/a);
 for(let q=q0;q<=q1;q++){
  if(!i&&!q)continue;
  Q[i]=q;for(let j=0;j<=d;j++)B[i+j]+=q*A[j];
  const hit=go(i+1,left-Math.abs(B[i]));for(let j=0;j<=d;j++)B[i+j]-=q*A[j];
  if(hit)return true;
 }
 return false;
 }
 go(0,H);return ans;
}
function nextRationalImpossible(A,C,n,q){
 if(A.length!==3)return false;
 const [a,b,c]=A.map(BigInt),Disc=b*b-4n*a*c;
 if(C!==847n)return false;
 const den=100n*q,lo=-100n*C*n-q,hi=-100n*C*n+q,evalp=t=>a*den*den+b*t*den+c*t*t;
 const noNear=Disc<0n?-Disc*2500n>c*c:evalp(lo)<0n&&evalp(hi)<0n;
 const separated=(Disc<0n?-Disc:Disc)*10000n>c*c;
 return noNear&&separated;
}function disk(num,den,C,H,deg=5){
 const K=BigInt(H-1),Q=den,P=-BigInt(C)*num,W=BigInt(C-1);
 const choose=(n,k)=>{let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;};
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;let out=[];
 for(let d=2;d<=deg;d++)for(let L=1n;L<=K;L++){
 let A=Array(d+1).fill(0n);A[d]=L;
 function go(k){
  if(k<0){
   if(A[0]===0n||A.reduce(gcd)!==1n)return;
   out.push(A.map(String));return;
  }
  let n=d-k,den0=Q**BigInt(n),t=0n;for(let j=k+1;j<=d;j++)t+=A[j]*choose(j,k)*P**BigInt(j-k)*Q**BigInt(d-j);
  const Wn=W**BigInt(n),bound=L*choose(d,k)*K**BigInt(n)*den0;
  const T=t*Wn,B=den0*Wn;
  const lo=-(T+bound),hi=-T+bound;
  const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cl=(a,b)=>-fl(-a,b);
  const low=cl(lo,B),high=fl(hi,B);
  for(let a=low;a<=high;a++){if(k===0&&(a< -K||a>K))continue;A[k]=a;go(k-1);}
 }
 go(d-1);
 }
return out;
}
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const transform=function trans(A,C,n,q){A=A.map(BigInt);C=BigInt(C);let Z=Array(A.length).fill(0n);let D=A.length-1;function go(i){let a=A[i]*(C*q)**BigInt(D-i);let B=[1n];for(let j=0;j<i;j++){let out=Array(B.length+1).fill(0n);for(let k=0;k<B.length;k++){out[k]-=B[k]*C*C*n;out[k+1]-=B[k]*q;}B=out;}for(let k=0;k<B.length;k++)Z[k]+=a*B[k];}for(let i=0;i<=D;i++)go(i);let g=Z.reduce(gcd);return Z.map(x=>x/g);};
function replay(C0,H0=64,g=6,left=3){
 const C=BigInt(C0),H=BigInt(H0),K=H-1n;
 if(K**3n>=(C-1n)**2n)throw Error('leading digit bound');
 const rat=[];
 for(let q=1n;q<=H;q++)for(let n=q-H;n<=H-q;n++)if(gcd(n,q)===1n)rat.push([n,q]);
 const tiny=(n,q)=>abs(n)*(C-1n)<K*q;
 let X=new Map(rat.filter(([n,q])=>n>0n&&tiny(n,q)).map(v=>[v.join(),v]));
 let audit=[];
 for(let i=0;i<left;i++){
  let Y=new Map();
  for(let [n,q] of X.values()){
   const den=q*(C-1n),lo=abs(n)*C*(C-1n)-K*q;
   if(i+1<left&&(lo<=0n||lo*lo<=K*den*den)){
    const pol=disk(n,q,C0,H0,g);
    const allowed=pol.filter(A=>{
     if(C0===847&&i<left-1){
      if(!factorGate(A,H0,g))return false;
      if(A.length===3){const [a,b,c]=A.map(Number);const t=b*b-4*a*c;if(t>=0&&Number.isInteger(Math.sqrt(t)))return false;}
      if(i<=left-3&&nextRationalImpossible(A,C,n,q))return false;
     }
     if(i!==left-2)return true;
     const z=transform(A,C,n,q);
     return abs(z[0])+abs(z.at(-1))<=H;
    });
    audit.push([i,Number(n),Number(q),pol.length]);
    if(allowed.length)throw Error('surviving irrational '+[C0,i,n,q]);
   }
   for(let [a,b] of rat){
    let v=n*C*b+a*q,w=b*q;
    if(v===0n)throw Error('zero '+[C0,i,n,q,a,b]);
    if(tiny(v,w)){const g=gcd(v,w);Y.set([v/g,w/g].join(),[v/g,w/g]);}
   }
  }
  X=Y;
 }
 return audit;
}

const H=64,K=63,products=new Set();
for(let a=1;a<=K;a++)for(let b=1;b<=K;b++)products.add(a*b);
const remaining=[];
for(let C=1;2*C<=K*K+2;C++)if(!products.has(C)){
 let n=C,P=[];
 for(let p=2;p<=n;p++)if(n%p===0){let k=0,L=0;while(n%p===0){n/=p;k++;}for(let q=p;q<=K;q*=p)L++;P.push([k,L]);}
 if(!P.some(([k,L])=>k>2*L)&&!P.every(([k,L])=>k>=L))remaining.push(C);
}
if(String(remaining)!=='845,847,1001,1105,1183,1235,1309,1445,1463,1495,1547,1587,1615,1690,1694,1725,1729,1771,1805,1875,1885,1955')throw Error('census');
for(let C of remaining)replay(C,64,6,6);

```
