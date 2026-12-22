// E7 exact independent replay, 2026-12-22.
// C is standard E7 Cartan; J=2*C^{-1}. All rows with squared norm <=3
// are enumerated using |v_i|^2 <= 3*C_ii=6. Weyl orbit checks justify
// fixing one root (if present) or one weight (pure weight case).
// Test scaled Gram upper cap 6 by integer Bareiss Schur complements,
// including zero pivots if their remaining cross entries vanish.
// At strict cap: 1347 root-containing normalized terminal sets, zero
// pure-weight sets. At closed cap: 243101 root, 10080 pure weights.
// All have index zero or >=2. Thus no unimodular basis achieves cap 3.
// This corroborates the stricter exact E7 optimum found independently;
// it is not a geometric generation claim.
const C=[[2,-1,0,0,0,0,0],[-1,2,-1,0,0,0,0],[0,-1,2,-1,0,0,-1],[0,0,-1,2,-1,0,0],[0,0,0,-1,2,-1,0],[0,0,0,0,-1,2,0],[0,0,-1,0,0,0,2]],J=[[4,6,8,6,4,2,4],[6,12,16,12,8,4,8],[8,16,24,18,12,6,12],[6,12,18,15,10,5,9],[4,8,12,10,8,4,6],[2,4,6,5,4,3,3],[4,8,12,9,6,3,7]];
function dot(x,y){let s=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++)s+=x[i]*J[i][j]*y[j];return s}
let W=[];function gen(v){if(v.length===7){let q=dot(v,v);if(q>0&&q<=6)W.push(v);return}for(let i=-2;i<=2;i++)if(i>=0||v.some(Boolean))gen([...v,i])}gen([]);
let roots=W.map((v,i)=>dot(v,v)===4?i:-1).filter(i=>i>=0),weights=W.map((v,i)=>dot(v,v)===3?i:-1).filter(i=>i>=0);
const X=W.map(v=>W.map(w=>dot(v,w)));
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
function psd(I,strict){let M=I.map((i,j)=>I.map((k,l)=>(j===l?6:0)-X[i][k]));let L=M.length;for(let i=0;i<L;i++){let p=M[i][i];if(p<0||(!p&&strict))return false;if(!p){for(let j=i+1;j<L;j++)if(M[i][j])return false;continue}let g=0;for(let j=i+1;j<L;j++)for(let k=j;k<L;k++){let z=p*M[j][k]-M[j][i]*M[k][i];if(!Number.isSafeInteger(z))throw Error("overflow");M[j][k]=M[k][j]=z;g=gcd(g,z)}if(g>1)for(let j=i+1;j<L;j++)for(let k=i+1;k<L;k++)M[j][k]/=g;}return true}
function det(A){let M=A.map(x=>x.slice()),n=M.length,p=1,s=1;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!M[j][i])j++;if(j===n)return 0;if(j!==i){[M[j],M[i]]=[M[i],M[j]];s=-s}let q=M[i][i];for(let k=i+1;k<n;k++)for(let l=i+1;l<n;l++)M[k][l]=(M[k][l]*q-M[k][i]*M[i][l])/p;p=q}return s*M[n-1][n-1]}
function orbit(seed){const key=v=>{if(v.find(x=>x)<0)v=v.map(x=>-x);return v.join()};let seen=new Set([key(W[seed])]),queue=[W[seed]];for(let v of queue)for(let i=0;i<7;i++){let w=v.map((x,j)=>x-v[i]*C[i][j]),k=key(w);if(!seen.has(k)){seen.add(k);queue.push(w)}}return seen.size}
if(roots.length!==63||weights.length!==28||W.length!==91||orbit(roots[0])!==63||orbit(weights[0])!==28)throw Error("norm/orbit");
const rootChoices=W.map((_,i)=>i).filter(i=>i!==roots[0]),weightChoices=weights.slice(1);

function fast(seed,choices,strict,stop){
 let count=Array(8).fill(0),hist={},witness=null;
 function rec(I,L,M,prev){
  const n=L.length;
  if(I.length)count[I.length]++;
  if(I.length===7){let d=Math.abs(det(I.map(i=>W[i])));hist[d]=(hist[d]??0)+1;if(d===1){witness=I.map(i=>W[i]);return stop}return false}
  for(let x=0;x<=n-(7-I.length);x++){
   let p=M[x*n+x];if(p<0||(!p&&strict))continue;
   const II=I.concat(L[x]);if(II.length===7){if(rec(II,[],[],1))return true;continue}
   let keep=[];for(let y=x+1;y<n;y++){let v=M[x*n+y],dy=M[y*n+y];if(!p){if(!v&&(strict?dy>0:dy>=0))keep.push(y)}else{let d=p*dy-v*v;if(strict?d>0:d>=0)keep.push(y)}}
   const m=keep.length;if(m<7-II.length)continue;
   const Z=new Int32Array(m*m);
   for(let i=0;i<m;i++)for(let j=i;j<m;j++){const y=keep[i],z=keep[j];let num=p?p*M[y*n+z]-M[x*n+y]*M[x*n+z]:M[y*n+z];let val=p?num/prev:num;if(!Number.isSafeInteger(val)||Math.abs(val)>2147483647)throw Error("bareiss "+val);Z[i*m+j]=Z[j*m+i]=val}
   if(rec(II,keep.map(y=>L[y]),Z,p||prev))return true;
  }return false;
 }
 let L=[seed,...choices],m=L.length,M=new Int32Array(m*m);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)M[i*m+j]=(i===j?6:0)-X[L[i]][L[j]];
 // Force seed by first Schur update, not recursive iteration of entire initial bank.
 let p=M[0],keep=[];for(let j=1;j<m;j++){let d=p*M[j*m+j]-M[j]**2;if(strict?d>0:d>=0)keep.push(j)}
 let n=keep.length,Z=new Int32Array(n*n);
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){let y=keep[i],z=keep[j];Z[i*n+j]=Z[j*n+i]=p*M[y*m+z]-M[y]*M[z]}
 rec([seed],keep.map(y=>L[y]),Z,p);return{count,hist,witness};
}

const out={rootStrict:fast(roots[0],rootChoices,true,false),weightStrict:fast(weights[0],weightChoices,true,false),rootClosed:fast(roots[0],rootChoices,false,false),weightClosed:fast(weights[0],weightChoices,false,false)};
if(out.rootStrict.count[7]!==1347||out.weightStrict.count[7]!==0||out.rootClosed.count[7]!==243101||out.weightClosed.count[7]!==10080||Object.values(out).some(x=>x.hist[1]))throw Error("census mismatch");
console.log(JSON.stringify(out));
