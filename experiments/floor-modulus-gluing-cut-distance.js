const gcd=(a,b)=>b?gcd(b,a%b):a;
const pp=(m,n)=>{const z=[];for(let p=2;p<=m;p++)if(m%p===0){let q=1;while(m%p===0){m/=p;q*=p;z.push(q)}} return z};
let checks=0, mins=0;
for (const ms of [[2,3,6,4],[3,4,5,6],[8,4,6,9],[4,4,4],[6,10,15],[12,9,6]]) {
 const n=ms.length, es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j,gcd(ms[i],ms[j])]);
 const pw=[...new Set(ms.flatMap(pp))], L=ms.reduce((l,m)=>l*m/gcd(l,m),1);
 const sols=new Set(Array.from({length:L},(_,x)=>ms.map(m=>x%m).join()));
 const rows=[];function gen(a){if(a.length===n){rows.push([sols.has(a.join()),es.map(([i,j,g])=>(a[i]-a[j])%g!==0)]);return}for(let x=0;x<ms[a.length];x++)gen([...a,x])}gen([]);
 for(let b=0;b<1<<es.length;b++){
  let d=Infinity;for(const q of pw){const v=ms.map((m,i)=>m%q===0?i:-1).filter(i=>i>=0);for(let a=1;a<(1<<v.length)-1;a++){
   const S=new Set(v.filter((_,j)=>a>>j&1));d=Math.min(d,es.filter(([i,j],e)=>(b>>e&1)&&ms[i]%q===0&&ms[j]%q===0&&S.has(i)!==S.has(j)).length);
  }}
  let exact=Infinity;for(const [good,f] of rows){if(!good)exact=Math.min(exact,f.filter((diff,i)=>diff&&(b>>i&1)).length);checks++}
  if(exact!==d)throw Error(JSON.stringify({ms,b,exact,d}));mins++;
 }
}
console.log({checks,mins});