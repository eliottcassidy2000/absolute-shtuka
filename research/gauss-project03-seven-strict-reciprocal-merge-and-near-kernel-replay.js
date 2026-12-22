function mergeable(D,strict=true){
let P=D.reduce((a,b)=>a*b,1n),S=D.reduce((a,b)=>a+P/b,0n);
for(let m=1;m<(1<<D.length)-1;m++){let k=0,T=0n;for(let i=0;i<D.length;i++)if(m>>i&1){k++;T+=P/D[i]}if(k<2||k>5)continue;let c=P/T;if(c>0n&&(S-T)*c+P<=P*c)return {m,c:String(c)}}
return null
}
function strictUnmerged(r=7){
let stats={prefix:0,closedScalar:0,closedMerge:0,full:0,strict:0,unmerged:0};
let no=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function partialMerge(D){if(D.length<2)return false;let P=D.reduce((a,b)=>a*b/gcd(a,b),1n),w=D.map(d=>P/d),h=D.length-1;for(let m=1;m<(1<<h);m++){let T=w[h],k=1;for(let i=0;i<h;i++)if(m>>i&1){T+=w[i];k++}if(k<=5&&P%T===0n)return true}return false}
function rec(D,a,b){
 stats.prefix++;
 if(D.length===2){if((D[0]===2n&&[3n,4n,6n].includes(D[1]))||(D[0]===3n&&D[1]===3n)){stats.closedScalar++;return}}
 if(partialMerge(D)){stats.closedMerge++;return}
 let n=r-D.length,prev=D.at(-1)??2n;
 if(n===1){let d=(b+a-1n)/a;if(d<prev)return;if(b%a===0n)return;stats.strict++;let V=[...D,d];if(!mergeable(V)){no.push(V.map(String));stats.unmerged++;}return}
 let lo=b/a+1n;if(lo<prev)lo=prev;let hi=BigInt(n)*b/a+1n;
 for(let d=lo;d<=hi;d++){let A=a*d-b,B=b*d,g=gcd(A,B);if(A>0n)rec([...D,d],A/g,B/g)}
}
rec([],1n,1n);return{stats,no}}
function psdInt(M){function gcd(a,b){while(b)[a,b]=[b,a%b];return a}for(let i=0;i<M.length;i++){let a=M[i][i];if(a<0n)return false;if(!a){if(M[i].slice(i+1).some(x=>x))return false;continue;}let h=0n;for(let j=i+1;j<M.length;j++)for(let k=j;k<M.length;k++){M[j][k]=M[k][j]=a*M[j][k]-M[j][i]*M[k][i];h=gcd(h,M[j][k]<0n?-M[j][k]:M[j][k]);}if(h>1n)for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++)M[j][k]/=h;}return true}function strict2Near(ds,K=1){
 const D=ds.map(Number),p=D[1]-2,ds5=D.slice(2),w=ds5.map(x=>1/x),S=w.reduce((a,b)=>a+b,0),a=2,center=-a*S/p;
 const R=Math.sqrt(Math.max(0,S-(a+a*a/p)*S*S))+1e-10;
 let opts=[];function vec(v,s){if(v.length===p){if(s===-2)opts.push(v);return}for(let i=-K;i<=K;i++){if(Math.abs(s+i+2)>(p-v.length-1)*K)continue;vec([...v,i],s+i)}}vec([],0);
 opts.sort((a,b)=>a.reduce((s,x)=>s+x*x,0)-b.reduce((s,x)=>s+x*x,0));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);let nodes=0,checks=0;
 function test(Y){let m=Y.length,A=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>(i===j?ds5[i]:0)-2-dot(Y[i],Y[j])));
 for(let i=0;i<m;i++){let a=A[i][i];if(a<-1e-6)return false;if(a<1e-7){if(A[i].slice(i+1).some(x=>Math.abs(x)>1e-5))return false;continue;}for(let j=i+1;j<m;j++)for(let k=j;k<m;k++)A[j][k]=A[k][j]=A[j][k]-A[j][i]*A[k][i]/a;}return true}
 const firsts=opts.filter(v=>!v.some((x,j)=>j&&v[j-1]>x));
 function last(Y){
  const S0=Array(p).fill(0).map((_,i)=>Y.reduce((s,y,j)=>s+w[j]*y[i],0)),sets=[];
  let lim=Math.floor(Math.sqrt(ds5[3]-2)),limz=Math.floor(Math.sqrt(ds5[4]-2));
  for(let i=0;i<p;i++){
   let vals=[];
   for(let y=-lim;y<=lim;y++){let c=(center-S0[i]-w[3]*y)/w[4],h=R/w[4];let lo=Math.max(-limz,Math.ceil(c-h-1e-6)),hi=Math.min(limz,Math.floor(c+h+1e-6));
    for(let z=lo;z<=hi;z++){let r=S0[i]+w[3]*y+w[4]*z-center;vals.push([y,z,r*r])}}
   if(!vals.length)return null;
   vals.sort((a,b)=>w[3]*a[0]**2+w[4]*a[1]**2-w[3]*b[0]**2-w[4]*b[1]**2);sets.push(vals);
  }
  function rec(i,A,B,s,t,c,d,h){if(i===p){if(s!==-2||t!==-2)return null;let Z=[...Y,A,B];if(!test(Z))return null;checks++;let M=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>BigInt((i===j?ds5[i]:0)-2-dot(Z[i],Z[j]))));return psdInt(M)?Z:null}
   for(let [x,y,z]of sets[i]){if(c+x*x>ds5[3]-2||d+y*y>ds5[4]-2||h+z>R*R+1e-10)continue;if(i===p-1&&(s+x!==-2||t+y!==-2))continue;let q=rec(i+1,[...A,x],[...B,y],s+x,t+y,c+x*x,d+y*y,h+z);if(q)return q;}return null}
  return rec(0,[],[],0,0,0,0,0)
 }
 function go(Y){nodes++;let i=Y.length;if(i===3)return last(Y);for(const v of (i===0?firsts:opts)){if(dot(v,v)>ds5[i]-2)continue;let A=[...Y,v];if(!test(A))continue;let q=go(A);if(q)return q}return null}
 return {Y:go([]),nodes,checks}
}

const res=strictUnmerged();
console.log(res.stats);
let D=res.no.filter(d=>d[0]==="2"&&d[1]==="5");
let summary=[];
for(const K of [1,2,3,5]){
 let remaining=[],success=0,maxHeight=0;
 for(const d of D){let {Y}=strict2Near(d,K);if(!Y){remaining.push(d);continue;}
  // The heuristic is dispensable for proof verification: accepted entries must be literal integer squares.
  if(Y.some(y=>y.reduce((a,b)=>a+b,0)!==-2||y.some(x=>!Number.isSafeInteger(x))))throw Error("projection");
  const F=d.slice(2).map(BigInt);
  const M=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>(i===j?F[i]:0n)-2n-Y[i].reduce((s,x,k)=>s+BigInt(x)*BigInt(Y[j][k]),0n)));
  if(!psdInt(M))throw Error("bad certificate");success++;
  for(let y of Y)for(let v of y)maxHeight=Math.max(maxHeight,Math.abs(v));
 }summary.push({K,success,remaining:remaining.length,maxHeight});D=remaining;
}
if(D.length)throw Error("unclosed 2,5 family");
console.log(summary);
