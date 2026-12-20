# Exact multiplicities of the low-degree nearest radial repairs

The [degree threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8dedcecf680e11f9630dcfd2a2e726f7188c80f2/research/gauss-project11-radial-nearest-repair-boolean-degree.md) says 198 optimal F32 radial palettes admit a 500-edit Boolean degree-five repair. Counting the free dimensions of those affine systems gives **10,752 named (palette, repair) pairs** at cost 500 and degree at most five. At degree at most six there are **397,934,592** pairs. A repair used by different palettes is counted for each palette separately.

| Affine dimension | Palettes at degree ≤5 | Palettes at degree ≤6 |
| ---: | ---: | ---: |
| 3 | 48 | 0 |
| 4 | 60 | 0 |
| 5 | 54 | 0 |
| 6 | 24 | 0 |
| 9 | 12 | 0 |
| 16 | 0 | 12 |
| 17 | 0 | 30 |
| 18 | 0 | 60 |
| 19 | 0 | 132 |
| 20 | 0 | 66 |
| 21 | 0 | 30 |
| 22 | 0 | 18 |
| 23 | 0 | 12 |

For degree five there are no lower-degree pairs by the earlier threshold, so all 10,752 have exact degree five. Subtracting gives 397,923,840 pairs of exact degree six. The earlier [geodesic counting witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a40c67b8b734fb7b4e3106ef0ff10b8c5f4baa71/research/euler-project11-radial-repair-geodesic-multiplicity.md), palette (3,2,1,1,1,0), admits no degree-five endpoint of distance 500; it admits 2^18 degree-six endpoints with no requirement on the first repair. Swapping its first two free colors gives a palette with 2^5 degree-five endpoints. Thus a good staged Hamming witness need not supply the smallest-degree final repair. Whether the cheapest staged route can also end at a degree-five repair on a different palette is not asserted here.

## Replay

Evaluate averaged squarefree monomials at the 52 Frobenius coset orbits. Retain an independent column basis separately at each degree. For each majority set, impose all binary linear functionals that are constant on it. As the majority set has cardinality 1, 2 or 4, this gives exactly that set. Compare coefficient and augmented ranks, then count each consistent solution space as two to its nullity. The pin is built in by removing the constant input monomial. This entire computation uses binary elimination, not enumeration of the correction maps.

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
function get(ass){const lab=new Map([[0,1],[1,3]]);for(let i=0;i<6;i++){let x=reps[i];for(let j=0;j<5;j++,x=mul(x,x))lab.set(x,ass[i]);}
const r=(x,y)=>x?lab.get(mul(y,pow(x,30))):(y?2:0);
let cost=0;const terms=O.map(o=>{const i=o[0],x=2*(i&15),y=2*(i>>4);const H=[0,0,0,0];for(let j=0;j<4;j++){let X=x^(j&1),Y=y^(j>>1);H[r(X,Y)^tr(X)^(tr(Y)<<1)]++;}
const m=Math.max(...H);cost+=o.length*(4-m);return H.flatMap((a,j)=>a===m?[j]:[]);});
function dim(W,d){const A=ranker(),B=ranker();for(let i=0;i<O.length;i++)for(let s=1;s<=3;s++){let b=pc(s&terms[i][0])%2;if(terms[i].some(a=>pc(a&s)%2!==b))continue;
const row=((s&1)?W[i]:0n)^((s&2)?(W[i]<<BigInt(d)):0n);A.add(row);B.add(row|(BigInt(b)<<BigInt(2*d)));}
return B.rank===A.rank?2*d-A.rank:null;}
return [cost,dim(W5,42),dim(W6,50)];}

const hist=[{},{}];
for(let i=0;i<4096;i++){
 const a=Array.from({length:6},(_,j)=>i>>(2*j)&3);
 if(![0,1,2,3].every(c=>a.filter(x=>x===c).length%2))continue;
 const [c,f,g]=get(a);
 if(c!==500)continue;
 if(f!==null)hist[0][f]=(hist[0][f]||0)+1;
 hist[1][g]=(hist[1][g]||0)+1;
}
if(JSON.stringify(hist)!==JSON.stringify([{"3":48,"4":60,"5":54,"6":24,"9":12},{"16":12,"17":30,"18":60,"19":132,"20":66,"21":30,"22":18,"23":12}]))throw Error("affine dimensions");
if(hist.map(h=>Object.entries(h).reduce((s,[k,n])=>s+BigInt(n)*(1n<<BigInt(k)),0n).toString()).join()!=="10752,397934592")throw Error("multiplicities");
```

These are finite Boolean degrees of corrections on the binary quotient, not source-field polynomial cutoffs or integral descent.
