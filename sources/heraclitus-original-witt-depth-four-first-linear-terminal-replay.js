// Exact finite pole-rank cross-check of the all-prime analytic bound.
// https://github.com/eliottcassidy2000/absolute-shtuka/blob/02e273f960daeb8b63e9119e9465ce58ddf609ae/sources/heraclitus-witt-depth-four-first-linear-terminal-weight.md

function run(p,cap){
 const h=p**3,P=p*p,mod=x=>(x%p+p)%p,I=Array(p).fill(0);
 for(let i=1;i<p;i++)for(let k=1;k<p;k++)if(i*k%p===1){I[i]=k;break;}
 const bi=(n,k)=>{let v=1;for(let j=1;j<=k;j++)v=v*(n+1-j)/j;return v;};
 function col(a,b,c,f){
  const result=[],w=2*a+p*b+3*P*f;
  const add=(j,a,b,c,f,z)=>{z=mod(z);if(a<0&&z)result.push([w+j*P,[a,b,c,f].join(","),z]);};
  for(let j=1;j<p;j++)add(j,a-j*P,b,c+p-j,f+j,-I[j]);
  const q=Math.floor((b+P)/(2*p)),r=(b+P)%(2*p);
  for(let j=0;j<=q;j++)add(j,a-2*h+(q-j)*P,r,c+q-j,f+p+j,I[2]*4**q*(-1)**j*bi(q,j));
  return {abc:[a,b,c,f],w,result};
 }
 let checked=0;const accepted=[];
 for(let d=0;d<=cap;d++){
  const L=[];
  for(let f=0;2*P*f<=d;f++)for(let c=0;P*c+2*P*f<=d;c++)for(let b=0;b<2*p&&p*b+P*c+2*P*f<=d;b++)L.push(col(d-p*b-P*c-2*P*f,b,c,f));
  L.sort((x,y)=>y.w-x.w);
  for(let i=0;i<L.length;){const w=L[i].w;let j=i;while(j<L.length&&L[j].w===w)j++;checked++;
   let bank=new Map,good=0,wit;
   for(let k=0;k<j;k++){
    const R=new Map,T=new Map([[k,1]]);
    const add=(U,key,v)=>{let z=mod((U.get(key)||0)+v);if(z)U.set(key,z);else U.delete(key);};
    for(const [s,key,v] of L[k].result)if(s<w+h)add(R,key,v);
    while(R.size){
     let key=[...R.keys()].reduce((a,b)=>a<b?a:b),v=R.get(key);
     if(!bank.has(key)){bank.set(key,[R,T]);break;}
     const [B,C]=bank.get(key),u=mod(-v*I[B.get(key)]);
     for(const [l,x] of B)add(R,l,u*x);for(const [l,x] of C)add(T,l,u*x);
    }
    if(!R.size&&k>=i){good++;if(!wit)wit=[...T].map(([l,x])=>[L[l].abc,x]);}
   }
   if(good)accepted.push({d,w,good,wit});
   i=j;
  }
  if(accepted.length)return {p,d,checked,accepted};
 }
 return {p,checked,accepted};
}

const cases=[[3,54,908,[81,108]],[5,250,11647,[375,500]],[7,686,63450,[1029,1372]]];
for(const [p,d,checked,want] of cases){
 const r=run(p,d);
 if(r.d!==d||r.checked!==checked||String(r.accepted.map(x=>x.w).sort((a,b)=>a-b))!==String(want)||r.accepted.some(x=>x.good!==1))throw Error(JSON.stringify(r));
 console.log(r);
}
