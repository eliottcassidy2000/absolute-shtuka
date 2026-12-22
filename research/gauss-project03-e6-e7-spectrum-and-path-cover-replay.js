const Q=[[2,-1,-1,1,1,-1],[-1,2,1,0,-1,0],[-1,1,2,0,0,1],[1,0,0,2,1,-1],[1,-1,0,1,2,0],[-1,0,1,-1,0,2]],J=[[4,1,1,-1,-1,1],[1,4,-2,-1,2,1],[1,-2,4,-1,-1,-2],[-1,-1,-1,4,-2,2],[-1,2,-1,-2,4,-1],[1,1,-2,2,-1,4]],C=[[2,-1,0,0,0,0,0],[-1,2,-1,0,0,0,0],[0,-1,2,-1,0,0,-1],[0,0,-1,2,-1,0,0],[0,0,0,-1,2,-1,0],[0,0,0,0,-1,2,0],[0,0,-1,0,0,0,2]],R=[[1,0,0,0,0,0,0],[-2,-3,-4,-3,-2,-1,-2],[1,2,2,1,0,0,1],[0,0,0,0,1,0,0],[0,0,0,1,0,0,0],[0,0,1,0,0,0,0],[0,0,0,0,0,0,1]];
function dot(x,y,Q){return x.reduce((s,a,i)=>s+a*y.reduce((t,b,j)=>t+b*Q[i][j],0),0)}
let W=[],norms={};
function rec(v){if(v.length===6){let n=dot(v,v,J);if(n>0&&n<=7){W.push(v);norms[n]=(norms[n]??0)+1;}return}for(let x=-2;x<=2;x++){if(!v.some(Boolean)&&x<0)continue;rec([...v,x])}}
rec([]);if(norms[4]!==27||norms[6]!==36||W.length!==63)throw Error("dual norm list");
const X=W.map(v=>W.map(w=>dot(v,w,J))),U=W.filter(v=>dot(v,v,J)===4),Y=U.map(v=>U.map(w=>dot(v,w,J)));
function exactE6(X,W){
 function det(A){let M=A.map(r=>r.slice()),n=M.length,p=1,s=1;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!M[j][i])j++;if(j===n)return 0;if(j!==i){[M[i],M[j]]=[M[j],M[i]];s=-s;}let q=M[i][i];for(let k=i+1;k<n;k++)for(let l=i+1;l<n;l++)M[k][l]=(M[k][l]*q-M[k][i]*M[i][l])/p;p=q;}return s*M[n-1][n-1]}
 function sign(a,b){if(!a)return Math.sign(b);if(!b||Math.sign(a)===Math.sign(b))return Math.sign(a);let x=BigInt(a)*BigInt(a)-5n*BigInt(b)*BigInt(b);return x>0n?Math.sign(a):x<0n?Math.sign(b):0}
 const n=W.length,counts=Array(7).fill(0),zeros=0;let pass=0,detBasis=0,best=null,eqBases=0,eqFull=0;
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n}
 function pd(I){const k=I.length,M=1<<k;let A=Array(M).fill(0),B=Array(M).fill(0);A[0]=1;
  for(let s=0;s<M-1;s++){let r=pc(s);if(!A[s]&&!B[s])continue;for(let c=0;c<k;c++)if(!(s>>c&1)){let q=s|1<<c,sgn=pc(s>>(c+1))%2?-1:1;let a=c===r?9-2*X[I[r]][I[c]]:-2*X[I[r]][I[c]],b=c===r?3:0;A[q]+=sgn*(A[s]*a+5*B[s]*b);B[q]+=sgn*(A[s]*b+B[s]*a);}}
  if(!Number.isSafeInteger(A[M-1])||!Number.isSafeInteger(B[M-1]))throw Error("overflow");return sign(A[M-1],B[M-1]);
 }
 function rec(I,j){counts[I.length]++;if(I.length===6){pass++;if(Math.abs(det(I.map(i=>W[i])))===1){detBasis++;best=I;}return}
 for(let k=j;k<=n-(6-I.length);k++){let A=[...I,k],sgn=pd(A);if(sgn>0)rec(A,k+1);else if(sgn===0&&A.length===6){eqFull++;if(Math.abs(det(A.map(i=>W[i])))===1)eqBases++;}}}
 rec([],0);return{counts,pass,detBasis,best,eqBases,eqFull}
}
function halfTax(X,W){
 function det(A){let M=A.map(r=>r.slice()),n=M.length,p=1,s=1;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!M[j][i])j++;if(j===n)return 0;if(j!==i){[M[i],M[j]]=[M[j],M[i]];s=-s;}let q=M[i][i];for(let k=i+1;k<n;k++)for(let l=i+1;l<n;l++)M[k][l]=(M[k][l]*q-M[k][i]*M[i][l])/p;p=q;}return s*M[n-1][n-1]}
 function psd(I){let M=I.map((i,j)=>I.map((k,l)=>(j===l?6:0)-X[i][k]));
 for(let i=0;i<M.length;i++){let p=M[i][i];if(p<0)return false;if(!p){if(M[i].slice(i+1).some(x=>x))return false;continue}for(let j=i+1;j<M.length;j++)for(let k=j;k<M.length;k++)M[j][k]=M[k][j]=p*M[j][k]-M[j][i]*M[k][i];let g=0;for(let j=i+1;j<M.length;j++)for(let k=j;k<M.length;k++){let x=Math.abs(M[j][k]);while(x){[g,x]=[x,g%x]}}if(g>1)for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++)M[j][k]/=g;}return true}
 let counts=Array(7).fill(0),types={},basis=null;const n=W.length;
 function rec(I,j){counts[I.length]++;if(I.length===6){let d=Math.abs(det(I.map(i=>W[i])));types[d]=(types[d]??0)+1;if(d&&(!basis||d<basis.d))basis={d,I};return}for(let k=j;k<=n-(6-I.length);k++){if(I.some(i=>X[i][k]**2>(6-X[i][i])*(6-X[k][k])))continue;let A=[...I,k];if(psd(A))rec(A,k+1)}}
 rec([],0);return{counts,types,basis}
}
console.log({norms,golden:exactE6(Y,U),half:halfTax(X,W)});
const G=R.map(v=>R.map(w=>dot(v,w,C)));
if(G.some((row,i)=>row.some((x,j)=>x!==(i===j?2:Math.abs(i-j)===1?-1:0))))throw Error("A7");
let kernel=[];for(let m=1;m<128;m++){if(R[0].every((_,i)=>R.reduce((s,r,j)=>s+r[i]*((m>>j)&1),0)%2===0))kernel.push(m)}
if(kernel.join()!=="85")throw Error("kernel");console.log({G,kernel});