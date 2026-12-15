// F4* is cyclic of order 3; each F2-line has one nonzero element.
const mod=x=>(x%3+3)%3;
const families=[[[0,1],[1,2],[2,0]],[[0,1],[0,2],[3,0],[1,2],[1,3],[2,3]]];
let cases=0;
for(const ed of families){const n=ed===families[0]?3:4;
for(let j=0;j<3**ed.length;j++){
const gain=ed.map((_,i)=>Math.floor(j/3**i)%3),g=[0];while(g.filter(x=>x!==undefined).length<n){for(let i=0;i<ed.length;i++){const [v,w]=ed[i];if(g[v]!==undefined&&g[w]===undefined)g[w]=mod(g[v]+gain[i])}}
const h=ed.map(([v,w],i)=>mod(g[v]+gain[i]-g[w]));
for(const F of [false,true]){
const predicted=h.every(x=>!x)&&(!F||g.every(x=>!x));let actual=false;
for(let m=0;m<3**n;m++){const k=Array.from({length:n},(_,i)=>Math.floor(m/3**i)%3);if((!F||k.every(x=>!x))&&ed.every(([v,w],i)=>k[w]===mod(k[v]+gain[i])))actual=true}
if(actual!==predicted)throw Error("rank mismatch");cases++;
}
}}
console.log({cases});