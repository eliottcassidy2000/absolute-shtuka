function affineCheck60(){
const p=5,mod=x=>((x%p)+p)%p;
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
const add=(a,b,s=1)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+s*(b[i]||0))));
const scale=(a,s)=>trim(a.map(v=>mod(v*s)));
const mul=(a,b)=>{if(!a.length||!b.length)return [];let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=mod(r[i+j]+a[i]*b[j]);return trim(r);};
const inv=x=>{for(let i=1;i<p;i++)if(mod(i*x)===1)return i;throw Error("not a unit");};
const div=(a,b)=>{a=a.slice();const q=Array(Math.max(0,a.length-b.length+1)).fill(0),u=inv(b.at(-1));while(a.length>=b.length){const k=a.length-b.length,c=mod(a.at(-1)*u);q[k]=c;for(let j=0;j<b.length;j++)a[k+j]=mod(a[k+j]-c*b[j]);trim(a);}return [trim(q),a];};
const pow=(a,k)=>{let r=[1];while(k){if(k&1)r=mul(r,a);k>>=1;a=mul(a,a);}return r;};
const bin=n=>{const a=Array(n+1).fill(0);a[0]=4;a[n]=1;return a;};
const root=(a,t)=>a.reduceRight((s,v)=>mod(t*s+v),0);
const gcd=(a,b)=>{while(b.length)[a,b]=[b,div(a,b)[1]];return scale(a,inv(a.at(-1)));};
let B=bin(60),b=bin(12),F=[];
for(let a=0;a<p;a++){const v=[a,1],r=div(b,v);if(!r[1].length){F.push(v);b=r[0];}}
for(let a=0;a<p;a++)for(let t=0;t<p;t++){
 const v=[a,t,1];if(Array.from({length:p},(_,i)=>i).some(i=>root(v,i)===0))continue;const r=div(b,v);if(!r[1].length){F.push(v);b=r[0];}
}
if(F.length!==8||String(b)!=="1")throw Error("factorization");
const rows=[[1,0],[1,1],[1,2],[1,3],[1,4],[0,1],[1,0],[1,0]];
const vs=[[],[]];for(let i=0;i<F.length;i++){const q=div(B,pow(F[i],5));if(q[1].length)throw Error("factor multiplicity");for(let j=0;j<2;j++)vs[j]=add(vs[j],q[0],rows[i][j]);}
if(String(gcd(B,gcd(...vs)))!=="1")throw Error("joint annihilator");
const data=[];
for(const [a,b] of rows.slice(0,6)){
 const v=add(scale(vs[0],a),vs[1],b),H=div(B,gcd(B,v))[0];
 const f=Array.from({length:60},(_,i)=>i+1).filter(d=>60%d===0).find(d=>!div(bin(d),H)[1].length);
 const affineDegree=H.length-1+(root(H,1)!==0?1:0);if(affineDegree>=60)throw Error("compressed all affine relations");
 data.push([a,b,f,affineDegree]);
}
return {F,data};
}

console.log(affineCheck60());
