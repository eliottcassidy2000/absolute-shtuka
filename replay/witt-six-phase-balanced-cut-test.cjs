function evaluate(p=7){
 const m=x=>((x%p)+p)%p, M=p*p, N=p*(p-1), pow=(a,k,M)=>{let b=1;while(k--)b=b*a%M;return b;};
 let g=2;while(new Set(Array.from({length:p-1},(_,i)=>pow(g,i,p))).size<p-1)g++;
 const inv=a=>Array.from({length:p},(_,i)=>i).find(i=>m(i*a)===1);
 const V=()=>new Array(p).fill(0), add=(a,b)=>a.map((x,i)=>m(x+b[i])), mul=(a,b)=>{const z=new Array(2*p-1).fill(0);for(let i=0;i<p;i++)for(let j=0;j<p;j++)z[i+j]+=a[i]*b[j];for(let i=z.length-1;i>=p;i--){z[i-p]+=z[i];z[i-p+1]+=z[i];}return z.slice(0,p).map(m);};
 const shift=(v,j)=>{const u=V();u[0]=m(j);u[1]=1;return v.slice().reverse().reduce((a,c)=>{const b=mul(a,u);b[0]=m(b[0]+c);return b;},V());};
 const bin=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a);};
 const P=V().map((_,i)=>i?m(bin(p,i)/p):0);
 function eqFor(s,L){
  const weights=[m(s[1]-s[2]),m(s[2]-s[0]),m(s[0]-s[1])];
  const T=v=>s.map((j,i)=>shift(v,-j).map(v=>m(v*weights[i]))).reduce(add,V());
  const C=m(s.reduce((a,j,i)=>a+weights[i]*(pow(m(1+L*j),p,M)-1-L*j)/p,0));
  let Q=V();for (const [i,j] of s.entries())for(let k=0;k<j;k++)Q=add(Q,shift(P,k-j).map(v=>m(-L*weights[i]*v)));
  Q[0]=m(Q[0]+C);
  const Y=V();Y[1]=1;
  const es=Array.from({length:p},(_,i)=>{const z=V();z[i]=1;return T(z)});
  return Q.map((q,i)=>[...es.map(e=>mul(Y,e)[i]),...es.map(e=>e[i]),q]);
 }
 function solve(rows){let d=0;for(let j=0;j<2*p;j++){
  let k=rows.findIndex((r,i)=>i>=d&&r[j]);if(k<0)continue;
  [rows[d],rows[k]]=[rows[k],rows[d]];rows[d]=rows[d].map(x=>m(x*inv(rows[d][j])));
  for(let k=d+1;k<rows.length;k++)if(rows[k][j]){const a=rows[k][j];rows[k]=rows[k].map((x,l)=>m(x-a*rows[d][l]));}
  d++;
 }
 return [d,rows.slice(d).every(x=>x[2*p]===0)];
 }
 const result=[];
 for(let L=1;L<p-1;L++){
   const mk=[];
   for(let j=0;j<p;j++)if(m(1+L*j)){
    let i=0;while(i%p!==j||pow(g,i,p)!==m(1+L*j))i++;
    mk.push([i,j]);
   }
   mk.sort((a,b)=>a[0]-b[0]);
   const matches=[];
   for(let i=0;i<mk.length/2;i++){
    const j=Array.from({length:mk.length},(_,k)=>mk[(i+k)%mk.length][1]),l=j.slice(0,3),r=j.slice(3);
    matches.push({l,r,sums:[m(l.reduce((a,b)=>a+b)),m(r.reduce((a,b)=>a+b))],answer:solve([...eqFor(l,L),...eqFor(r,L)])});
   }
   result.push({L,mk,matches});
 }
 return result;
}
const R=evaluate();const all=R.flatMap(r=>r.matches);if(all.length!==15||all.some(x=>x.answer[1])||all.filter(x=>x.answer[0]===8).length!==5)throw Error("six-mark split census");console.log(R);