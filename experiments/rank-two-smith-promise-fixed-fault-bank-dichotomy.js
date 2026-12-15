function paths(q,D){let P=[[]];for(let j=0;j<D;j++)P=P.flatMap(a=>Array.from({length:q+(j===0)},(_,i)=>[...a,i]));return P}
function lcp(x,y){let l=0;while(l<x.length&&l<y.length&&x[l]===y[l])l++;return l}
let banks=0,pairs=0;
for(const [q,k] of [[2,1],[2,2],[2,3],[3,2],[4,2]]) {
const T=[];for(let a=0;a<=k;a++)for(let d=0;d<=k-a;d++)T.push([a,d]);
for(let m=1;m<1<<T.length;m++){
 const S=T.filter((_,i)=>m>>i&1),D=Math.max(...S.map(([a,d])=>d));
 const hold=S.some(([a,d])=>d===D&&S.some(([b,e])=>a===b&&e===D-1));
 const C=S.flatMap(([a,d])=>paths(q,d).map(t=>[a,t]));
 const Q=paths(q,D),R=C.map(([a,t])=>Q.map(s=>a+lcp(s,t)));
 for(let delta=1;delta<=5;delta++){
 const weights=Q.map(t=>C.length===1?0:D===0||hold?delta:(t.at(-1)===0?Math.floor(delta/2):Math.ceil(delta/2)));
 const parentSize=D===1?q+1:q;
 const local=parentSize*Math.ceil(delta/2)-(delta%2);
 const expected=C.length===1?0:D===0?delta:hold?Q.length*delta:(D===1?1:paths(q,D-1).length)*local;
 if(weights.reduce((s,x)=>s+x,0)!==expected)throw Error("wrong bank size");
 for(let i=0;i<R.length;i++)for(let j=0;j<i;j++){
 const gap=weights.reduce((s,w,z)=>s+w*(R[i][z]!==R[j][z]),0);if(gap<delta)throw Error(JSON.stringify({q,k,S,delta,i,j,gap}));pairs++;
 }
 banks++;
 }
}
}
console.log({banks,pairs});