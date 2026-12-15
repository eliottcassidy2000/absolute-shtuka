function test(q,t0){
 const add=q===4?(x,y)=>x^y:(x,y)=>(x+y)%q;
 const neg=q===4?x=>x:x=>(q-x)%q;
 const sub=(x,y)=>add(x,neg(y));
 const mul=q===4?(x,y)=>{let a=0;while(y){if(y&1)a^=x;y>>=1;x<<=1;if(x&4)x^=7;}return a;}:(x,y)=>x*y%q;
 const inv=x=>Array.from({length:q},(_,i)=>i).find(i=>mul(x,i)===1);
 const pts=[];
 for(let t=2;t<q;t++)for(let k=1;k<q;k++)for(let b=0;b<q;b++)for(let d=0;d<q;d++){
  const x=[mul(mul(k,sub(1,t0)),inv(sub(1,t))),mul(mul(k,t0),inv(t)),k,b,add(b,d),add(b,mul(t,d))];
  pts.push({x,ok:t===t0&&d===0});
 }
 let best=Infinity, winning=0;
 for(let k=0;k<q**6;k++){
  let n=k,w=Array.from({length:6},()=>{const x=n%q;n=Math.floor(n/q);return x;});
  const dot=x=>x.reduce((a,v,i)=>add(a,mul(v,w[i])),0);
  let allow=new Uint8Array(q);for(const p of pts)if(p.ok)allow[dot(p.x)]=1;
  let bad=0;for(const p of pts)if(!p.ok)bad+=allow[dot(p.x)];
  if(bad<best){best=bad;winning=1;}else if(bad===best)winning++;
 }
 const t1=Array.from({length:q},(_,i)=>i).find(t=>t!==0&&t!==1&&t!==t0);
 let count=0;
 for(const {x,ok} of pts){
  const L=add(sub(x[1],x[0]),sub(sub(x[5],x[3]),mul(t1,sub(x[4],x[3]))));
  if(ok&&L)throw Error('true rejected');
  count+=!ok&&!L;
  const [u,v]=[sub(x[1],x[0]),sub(x[4],x[3])];
  const Q=q===4?add(add(mul(u,u),mul(u,v)),mul(2,mul(v,v))):sub(mul(u,u),mul(q===5?2:3,mul(v,v)));
  if((Q===0)!==ok)throw Error('quadratic');
 }
 const predicted=q*(q-1)*(q-4);
 if(best!==predicted||count!==best)throw Error('wrong extremum');
 return {q,t0,all:pts.length,genuine:pts.filter(x=>x.ok).length,best,winning};
}
console.log([test(4,2),test(4,3),test(5,2),test(5,3),test(5,4)]);