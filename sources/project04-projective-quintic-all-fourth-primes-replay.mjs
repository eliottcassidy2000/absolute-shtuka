const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>((a%m)+m)%m;
const idx=(x,y,p,m)=>{if(y%p){let k=1;while(mod(k*y,m)!==1)k++;return mod(k*x,m);}let k=1;while(mod(k*x,m)!==1)k++;return m+mod(k*y,m)/p};
const g=[[0,3,6],[1,4,7],[2,5,8],[9,10,11]];
const supports=g.slice();for(let u=0;u<4;u++){let a=g.filter((b,i)=>i!==u);for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)supports.push(a.flatMap((row,t)=>row.filter((x,n)=>n!==[i,j,k][t])))}
function groups(H){const cells=Array.from({length:36},()=>Array.from({length:12},()=>[]));for(let y=0;y<=H;y++)for(let x=-H;x<=H;x++){if((y===0&&x!==1)||gcd(Math.abs(x),y)!==1)continue;const a=idx(x,y,2,4),b=idx(x,y,3,9),c=idx(x,y,5,5);cells[a*6+c][b].push([x,y]);}return cells}
function witness(cells,p){const inv=new Array(p).fill(1);for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i],p);for(let i=0;i<36;i++){let bins=cells[i].map(a=>new Set(a.map(([x,y])=>y%p?mod(x*inv[y%p],p):p)));for(let b of supports){let s=new Set();for(let j of b)for(let t of bins[j])s.add(t);if(s.size<=5)return [i,b,[...s].sort((a,b)=>a-b)]}}return null;}
function menu(p){
let seed=31+p;const rng=n=>{seed^=seed<<13; seed^=seed>>>17;seed^=seed<<5; return (seed>>>0)%n;};
const rows=groups(60), m=Array.from({length:36},()=>[]);
const inv=Array(p).fill(1);for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i],p);const tag=([x,y])=>y%p?mod(x*inv[y%p],p):p;
for(let u=0;u<36;u++){if(p===7&&({"12":[[-30,43],[-10,43],[30,53],[50,21],[-10,11],[-10,31],[-50,53],[10,59],[30,59],[-10,51],[50,59],[50,47],[50,27],[30,43],[-30,23],[-50,49],[-50,39],[-30,59],[50,49],[-10,57],[30,23],[-50,23],[-10,23],[50,41],[-10,27]],"35":[[21,50],[-9,50],[-9,10],[-57,50],[17,50],[-29,50],[59,30],[-59,50],[-23,50],[-7,50],[53,30],[41,30],[1,10],[49,50],[-17,30],[49,30],[-47,50],[-13,50],[-43,50],[43,30],[37,30],[53,50],[3,50],[9,50],[1,50]]})[u]){m[u]=({"12":[[-30,43],[-10,43],[30,53],[50,21],[-10,11],[-10,31],[-50,53],[10,59],[30,59],[-10,51],[50,59],[50,47],[50,27],[30,43],[-30,23],[-50,49],[-50,39],[-30,59],[50,49],[-10,57],[30,23],[-50,23],[-10,23],[50,41],[-10,27]],"35":[[21,50],[-9,50],[-9,10],[-57,50],[17,50],[-29,50],[59,30],[-59,50],[-23,50],[-7,50],[53,30],[41,30],[1,10],[49,50],[-17,30],[49,30],[-47,50],[-13,50],[-43,50],[43,30],[37,30],[53,50],[3,50],[9,50],[1,50]]})[u];continue;}
 const c=rows[u].map(a=>a.map(v=>[v,tag(v)]));
 let opt=g.map(b=>b.flatMap(i=>c[i].map(a=>[i,a[0],a[1]])));
 let chosen=null;
 for(let rep=0;rep<4000&&!chosen;rep++){
 const list=[];
 for(let b of opt){
  let seen=new Set(), got=[]; let v=b.slice();for(let j=v.length-1;j>0;j--){let k=rng(j+1);[v[j],v[k]]=[v[k],v[j]];}
  for(let x of v){if(seen.has(x[2]))continue;seen.add(x[2]);got.push(x);if(got.length===6)break;}list.push(...got);
 }
 let bins=Array.from({length:12},()=>[]);for(let x of list)bins[x[0]].push(x[2]);
 if(supports.every(s=>new Set(s.flatMap(i=>bins[i])).size>=6))chosen=list;
 }
 if(!chosen)return [p,u];
 m[u]=chosen.map(x=>x[1]);}
return [p,m];}

const primes=[];for(let p=7;p<=354;p++)if(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>!(p%d)))primes.push(p);
for(const p of primes){
 const bank=menu(p)[1]; if(!Array.isArray(bank)) throw Error("construction failed at "+p);
 const all=bank.flat();
 if(all.length!==(p===7?866:864)||new Set(all.map(a=>a.join())).size!==all.length)throw Error("bad global count");
 for(let i=0;i<36;i++){const bins=Array.from({length:12},()=>[]);
 for(const [x,y] of bank[i]){
  if(Math.max(Math.abs(x),Math.abs(y))>60||gcd(Math.abs(x),Math.abs(y))!==1||(idx(x,y,2,4)*6+idx(x,y,5,5))!==i)throw Error("bad primitive address");
  bins[idx(x,y,3,9)].push(idx(x,y,p,p));}
 if(!supports.every(s=>new Set(s.flatMap(j=>bins[j])).size>=6))throw Error("bad witness at "+p+","+i);
 }
}
console.log("Verified",primes.length,"prime menus at height 60.");
const C=[0,1,2,3,4,5,6],pairs=[];for(let a of C)for(let b of C)if(a<b)pairs.push([a,b]);
function gen(o,k,mn){const a=C.filter(i=>i!==o), bins=Array(a.length).fill(0),out=new Set();function f(i,used){if(i===6){let m=0;for(let j=0;j<pairs.length;j++){let [x,y]=pairs[j];if(x===o||y===o||bins[a.indexOf(x)]===bins[a.indexOf(y)])m|=1<<j;}let n=0,q=m;while(q){q&=q-1;n++;}if(n<=mn)out.add(m);return;}
if(a[i]===0&&o!==0){bins[i]=0;f(i+1,1);return;}
for(let j=(o===0?0:1);j<Math.min(k,used+1);j++){bins[i]=j;f(i+1,Math.max(used,j+1));}}
f(0,0);return [...out];}
const Oa=gen(0,2,13),b=gen(0,3,10),c=gen(1,3,11),d=gen(2,3,11);
let n=0;for(let x of Oa)for(let y of b)for(let z of c){if(x&y&z)continue;let t=(x&y)|(x&z)|(y&z);for(let w of d)if(!(t&w))n++;}if(n||[Oa.length,b.length,c.length,d.length].join()!=="25,75,10,10")throw Error("abstract 7-color check failed"); console.log("Verified lower bound on each of the two exceptional cells.");

for (const i of [12,35]){
 const b=groups(60)[i];if(new Set(b.flat().map(([x,y])=>idx(x,y,7,7))).size!==7||!g.some(t=>t.some(j=>b[j].length===0)))throw Error("missing exceptional-cell hypotheses");
}
