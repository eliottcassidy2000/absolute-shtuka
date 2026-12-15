const mod=(x,m)=>((x%m)+m)%m, V=(...v)=>Array.from({length:5},(_,i)=>v[i]||0), add=(x,y,m=25)=>x.map((v,i)=>mod(v+y[i],m)), mul=(x,y,m=25)=>{
 const a=Array(9).fill(0);for(let i=0;i<5;i++)for(let j=0;j<5;j++)a[i+j]+=x[i]*y[j];for(let i=8;i>=5;i--){a[i-5]+=a[i];a[i-4]+=a[i];}return a.slice(0,5).map(x=>mod(x,m));
}, scale=(a,c,m=25)=>a.map(x=>mod(c*x,m)),
 ev=(a,x,m=25)=>a.slice().reverse().reduce((b,c)=>add(mul(b,x,m),V(c),m),V()),
 eq=(a,b)=>a.every((x,i)=>x===b[i]),
 tr=a=>{let s=V();for(let j=0;j<5;j++)s=add(s,ev(a,V(j,1),5),5);return s;};

const sy=add(V(1,1),scale(V(0,1,2,2,1),5));const Y=V(0,1), S=[Y,sy,ev(sy,sy),ev(sy,ev(sy,sy))];
const data=[[2,18,2],[3,24,3]].map(([j,wj,j0])=>{
 const xa=mod(wj-1-j0*(7-1),25)/5;
 const ya=add(add(S[j],scale(S[1],-j0)),scale(Y,j0-1)).map(q=>q/5);
 return {j,wj,j0,xa,ya};
});
function compute(v,A){
 const rhs=data.map(({j,wj,j0,xa,ya})=>{
  const a=add(add(scale(ev(A,V(j,1),5),wj,5),scale(ev(A,V(1,1),5),-2*j0,5),5),scale(A,j0-1,5),5);
  const b=add(add(ev(v,V(j,1),5),scale(ev(v,V(1,1),5),-j0,5),5),scale(v,j0-1,5),5);
  return add(add(a,scale(b,-1,5),5),add(V(xa),scale(ya,-1,5),5),5);
 });return [...rhs[0],...rhs[1],...add(scale(rhs[1],2,5),scale(rhs[0],-3,5),5),...add(rhs[1],scale(rhs[0],-2,5),5)];
}
function lin(out){let zero=V(),Z=compute(zero,zero);let A=Array.from({length:10},(_,i)=>{
   const e=V();e[i%5]=1;return compute(i<5?e:zero,i<5?zero:e).map((x,j)=>mod(x-Z[j],5));
 });let M=out.map(i=>[...A.map(c=>c[i]),mod(-Z[i],5)]);let k=0,piv=[];
 for(let c=0;c<10;c++){let r=M.findIndex((row,j)=>j>=k&&row[c]);if(r<0)continue;
 [M[k],M[r]]=[M[r],M[k]];let h=[0,1,3,2,4][M[k][c]];M[k]=M[k].map(x=>mod(h*x,5));
 for(let j=0;j<M.length;j++)if(j!==k){let h=M[j][c];M[j]=M[j].map((x,i)=>mod(x-h*M[k][i],5))}
 piv.push(c);k++;}
 const z=M.slice(k).filter(r=>r[10]);if(z.length)return {k,obstructions:z.length,M};
 let sol=Array(10).fill(0);piv.forEach((c,j)=>sol[c]=M[j][10]);return {k,sol,M};
}

const dataOnly=(n)=>Array.from({length:5},(_,i)=>5*n+i);
const rs=[0,1,2,3].map(n=>lin(dataOnly(n)));
const qd=lin([...dataOnly(0),...dataOnly(1)]);
if(rs.some(r=>r.k!==4||!r.sol)||qd.k!==6||qd.obstructions!==1)throw Error("face / quad");
const d=P=>add(ev(P,V(1,1),5),scale(P,-1,5),5);
const a=add(data[0].ya,V(-data[0].xa),5),b=add(data[1].ya,V(-data[1].xa),5);
const T=add(add(a,scale(d(a),2,5),5),scale(d(d(a)),4,5),5);
const Q=add(scale(b,2,5),scale(d(b),3,5),5),obs=add(Q,scale(T,-1,5),5);
if(!eq(obs,V(1,0,3)))throw Error("mixed obstruction");
console.log({data,faces:rs.map(r=>[r.k,5**(10-r.k),r.sol]),quad:qd,obs});
{
const mod=(x,m)=>((x%m)+m)%m, V=(...v)=>Array.from({length:5},(_,i)=>v[i]||0), add=(x,y,m=25)=>x.map((v,i)=>mod(v+y[i],m)), mul=(x,y,m=25)=>{
 const a=Array(9).fill(0);for(let i=0;i<5;i++)for(let j=0;j<5;j++)a[i+j]+=x[i]*y[j];for(let i=8;i>=5;i--){a[i-5]+=a[i];a[i-4]+=a[i];}return a.slice(0,5).map(x=>mod(x,m));
}, scale=(a,c,m=25)=>a.map(x=>mod(c*x,m)),
 ev=(a,x,m=25)=>a.slice().reverse().reduce((b,c)=>add(mul(b,x,m),V(c),m),V()),
 eq=(a,b)=>a.every((x,i)=>x===b[i]),
 tr=a=>{let s=V();for(let j=0;j<5;j++)s=add(s,ev(a,V(j,1),5),5);return s;};


function evalK(k,j=0,t0=0,face=[0,1,2]){
const M=5**k,Y=V(0,1);Y[j]+=5*t0;
let w=2;for(let d=5;d<M;d*=5){for(let h=0;h<5;h++)if(((w+h*d)**2+1)%(5*d)===0){w+=h*d;break;}}
let S=V(1,1);for(let i=1;i<k;i++){let a=V(1);for(let j=0;j<5;j++)a=mul(a,S,M);a=add(a,scale(add(S,V(1),M),-1,M),M);S=add(S,a,M);}

const Ss=[V(0,1),S,ev(S,S,M),ev(S,ev(S,S,M),M)], ws=[1,w,-w,-1];
const [a,b,c]=face;
const y=Ss.map(s=>ev(Y,s,M)),D=add(y[b],scale(y[a],-1,M),M);
let inv0=1;while(((b-a)*inv0)%M!==1)inv0++;
const t=add(V(1),scale(D,-inv0,M),M);let inv=V(1),cc=V(1);for(let i=1;i<k;i++){cc=mul(cc,t,M);inv=add(inv,cc,M);}
const r=mul(add(y[c],scale(y[a],-1,M),M),scale(inv,inv0,M),M);
const A=Array.from({length:5},(_,i)=>{let v=V();v[i]=1;let vv=Ss.map((s,i)=>scale(ev(v,s,M),ws[i],M));
 return add(add(vv[c],scale(vv[a],-1,M),M),scale(mul(r,add(vv[b],scale(vv[a],-1,M),M),M),-1,M),M);});
function det(mask=0){if(mask===31)return 1n;let d=0n,j=0;const row=mask.toString(2).replace(/0/g,'').length;for(let i=0;i<5;i++)if(!(mask>>i&1)){d+=BigInt(A[i][row]*(j++%2?-1:1))*det(mask|(1<<i));}return d;}
return {k,w,A,det:Number((det()%BigInt(M)+BigInt(M))%BigInt(M))};
}



const faces=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]], C=[4,4,3,1];
for(const [i,face] of faces.entries()){
 const a=[0,1,2].map(t=>evalK(3,3,t,face).det);
 if(a.some((x,t)=>x!==25*((C[i]*t)%5)))throw Error("not simple at first digit");
 let t=0,p=1;const digits=[];
 for(let k=3;k<=8;k++){
  let good=[];for(let h=0;h<5;h++)if(evalK(k,3,t+h*p,face).det===0)good.push(h);
  if(good.length!==1)throw Error("lift not unique");t+=good[0]*p;p*=5;digits.push(t);
 }
 console.log({face,det125:a,tLevels:digits});
}

}
