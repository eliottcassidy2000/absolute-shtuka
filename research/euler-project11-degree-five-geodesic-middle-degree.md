# The sharp 450-edit first stage still needs Boolean degree seven

[Gauss's simultaneous optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/602d06b0e19d0508044f389214483d56d3ebaac5/research/gauss-project11-degree-five-geodesic-repair.md) gives 32 staged F32 routes with first direction 2, first-stage budget 450, total cost 500 and a degree-five final correction. The **intermediate** correction needs degree at least seven. The exact distribution is 8 routes of middle degree 7, 8 of degree 8, and 16 of degree 9.

The degrees are measured after subtracting the same trace baseline. The two-translation endpoint correction lives on an eight-dimensional binary quotient; the single-translation intermediate correction lives on a nine-dimensional quotient. Degree seven is the exact minimum in this intermediate register with the stated endpoint and cost constraints, not a bound for different first-stage budgets.

## Why there are only 32 middle maps to check

Fix one of the four qualifying palettes. At exact total 500, the endpoint has to be a majority label on each binary square. The preceding theorem gives an affine space of eight degree-five endpoints for that palette. At cap 450 each endpoint determines its middle map uniquely: in corrected labels, leave each good direction-2 pair unchanged and set each bad pair directly to the final label. Making any change to a good pair would exceed the first-stage cap; making a second change to any entry would exceed total 500. This also preserves the pin and Frobenius symmetry.

Use the section with low y bit zero for the quotient by direction 2. The remaining low x bit distinguishes the two matching edges, and the other eight bits describe the binary square. The intermediate correction is entirely explicit on its 512 inputs. The Boolean Möbius transform obtains its squarefree polynomial coefficient vector, and the degree is the largest weight of a mask with a nonzero two-bit coefficient.

The first two palettes in the list below have eight degree-nine middles each. The other two each have four degree-seven and four degree-eight middles. Thus under a joint low-degree constraint the endpoint and the halfway symmetry really are different reads.

## Exact replay

```js
const q=32;function mul(a,b){let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&32)a^=37;}return z}
function pow(x,k){let v=1;while(k--)v=mul(v,x);return v}
function tr(x){let a=0;for(let j=0;j<5;j++,x=mul(x,x))a^=x;return a}
const reps=[2,3,6,7,8,9],O=[],seen=new Set();
for(let i=0;i<256;i++){if(seen.has(i))continue;const z=[];let j=i;do{seen.add(j);z.push(j);let x=2*(j&15),y=2*(j>>4); j=(mul(x,x)>>1)|((mul(y,y)>>1)<<4);}while(i!==j);O.push(z);}
function ranker(){const E=new Map();return {get rank(){return E.size},add(row){while(row){const k=row&-row;if(E.has(k))row^=E.get(k);else{E.set(k,row);return true;}}return false;}}}
const pc=m=>{let s=0;while(m){s++;m&=m-1;}return s;};
function basis(d){const S=ranker(),cols=[];for(let m=1;m<256;m++)if(pc(m)<=d){let v=0n;for(let i=0;i<O.length;i++)if(O[i].reduce((a,u)=>a^+((u&m)===m),0))v|=1n<<BigInt(i);if(S.add(v))cols.push(v);}return O.map((_,i)=>cols.reduce((s,z,j)=>s|(((z>>BigInt(i))&1n)<<BigInt(j)),0n));}
const W5=basis(5),W6=basis(6);
function mid(ass){
 const lab=new Map([[0,1],[1,3]]);for(let i=0;i<6;i++){let x=reps[i];for(let j=0;j<5;j++,x=mul(x,x))lab.set(x,ass[i]);}
 const r=(x,y)=>x?lab.get(mul(y,pow(x,30))):(y?2:0);
 const iorb=Array(256);O.forEach((o,i)=>o.forEach(j=>iorb[j]=i));
 const vl=Array.from({length:256},(_,i)=>[0,1,2,3].map(j=>{let x=(2*(i&15))^(j&1),y=(2*(i>>4))^(j>>1);return r(x,y)^tr(x)^(tr(y)<<1);}));
 let D=0,B=0;const terms=vl.map(v=>{let H=[0,0,0,0];v.forEach(a=>H[a]++);const m=Math.max(...H);D+=4-m;let a=H.indexOf(m);for(let j of [0,1])if(v[j]!==v[j+2])B+=1+ +(v[j]!==a&&v[j+2]!==a);return H.flatMap((z,j)=>z===m?[j]:[]);});
 if(D!==500||B!==450)throw Error([D,B]);
 const U=1n<<84n,E=new Map();
 function add(r){while(r&(U-1n)){const k=r&-r;if(E.has(k))r^=E.get(k);else{E.set(k,r);return;}}if(r)throw Error("inconsistent");}
 for(let i=0;i<256;i++)for(let s=1;s<=3;s++){const b=pc(s&terms[i][0])%2;if(terms[i].some(a=>pc(a&s)%2!==b))continue;const w=W5[iorb[i]];add(((s&1)?w:0n)^((s&2)?w<<42n:0n)^(b?U:0n));}
 const free=[];for(let i=0n;i<84n;i++)if(!E.has(1n<<i))free.push(1n<<i);
 const par=x=>{let k=0;while(x){k^=1;x&=x-1n;}return k;};
 const hist={};
 for(let m=0;m<1<<free.length;m++){
 let x=U;for(let j=0;j<free.length;j++)if(m>>j&1)x^=free[j];
 for(let j=83n;j>=0n;j--){const k=1n<<j;if(E.has(k)&&par(E.get(k)&x))x^=k;}
 const P=Array.from({length:512},(_,i)=>{let j=i&255,u=i>>8,w=W5[iorb[j]],v=vl[j];return v[u]===v[u+2]?v[u]:(par(w&x)|(par((w<<42n)&x)<<1));});
 for(let b=1;b<512;b<<=1)for(let i=0;i<512;i++)if(i&b)P[i]^=P[i^b];
 const d=Math.max(...P.flatMap((v,i)=>v?[pc(i)]:[]));hist[d]=(hist[d]||0)+1;
 }
 return hist;
}
const palettes=[[1,3,2,3,3,0],[1,3,1,2,0,1],[3,1,0,1,1,2],[3,1,3,0,2,3]];
const out=palettes.map(mid);
if(JSON.stringify(out)!==JSON.stringify([{"9":8},{"9":8},{"7":4,"8":4},{"7":4,"8":4}]))
 throw Error("middle degree distribution");
```

This is a finite Boolean degree calculation and does not establish integral descent.
