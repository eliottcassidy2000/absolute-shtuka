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
for(let n=1;n<=290;n++)pair(n);
let cases=0, samples=[];
for(const m of [4,8])for(let s=6;s<=22;s++){
 const R=2**s, B=l=>m*(m-1)*l*l+4*(m-1)*l+4;
 let l=1;while(B(l+2)<=4*R)l+=2;
 const normal=Array(m).fill(l);normal[m-1]=-2-(m-1)*l;
 const P=pair((8*R-2*B(l))/(m===4?8:16));
 const shift=(a,i,[u,v])=>{a[i]+=2*u;a[i+1]+=2*v;a[i+2]-=2*(u+v);};
 let a=normal.slice(),b=normal.slice();
 shift(a,0,P[0]);if(m===4)shift(b,0,P[1]);else{shift(a,3,P[1]);b=a.slice();}
 if(a.reduce((z,x)=>z+x,0)!==-2||b.reduce((z,x)=>z+x,0)!==-2)throw Error("conserved shore");
 const xs=[...a.map(x=>R+x),...b.map(x=>-R-x)].map(BigInt);
 if(xs.some(x=>x%2n===0n)||xs.reduce((z,x)=>z+x,0n)!==0n||xs.reduce((z,x)=>z+x*x,0n)!==BigInt(2*m)*BigInt(R)**2n)throw Error("moment check");
 if(m===8&&xs.reduce((z,x)=>z+x*x*x,0n)!==0n)throw Error("cubic");
 if(s===22)samples.push({m,R,excess:Math.max(...xs.map(x=>Math.abs(Number(x))))-R});
 cases++;
}
console.log({universalTriggerIntegers:290,cases,samples});
