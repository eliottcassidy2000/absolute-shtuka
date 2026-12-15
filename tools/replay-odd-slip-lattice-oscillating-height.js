function norms(B){
 const table=new Map(), lim=Math.ceil(Math.sqrt(4*B/3));
 for(let u=-lim;u<=lim;u++)for(let v=-lim;v<=lim;v++){
  let n=u*u+u*v+v*v;if(n<=B&&!table.has(n))table.set(n,[u,v]);
 }return table;
}
function pair(n){
 const t=norms(n);for(const [k,x] of t)if(t.has(n-k))return [x,t.get(n-k)];
 throw Error("sum of two Eisenstein norms missing: "+n);
}
function squares(B){const t=new Map;for(let u=0;u*u<=B;u++)for(let v=0;u*u+v*v<=B;v++)if(!t.has(u*u+v*v))t.set(u*u+v*v,[u,v]);for(const [k,xy] of t)if(t.has(B-k))return [...xy,...t.get(B-k)];throw Error("four squares");}
const shift=(a,I,[u,v])=>{a[I[0]]+=2*u;a[I[1]]+=2*v;a[I[2]]-=2*(u+v);};
const triple=(a,x)=>a.map((z,i)=>z===x?i:-1).filter(i=>i>=0);
function make(m,t,override){
 const E=override??2**t,R=Math.sqrt(E/(2*m)), Y=BigInt(m)*BigInt(E)/8n;
 if(Number.isInteger(R)&&R%2===1)return {m,t,R,S:m*R,small:false,excess:0};
 let fl=Math.floor(Math.sqrt(Number(Y)));while(BigInt(fl)**2n>Y)fl--;while(BigInt(fl+1)**2n<=Y)fl++;
 let S=2*(fl-(BigInt(fl)**2n===Y?1:0)), U=S/m;
 const B=l=>BigInt(m-1)*BigInt(l)**2n+BigInt(S-(m-1)*l)**2n;
 const target=BigInt(E)/2n;
 let l=2*Math.ceil((U-1)/2)+1;while(B(l+2)<=target)l+=2;
 let A,Bb,small=false;
 if(B(l)<=target){
   A=Array(m).fill(l);A[m-1]=S-(m-1)*l;
   const [x,y]=pair(Number((target-B(l))/BigInt(m===4?4:8)));
   Bb=A.slice();shift(A,[0,1,2],x);if(m===4)shift(Bb,[0,1,2],y);else{shift(A,[3,4,5],y);Bb=A.slice();}
 }else{
   small=true;const h=2*Math.floor((U-1)/2)+1,r=(S-m*h)/2;
   A=Array.from({length:m},(_,i)=>i<r?h+2:h);Bb=A.slice();
   const v1=triple(A,h),v2=triple(A,h+2);
   const rem=target-A.reduce((z,x)=>z+BigInt(x)**2n,0n);
   if(m===4&&r===2){
     const vv=squares(Number(rem/4n));for(const [j,C] of [A,Bb].entries())for(const [k,I] of [v1,v2].entries()){const z=vv[2*j+k];C[I[0]]+=2*z;C[I[1]]-=2*z;}
   }else{
     const [x,y]=pair(Number(rem/BigInt(m===4?4:8)));
     if(m===4){const v=v1.length>=3?v1:v2;shift(A,v,x);shift(Bb,v,y);}
     else{const v=[v1,v2].flatMap(v=>Array.from({length:Math.floor(v.length/3)},(_,i)=>v.slice(3*i,3*i+3)));shift(A,v[0],x);shift(A,v[1],y);Bb=A.slice();}
   }
 }
 if(A.concat(Bb).some(x=>x<=0||x%2!==1))throw Error("magnitude parity");
 if(A.reduce((x,y)=>x+y,0)!==S||Bb.reduce((x,y)=>x+y,0)!==S)throw Error("shore sums");
 const X=[...A,...Bb.map(x=>-x)].map(BigInt);
 if(X.reduce((u,v)=>u+v*v,0n)!==BigInt(E))throw Error("energy");
 if(m===8&&X.reduce((u,v)=>u+v*v*v,0n))throw Error("cubic");
 return {m,t,R,S,small,excess:Math.max(...A,...Bb)-R};
}
let samples=[], cases=0, small=0;
for(const m of [4,8])for(let t=16;t<=49;t++){const x=make(m,t);cases++;small+=Number(x.small);if(t>46)samples.push(x);}
let arbitrary=0;
for(const m of [4,8])for(let j=64;j<=384;j++){let z=make(m,0,2*m*j);arbitrary++;small+=Number(z.small);}
console.log({cases,arbitrary,small,samples});
