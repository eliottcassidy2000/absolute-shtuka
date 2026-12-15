function val(x,p,n){let k=0;while(k<n&&x%p===0){x/=p;k++;}return k;}
function smith(M,p,n){
 const q=p**n, m=x=>((x%q)+q)%q, A=M.map(r=>r.map(m)), d=A.length,e=A[0].length,b=[];
 for(let r=0;r<Math.min(d,e);r++){
  let u=r,v=r,a=n;
  for(let i=r;i<d;i++)for(let j=r;j<e;j++){const k=val(A[i][j],p,n);if(k<a){u=i;v=j;a=k;}}
  if(a===n)break;
  [A[r],A[u]]=[A[u],A[r]];
  for(const row of A)[row[r],row[v]]=[row[v],row[r]];
  const w=p**a, q0=q/w, y=A[r][r]/w;
  let inv=1;while(y*inv%q0!==1)inv++;
  for(let i=r+1;i<d;i++){
   const f=m(A[i][r]/w*inv)%q0;
   for(let j=r+1;j<e;j++)A[i][j]=m(A[i][j]-f*A[r][j]);
   A[i][r]=0;
  }
  b.push(a);
 }
 return b;
}
let tests=0,choices=0;
function test(As,p,n){
 let N=As.length,d=As[0].length,q=p**n,D=N*d;
 const S=As.map(A=>{const a=smith(A,p,n);while(a.length<d)a.push(n);return a;});
 let expected=0;
 for(let k=0;k<d;k++){let t=S.map(a=>n-a[k]);expected+=t.reduce((a,b)=>a+b,0)-Math.min(...t);}
 const A=Array.from({length:D},()=>new Array(D).fill(0));
 for(let k=0;k<N;k++)for(let i=0;i<d;i++)for(let j=0;j<d;j++)A[((k+1)%N)*d+i][k*d+j]=As[k][i][j];
 let best=Infinity;
 for(let h=0;h<q**(N*d*d);h++){
  let j=h;for(let k=0;k<N;k++)for(let a=0;a<d;a++)for(let b=0;b<d;b++){A[k*d+a][k*d+b]=j%q;j=Math.floor(j/q);}
  const len=smith(A,p,n).reduce((a,v)=>a+n-v,0);best=Math.min(best,len);choices++;
 }
 if(best!==expected)throw Error(JSON.stringify({As,p,n,best,expected}));
 tests++;
}
for(let N=2;N<=5;N++)for(let k=0;k<3**N;k++){let c=k;test(Array.from({length:N},()=>{const d=c%3;c=Math.floor(c/3);return [[d===2?0:2**d]];}),2,2);}
for(const [A,B] of [
 [[[1,0],[0,0]],[[2,0],[0,2]]],
 [[[1,1],[2,0]],[[0,1],[0,2]]],
 [[[1,0],[0,1]],[[0,1],[0,2]]],
 [[[2,2],[0,0]],[[2,1],[0,0]]],
 [[[1,1],[1,3]],[[1,2],[2,1]]]
])test([A,B],2,2);
console.log({tests,choices});