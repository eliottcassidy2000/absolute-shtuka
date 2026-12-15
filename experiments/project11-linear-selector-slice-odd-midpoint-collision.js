const grid=(B)=>B.reduce((A,b)=>A.flatMap(a=>Array.from({length:2*b+1},(_,i)=>[...a,i-b])),[[]]);
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
let boxes=0, tests=0, frontCollide=0, frontSplit=0;
for(const n of [2,3])for(const coeff of grid(Array(n).fill(2)).filter(a=>a.some(x=>x)))for(const b of grid(Array(n).fill(1))){
const B=b.map(x=>x+2),A=grid(B).filter(x=>dot(x,coeff)===0),T=grid(B.map(i=>2*i)).filter(x=>x.some(Boolean)&&dot(x,coeff)===0);
const C=Math.max(0,...T.map(x=>Math.min(...x.map((v,i)=>v===0?Infinity:Math.floor(2*B[i]/Math.abs(v))))));
for(let m=1;m<=2*Math.max(...B)+1;m++){
const seen=new Set(A.map(a=>a.map(v=>(v%m+m)%m).join(","))), actual=seen.size<A.length;
const expect=m<C||m===C&&m%2===0||m===C&&T.some(w=>w.every((v,i)=>m*Math.abs(v)<=2*B[i])&&T.concat([Array(n).fill(0)]).some(t=>t.every((v,i)=>(v-m*w[i])%2===0&&Math.abs(v)+m*Math.abs(w[i])<=2*B[i])));
if(actual!==expect)throw Error(JSON.stringify({B,coeff,C,m,actual,expect}));
if(m===C&&m%2){if(actual)frontCollide++;else frontSplit++} tests++;
} boxes++;
}
console.log({boxes,tests,frontCollide,frontSplit});