# The same-vector cap at weights 116 and 117, and the S₃ decomposition

For the original depth-three p=5,e=2 order-75 test, a polynomial already satisfying all three sector tests can have different *slot degree budgets* when expressed in different two-slot charts. Following the [weight-115 chart comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/9c707bb5cfe89b3b8ee578d06b884f4a9f666d14/abstract-concepts/witt-order75-weight115-rotated-cap-and-s3-module.md), impose the same equal cap on the *same polynomial in every chart*, not merely on an independently chosen vector in each chart.

| Weight | Cap | Dimension in original chart | Dimension under all chart caps |
|---:|---:|---:|---:|
| 115 | 76 | 1 | 0 |
| 115 | 77 | 5 | 5 |
| 116 | 76 | 1 | 0 |
| 116 | 77 | 5 | 2 |
| 116 | 78 | 11 | 11 |
| 117 | 76 | 0 | 0 |
| 117 | 77 | 5 | 1 |
| 117 | 78 | 13 | 9 |
| 117 | 79 | 21 | 21 |

Thus the weight-116 cap-76 line again fails to transport, and at cap 77 just two dimensions survive in every chart. At 117, cap 77 leaves one shared line. The unrestricted S₃ representation decomposes into multiplicities of the trivial, sign, and two-dimensional standard modules as follows:

| Weight | Trivial | Sign | Standard |
|---:|---:|---:|---:|
| 115 | 1 | 0 | 2 |
| 116 | 3 | 0 | 4 |
| 117 | 5 | 4 | 6 |

In particular the alternating representation first appears at weight 117 within the checked range of weights 114–117.

## Method

The [second-tail exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63356cb59a50f0962f90ca89c2249db2e8ab92e3/sources/witt-order75-no-second-tails-through-117-and-cap76-census.md) reduces all these spaces to the heads and first tails. Exact elimination of the weighted shear residual also records scalars in the input basis, so every dependency yields the actual polynomial, not just its dimension. The two chart moves are s (swap X and Y) and t:(X,Y)↦(X−_W Y,−Y); the replay uses the divided first Witt carry in t. The actions are checked on each resulting basis vector by the involution and braid equations.

For each cap, discard low-weight entries in the residual read and keep all monomials with either slot over cap. For the same-vector count, take the direct sum of these obstructions for all six group elements, on the *same* input basis. The kernel then has exactly the required slot bounds in all charts. The trivial and sign multiplicities are the joint +1 and joint −1 eigenspace dimensions for s,t, computed by a direct sum of the two residuals. Over F₅ the characteristic is prime to six, and the three irreducibles are split; the other directions are copies of the standard module.

The check at weight 115 recovers the prior result. This new data is through weight 117 only; it does not determine which chart bounds can be met in later weights or provide coherent transport of the full arithmetic certificate.

## Replay

```js

const count = (p,s,D,carry=true,cap=D,lo=D)=>{
 const mod=x=>(x%p+p)%p,B=D+1;
 const enc=(a,b,c,d)=>a+B*(b+B*(c+B*d));
 const dec=n=>[n%B,Math.floor(n/B)%B,Math.floor(n/B**2)%B,Math.floor(n/B**3)];
 const add=(m,k,v)=>{const z=mod((m.get(k)||0)+v);if(z)m.set(k,z);else m.delete(k)};
 const mul=(a,b)=>{const c=new Map();for(const [i,v] of a)for(const[j,w]of b)add(c,i+j,v*w);return c};
 const chans=[new Map([[1,1],[B,1]]),new Map([[B,1]]),new Map([[B**2,1],[B**3,1]]),new Map([[B**3,1]])];
 let bin=1;for(let i=1;i<p;i++){bin=bin*(p+1-i)/i;if(carry)add(chans[2],enc(i,p-i,0,0),-bin/p)}
 const powers=chans.map((c,i)=>{const a=[new Map([[0,1]])];while(a.length<=Math.floor(D/(i<2?1:p)))a.push(mul(a.at(-1),c));return a});
 const tab=[];let witness=[];
 for(let W=lo;W<=D;W++){let n=0;const bank=new Map();
 for(let c=0;c*p<=W;c++)for(let d=0;(c+d)*p<=W;d++)for(let a=0;a<=W-(c+d)*p;a++){const b=W-(c+d)*p-a;
 if(2*a+p*c<s||2*b+p*d<s||a+p*c>cap||b+p*d>cap)continue;
 n++;let row=mul(mul(powers[0][a],powers[1][b]),mul(powers[2][c],powers[3][d]));
 for(const k of row.keys()){const [a,b,c]=dec(k);if(2*a+p*c>=s)row.delete(k)}
 let cert=new Map([[enc(a,b,c,d),1]]);
 while(row.size){const k=Math.min(...row.keys()),v=row.get(k);
 if(!bank.has(k)){bank.set(k,[row,cert]);break;}
 const [old,cs]=bank.get(k);let f=0;while(mod(f*old.get(k)+v)!==0)f++;
 for(const [i,w] of old)add(row,i,f*w);for(const [i,w] of cs)add(cert,i,f*w);
 }
 if(!row.size)witness.push({W,terms:[...cert].map(([k,v])=>[...dec(k),v])})
 } tab.push([W,n,n-bank.size]);}
 return {tab,witness};
};


const mod=x=>((x%5)+5)%5;
function classify(W,first){
 const M=W+1;
 const powB=[1,M,M*M,M**3],encode=a=>a.reduce((z,t,i)=>z+t*powB[i],0);
 const decode=k=>powB.map(t=>Math.floor(k/t)%M);
 const put=(A,k,v)=>{const z=mod((A.get(k)??0)+v);if(z)A.set(k,z);else A.delete(k);};
 function add(A,B,c=1){for(const [k,v] of B)put(A,k,c*v);return A;}
 function mul(A,B){const R=new Map();for(const[a,x]of A)for(const[b,y]of B)put(R,a+b,x*y);return R;}
 function rank(rows){const bank=new Map();for(const row of rows){while(row.size){let k=Infinity;for(const i of row.keys())if(i<k)k=i;
 const v=row.get(k);if(!bank.has(k)){const iv=[0,1,3,2,4][v];for(const [j,x]of row)row.set(j,mod(iv*x));bank.set(k,row);break;}add(row,bank.get(k),-v);}}
 return bank.size;}
 const Si=a=>new Map([...a].map(([k,v])=>{const [x,y,b,c]=decode(k);return [encode([y,x,c,b]),v];}));
 const mon=(e,c)=>[encode(e),mod(c)];
 const chans=[new Map([[1,1],[M,4]]),new Map([[M,4]]),new Map([
  [M*M,1],[M**3,4],mon([4,1,0,0],1),mon([3,2,0,0],-2),mon([2,3,0,0],2),mon([1,4,0,0],-1)
 ]),new Map([[M**3,4]])];
 const pow=chans.map((A,i)=>{const c=[new Map([[0,1]])];for(let t=1;t<=Math.floor(W/(i<2?1:5));t++)c.push(mul(c.at(-1),A));return c;});
 const cache=new Map();
 const Ti=A=>{let R=new Map();for(const [k,v]of A){let z=cache.get(k);if(!z){const [a,b,c,d]=decode(k);z=mul(mul(pow[0][a],pow[1][b]),mul(pow[2][c],pow[3][d]));cache.set(k,z);}add(R,z,v);}return R;};
 const basis=first.map(row=>new Map(row.terms.map(t=>[encode(t.slice(0,4)),t[4]])));
 const states=basis.map(f=>{let s=Si(f),t=Ti(f),ts=Ti(s),st=Si(t),sts=Si(ts);return [f,s,t,ts,st,sts];});
 for(const [f,s,t,ts,st,sts]of states){
  if(add(Ti(t),f,-1).size||add(Ti(st),sts,-1).size)throw Error("S3");
 }
 function eig(c){return basis.length-rank(states.map(([f,s,t])=>{const row=add(new Map(s),f,-c);for(const [k,v]of add(new Map(t),f,-c))row.set(k+M**4,v);return row;}));}
 const caps={};
 for(let cap=Math.floor(W/2);cap<=85;cap++){
  const outside=(k)=>{const [x,y,b,c]=decode(k);return Math.max(x+5*b,y+5*c)>cap;};
  const local=basis.length-rank(states.map(([f])=>new Map([...f].filter(([k])=>outside(k)))));
  const all=basis.length-rank(states.map(row=>{let a=new Map();for(let i=0;i<row.length;i++)for(const [k,v]of row[i])if(outside(k))a.set(k+i*M**4,v);return a;}));
  if(local||all) caps[cap]=[local,all];
  if(all===basis.length)break;
 }
 const trivial=eig(1),sign=eig(-1);
 return {W,n:basis.length,trivial,sign,standard:(basis.length-trivial-sign)/2,caps};
}
for(const want of [{"W":115,"n":5,"trivial":1,"sign":0,"standard":2,"caps":{"76":[1,0],"77":[5,5]}},{"W":116,"n":11,"trivial":3,"sign":0,"standard":4,"caps":{"76":[1,0],"77":[5,2],"78":[11,11]}},{"W":117,"n":21,"trivial":5,"sign":4,"standard":6,"caps":{"77":[5,1],"78":[13,9],"79":[21,21]}}]){
 const W=want.W, q=count(5,75,W,true,W,W), got=classify(W,q.witness);
 if(JSON.stringify(got)!==JSON.stringify(want))throw Error(JSON.stringify(got));
}
```
