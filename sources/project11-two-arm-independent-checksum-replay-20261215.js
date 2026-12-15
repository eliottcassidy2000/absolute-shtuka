// Companion to https://github.com/eliottcassidy2000/math/commit/ec44a8e8283f48b591290bb81a3f2e73812dcb53
// Node.js; bounded exhaustive replays for the two-arm checksum and zero seams.
const assert = require('node:assert/strict');
const xor = a=>a.reduce((x,y)=>x^y,0);
function inv(a) {
  assert.equal(a[0],1);
  const b=[1];
  for(let j=1;j<a.length;j++){
    let s=0;
    for(let i=1;i<=j;i++)s^=a[i]&b[j-i];
    b.push(s);
  }
  return b;
}
function mul(a,b){return a.map((_,i)=>{let z=0;for(let j=0;j<=i;j++)z^=a[j]&b[i-j];return z;});}
let balls=0, codes=0;
for(let n=2;n<=11;n++)for(let mode=0;mode<3;mode++){
  const u=Array.from({length:n+1},(_,i)=>+(i===0||(mode>0&&i%3===mode-1)));
  const v=Array.from({length:n+1},(_,i)=>+(i===0||(mode>0&&i%4===mode)));
  const seen=new Set();
  for(let m=0;m<2**(n-1);m++){
    const p=[1,...Array.from({length:n-1},(_,i)=>(m>>i)&1),1];
    let l=mul(inv(p),u),r=mul(inv([...p].reverse()),v);
    let c=[...l,...r,xor(l)], bits=c.reduce((x,y,i)=>x+(y<<i),0);
    for(let j=-1;j<c.length;j++){
      let id=j<0?bits:bits^(1<<j);
      assert(!seen.has(id));seen.add(id);balls++;
    }
    codes++;
  }
}

console.log({codes,balls});

{
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const rv=(x,n)=>{let y=0;for(let i=0;i<=n;i++)y=(y<<1)|((x>>i)&1);return y;};
const inv=(x,n)=>{let b=1;for(let j=1;j<=n;j++)if(pc(b & (rv(x,n) >>> (n-j)))&1)b|=1<<j;return b;};
const results=[];
for(let n=2;n<=15;n++){
 let E=new Set(),ro=1<<n;
 for(let p=ro+1;p<2*ro;p+=2){
  let L=inv(p,n),R=inv(rv(p,n),n);
  for(let i=1;i<n;i++){
   let q=inv(L^(1<<i),n);if(!(q&ro)||q<=p)continue;
   let dx=R^inv(rv(q,n),n);if(pc(dx)==1)E.add(i+':'+(31-Math.clz32(dx)));
  }
 }
 let adj=Array.from({length:2*n+2},()=>[]);
 for(let e of E){let [i,j]=e.split(':').map(Number);j+=n+1;adj[i].push(j);adj[j].push(i);}
 let seen=new Set(),counts=[],cost=0;
 for(let i=0;i<=n;i++)if(!seen.has(i)&&adj[i].length){
   let q=[i],l=0,r=0;seen.add(i);for(let k=0;k<q.length;k++){if(q[k]<=n)l++;else r++;for(let j of adj[q[k]])if(!seen.has(j)){q.push(j);seen.add(j);}}counts.push([l,r]);cost+=Math.min(l,r);
 }
 results.push([n,E.size,cost,counts,[...E].sort()]);
}assert.deepEqual(results[12][4], ['2:8','4:4','6:8','8:2','8:6']); assert.equal(results[12][2],3); console.log(results.map(([n,e,c])=>[n,e,c]));
}
