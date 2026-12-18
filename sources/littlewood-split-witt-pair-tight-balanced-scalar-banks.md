# Pair-tight quartet banks can also reach scalar distance four

The earlier [geometric one-lie banks](littlewood-split-witt-optimal-one-lie-banks-13-16-28.md) are [not scalar-balanceable as chosen](split-witt-geometric-one-lie-banks-no-scalar-balance.md). The obstruction is not inherent to tight pair coverage: at **13 and 16 names**, different banks use exactly 39 and 60 whole quartets, every pair occurs exactly three times, and every pair is a denominator **exactly once**. The full quartet distance is exactly three and the scalar distance is exactly four. In particular one wrong scalar and one erased scalar are simultaneously correctable. Both minima are sharp at those report counts because a single pair split changes exactly its three containing quartets, and with exactly one denominator occurrence that is four scalar values. No bank this size could guarantee a larger scalar distance: the pair incidence bound forces triple coverage, then the denominator load averages one.

## Order-three construction

Start with the projective plane of order three, or the affine plane of order four, as in the earlier note. In each case choose one relabeling permutation τ of order three with one fixed point; take the base design and its two translates by τ. Choose one denominator per base block, then transport it by τ. Every unordered pair has a full orbit of length three. The denominator requirement becomes an exact cover on **pair orbits**: each base block's chosen perfect matching must use two different pair orbits, and each orbit must be used exactly once. The standalone certificates below give τ and the base choices. Both banks have distinct physical quartets.

Balanced counts do not certify all the non-isolated errors, so also check the signed matrix. Set the reference vertex star and one further edge to zero to remove vertex gauges (mod 101 this is permitted since two is invertible). In the resulting full-rank column representation, the left-kernel rows give a parity-check matrix. For each pair of whole reports check independence of the corresponding four check columns; for each triple of individual scalar positions check independence of its three check columns. These certify all necessary puncturings over the rationals as well. The check treats the arithmetic prime of a split tree as separate from the auxiliary mod-101 calculation.

The construction establishes existence at 13 and 16; no impossibility at 28 is claimed. This is local fault protection, not a gluing result.

## Standalone replay (JavaScript)

```js
const mod=(x,p)=>((x%p)+p)%p;
function design13(){return Array.from({length:13},(_,i)=>[0,1,3,9].map(x=>(i+x)%13).sort((a,b)=>a-b));}
function design16(){const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7;}return r;};const l=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)l.push([0,1,2,3].map(x=>4*x+(mul(a,x)^b)));for(let x=0;x<4;x++)l.push([0,1,2,3].map(y=>4*x+y));return l;}
function verify(n,Q,D=null){
const p=101,B=n*(n-3)/2, M=2*Q.length;
let d=0;const pos=Array.from({length:n},()=>new Int16Array(n).fill(-1));for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)if(i!==1||j!==2)pos[i][j]=pos[j][i]=d++;
const A=Array.from({length:M},(_,r)=>{const z=new Int16Array(B+M);z[B+r]=1;const [a,b,c,d]=Q[r>>1], P=[[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]],z0=D?D[r>>1]:0,plus=P[(z0+1+(r&1))%3];for(let [i,j] of plus)if(pos[i][j]>=0)z[pos[i][j]]=1;for(let [i,j] of P[z0])if(pos[i][j]>=0)z[pos[i][j]]=100;return z;});
let rank=0;const inv=new Uint8Array(p);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;break;}
for(let j=0;j<B;j++){let i=rank;while(i<M&&!A[i][j])i++;if(i===M)continue;[A[i],A[rank]]=[A[rank],A[i]];let c=inv[A[rank][j]];for(let l=j;l<B+M;l++)A[rank][l]=A[rank][l]*c%p;for(let k=rank+1;k<M;k++){let f=A[k][j];if(f)for(let l=j;l<B+M;l++)A[k][l]=(A[k][l]+p*p-f*A[rank][l])%p;}rank++;}
if(rank!==B)return false;
const R=A.slice(B),h=R.length;
const lists=[];if(D){for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)for(let k=j+1;k<M;k++)lists.push([i,j,k]);}else{for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)lists.push([2*i,2*i+1,2*j,2*j+1]);}for(const ids of lists){const X=R.map(r=>ids.map(x=>r[B+x]));let c=0;for(let l=0;l<ids.length;l++){let a=c;while(a<h&&!X[a][l])a++;if(a===h)return false;[X[a],X[c]]=[X[c],X[a]];let u=inv[X[c][l]];for(let k=c+1;k<h;k++){let v=X[k][l]*u%p;for(let s=l;s<ids.length;s++)X[k][s]=(X[k][s]+p*p-v*X[c][s])%p;}c++;}
}return true;}
const plans = [
 [13,[4,10,12,0,3,2,8,6,7,9,11,1,5],[2,2,1,1,0,0,1,1,0,0,2,2,2]],
 [16,[4,5,13,14,11,6,1,3,8,2,12,0,15,9,7,10],[2,0,0,0,0,0,1,0,1,2,0,0,2,2,1,2,2,0,1,1]]
];
const opts=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
for(const [n,p,V] of plans){
 let L=n===13?design13():design16(),Q=[],D=[],full=new Map,den=new Map;
 const id=(a,b)=>[a,b].sort((x,y)=>x-y).join(',');
 for(let h=0;h<3;h++)for(let i=0;i<L.length;i++){
  const f=x=>h===0?x:h===1?p[x]:p[p[x]];
  const S=L[i].map(f).sort((a,b)=>a-b), [a,b,c,d]=opts[V[i]].map(k=>f(L[i][k]));
  Q.push(S);D.push(opts.findIndex(o=>[id(S[o[0]],S[o[1]]),id(S[o[2]],S[o[3]])].includes(id(a,b))));
  for(let j=0;j<4;j++)for(let k=0;k<j;k++){const key=id(S[j],S[k]);full.set(key,1+(full.get(key)??0));}
  for(const key of [id(a,b),id(c,d)])den.set(key,1+(den.get(key)??0));
 }
 if(new Set(Q.map(S=>S.join(','))).size!==Q.length||full.size!==n*(n-1)/2||den.size!==full.size||[...den.values()].some(x=>x!==1)||[...full.values()].some(x=>x!==3))throw Error('incidence');
 if(!verify(n,Q)||!verify(n,Q,D))throw Error('distance');
}
```
