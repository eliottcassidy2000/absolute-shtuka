function solve(k, determinant) {
const P=(l)=> l===0?[[]]:P(l-1).flatMap(t=>Array.from({length:l===1?3:2},(_,j)=>[...t,j]));
const states=[];for(let a=0;a<=k;a++)for(let d=0;d<=k-a;d++)for(const t of P(d)){if(determinant===undefined||2*a+d===determinant)states.push([a,t])};
const qq=P(k);const pn=qq.map(q=>{
 const M=Array(k+1).fill(0n);states.forEach(([a,t],i)=>{let d=0;while(d<t.length&&q[d]===t[d])d++;M[a+d]|=1n<<BigInt(i)});return M;});
const memo=new Map(), all=(1n<<BigInt(states.length))-1n;
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function can(A,B,depth){
 const S=A|B;if(!(S&(S-1n)))return true;if(depth===0)return false;
 if(pop(S)+pop(A)*k*depth>(k+1)**depth)return false;
 const key=[A.toString(36),B.toString(36),depth].join(":");if(memo.has(key))return memo.get(key);
 for(const masks of pn){
  const r=masks.map(m=>[A&m,(B&m)|(A&~m)]).filter(([a,b])=>a||b);
  if(r.some(([a,b])=>a===A&&b===B))continue;
  r.sort((a,b)=>pop(b[0]|b[1])-pop(a[0]|a[1]));
  if(r.every(([a,b])=>can(a,b,depth-1))){memo.set(key,true);return true;}
 }
 memo.set(key,false);return false;
}
for(let i=0;i<=3*(k+2);i++)if(can(all,0n,i))return {k,count:states.length,cost:i,memo:memo.size};
}
for(let j=0;j<=8;j++)console.log({det:j,...solve(4,j)});