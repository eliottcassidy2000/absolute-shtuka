# The last two size-five carry holes close in every degree window

The [size-five census and rational Horner test](https://github.com/eliottcassidy2000/absolute-shtuka/commit/7a93f4af7aeb4fc15466287995f7915bf9165ba2) leave only positive integer multipliers **245 and 363** unresolved. Both fail. Hence for the isolated carry X=t,Y=Ct^D, 1≤D≤5, the **actual individual algebraic coefficient gate at g=5 admits exactly the products in the 31×31 table**. This includes the four-to-six-term windows, not just the [three-term classification](https://github.com/eliottcassidy2000/absolute-shtuka/commit/6832ed9c3a05304c755e7e73a615f334b27d1a99).

## The nonrational branches

Set K=31 and δ=K/(C−1). With at least one digit left, the Horner residual of a relation has modulus strictly below δ at every embedding by the finite tail bound. The initial digit is rational by the endpoint-product test because Kδ²<1. At a rational residual n/q, all conjugates of the next digit α belong to the disk centered at −Cn/q of radius δ. If the disk's distance from zero exceeds sqrt(K), the companion endpoint-product test forces α to be rational: otherwise the primitive minimal polynomial's constant term exceeds K.

At the remaining states we enumerate every possible primitive minimal polynomial f of an irrational α of degree d between two and five. For leading coefficient L and disk center c, the coefficient of Z^j in f(c+Z) has modulus at most L·binomial(d,j)·δ^(d−j), by the elementary symmetric functions of the displaced roots. Once higher coefficients have been chosen this is one exact interval for the next integer coefficient of f. The primitive endpoint magnitudes sum to at most 32 since they divide the endpoints of the original source polynomial (strip initial powers first). The disk enumeration only needs the weaker separate bounds of 31. It therefore gives a superset that may include reducible candidates.

At the third appended digit, the exceptional centers for 245 and 363 yield no possible irrational polynomial. At the fourth appended digit, an irrational branch must have one last digit to cancel it: this digit is β=−C² n/q−Cα. For the actual primitive minimal polynomial of α, the primitive part of its rational affine transform is the primitive minimal polynomial of β, up to sign. The transform rejects all 231 candidates for 245 and the sole nonempty-disk candidate for 363 by the endpoint sum test. At the fifth (final) appended digit, a rational prefix can only finish with a rational digit.

The rational branches below are now exhaustive and never finish at zero. They permit interior zeroes and up to six coefficients, covering every degree window at g=5. This is the isolated source-gate statement, not closure for interacting carries or global shtuka descent.

```js
function disk(num,den,C,H,deg=5){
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
function replay(C0){
 const C=BigInt(C0),H=32n,K=31n;
 if(K**3n>=(C-1n)**2n)throw Error('leading digit bound');
 const rat=[];
 for(let q=1n;q<=H;q++)for(let n=q-H;n<=H-q;n++)if(gcd(n,q)===1n)rat.push([n,q]);
 const tiny=(n,q)=>abs(n)*(C-1n)<K*q;
 let X=new Map(rat.filter(([n,q])=>n>0n&&tiny(n,q)).map(v=>[v.join(),v]));
 let audit=[];
 for(let i=0;i<5;i++){
  let Y=new Map();
  for(let [n,q] of X.values()){
   const den=q*(C-1n),lo=abs(n)*C*(C-1n)-K*q;
   if(i<4&&(lo<=0n||lo*lo<=K*den*den)){
    const pol=disk(n,q,C0,32);
    const allowed=pol.filter(A=>{
     if(i!==3)return true;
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
const a=replay(245),b=replay(363);
if(JSON.stringify(a)!=='[[2,-1,78,0],[3,1,546,231]]'||
   JSON.stringify(b)!=='[[2,1,116,0],[3,-11,812,1],[3,1,116,0]]')
 throw Error(JSON.stringify([a,b]));

```
