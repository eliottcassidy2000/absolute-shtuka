// Exact dual certificate sweep for consecutive binary path-bundle prices.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
const a=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),
 s=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),
 m=(x,y)=>F(x[0]*y[0],x[1]*y[1]),
 d=(x,y)=>F(x[0]*y[1],x[1]*y[0]),
 cmp=(x,y)=>{const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0};
const Z=F(0), O=F(1), N=F(-1);
function at(tree,t){let row=tree[0];if(t!==null)for(const v of tree.slice(1))if(cmp(v[0],t)<=0)row=v;return row}
function merge(x,y){
 const cuts=[...x.slice(1),...y.slice(1)].map(z=>z[0]).sort(cmp).filter((z,i,A)=>!i||cmp(z,A[i-1]));
 return [null,...cuts].map(t=>{
  const X=at(x,t),Y=at(y,t),f=a(X[1],Y[1]),g=a(X[2],Y[2]),k=s(O,f);
  return [t===null?null:s(t,a(m(f,t),g)),d(f,k),d(g,k)];
 });
}
function hull(lines){
 lines.sort((x,y)=>cmp(x[0],y[0])||cmp(y[1],x[1]));
 const H=[];for(const [f,g] of lines){
  if(H.length&&cmp(H.at(-1)[1],f)===0)continue;
  let t=null;
  while(H.length){const R=H.at(-1);t=d(s(R[2],g),s(f,R[1]));if(R[0]===null||cmp(t,R[0])>0)break;H.pop()}
  if(!H.length)t=null;H.push([t,f,g]);
 }
 return H;
}
function addLines(X,Y,L){
 let i=0,j=0;
 while(true){L.push([a(X[i][1],Y[j][1]),a(X[i][2],Y[j][2])]);
  const tx=X[i+1]?.[0],ty=Y[j+1]?.[0];
  if(!tx&&!ty)break;
  if(tx&&(!ty||cmp(tx,ty)<=0))i++;
  if(ty&&(!tx||cmp(tx,ty)>=0))j++;
 }
}
function check(D,nu,de){
 const r=F(nu,de), b=F(-(nu-de)*D,de), T=[[ [null,N,b],[b,Z,Z] ],[[null,N,a(b,r)],[a(b,r),Z,Z]]];
 let old=T, pieces=4;
 for(let j=1;j<D;j++){const row=[];for(let k=0;k<1<<j;k++){
  const lines=[];
  for(let u=k;;u=(u-1)&k){const v=k^u;if(u<=v)addLines(old[u],old[v],lines);if(!u)break;}
  const H=hull(lines);
  for(let f=0;f<2;f++) {
   const lift=H.map(([,z,c])=>{const y=s(O,z);return [d(z,y),d(f?a(c,m(z,s(Z,r))):c,y)];});
   row[(k<<1)+f]=hull(lift);
   pieces+=row[(k<<1)+f].length;
  }
 }old=row}
 const all=(1<<D)-1, L=[];
 for(let u=0;u<=all;u++){const v=all^u;if(u<=v)addLines(old[u],old[v],L)}
 const M=hull(L), q=at(M,Z)[2];
 return {D,ratio:nu+"/"+de,max:q.map(String).join("/"),pieces,rootPieces:M.length};
}
function witness(D){
 let best;for(let L=1;L<D;L++){const n=2**(D-L),major=n*D,minor=(L+1)*n-1,W=major+minor,S=L*major+(D-L)*minor,C=D*minor;
  if(!best||(D*W-C)*best.den>best.num*(D*W-S))best={D,L,n,major,minor,W,S,C,num:D*W-C,den:D*W-S};
 }return best;
}
for(let D=11;D<=12;D++){const w=witness(D),g=Number(gcd(BigInt(w.num),BigInt(w.den))),z=check(D,w.num/g,w.den/g);if(z.max!=="1/1")throw Error("certificate");console.log(z,w)}
