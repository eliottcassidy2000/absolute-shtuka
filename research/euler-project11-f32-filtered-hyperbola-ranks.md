# The full F32 degree filtration for the hyperbola observer

The [mechanical-necklace theorem](https://github.com/eliottcassidy2000/math/blob/c8b05dc287e4a62d6318adbdb1f1cb25a5bed6b8/research/project11-hyperbola-balanced-carry-all-orders.md) identifies the first gates at 32, 40, 52 and 60. Here is the entire exact rank filtration, including degrees between those gates, for the three parameter types over F32. At the cubic entrance 52 the register gains three bits, of which the binary-line observer loses two. The new cubic itself is detected by the all-order theorem, so both new invisible directions lie in the lower-carry register. At the outer gate 60 the single new bit is lost precisely to the binary-line observer.

The table reports dimension and **kernel dimension**, not rank (subtract the corresponding kernel from the dimension). At omitted degrees the previous row persists. Below 32 the mixed space is zero.

| Degree | Mixed dimension | z=1 kernel | Nonzero trace-zero kernel | Normal parameter kernel |
| ---: | ---: | ---: | ---: | ---: |
| 32 | 1 | 0 | 1 | 0 |
| 33 | 3 | 0 | 1 | 0 |
| 34 | 5 | 2 | 1 | 0 |
| 35 | 9 | 2 | 1 | 0 |
| 36 | 11 | 4 | 1 | 0 |
| 37 | 15 | 4 | 1 | 0 |
| 38 | 19 | 8 | 1 | 0 |
| 39 | 27 | 8 | 1 | 0 |
| 40 | 30 | 11 | 1 | 0 |
| 41 | 36 | 15 | 1 | 0 |
| 42 | 40 | 19 | 1 | 0 |
| 43 | 48 | 19 | 1 | 0 |
| 44 | 54 | 23 | 1 | 0 |
| 45 | 62 | 31 | 1 | 0 |
| 46 | 70 | 39 | 1 | 0 |
| 48 | 77 | 40 | 1 | 0 |
| 49 | 83 | 42 | 1 | 0 |
| 50 | 89 | 44 | 1 | 0 |
| 51 | 93 | 44 | 1 | 0 |
| 52 | 96 | 46 | 1 | 0 |
| 53 | 102 | 50 | 1 | 0 |
| 54 | 106 | 54 | 1 | 0 |
| 56 | 109 | 54 | 1 | 0 |
| 57 | 111 | 54 | 1 | 0 |
| 58 | 113 | 56 | 1 | 0 |
| 60 | 114 | 57 | 1 | 0 |

## Exact replay

In F₂[t]/(t⁵+t²+1), use parameters 1, t, and 1+t. The absolute trace of t is zero, the trace of 1 is one, and the trace-zero space is irreducible under Frobenius as in the [unfiltered classification](https://github.com/eliottcassidy2000/math/blob/7376d2de98577030c7b2d5cc4b78626199e8c029/research/project11-hyperbola-constant-parameter-rank-necklaces.md). Thus these three parameters represent all nonzero types. Take the columns of the translated-hyperbola syndrome in increasing maximal degree of the entire exponent orbit, combining equal monomials over the field. The reduced center polynomial vanishes if and only if its evaluations on the entire center grid vanish, so the exact binary eliminations compute the claimed kernels.

```js
const q=32,L=31,g=5,mod=37;
function mul(a,b){let c=0;for(;b;b>>=1){if(b&1)c^=a;a<<=1;if(a&q)a^=mod;}return c;}
const rot=a=>(a<<1&L)|(a>>(g-1));
const used=new Set(),orbs=[];
for(let a=0;a<q;a++)for(let b=0;b<q;b++){if(!(a&b)||(a|b)===L||used.has(a*q+b))continue;const o=[];let x=a,y=b;do{o.push([x,y]);used.add(x*q+y);x=rot(x);y=rot(y);}while(x!==a||y!==b);orbs.push(o);}

const deg=o=>Math.max(...o.map(([a,b])=>a+b));const count=o=>{let x=o[0][0]&o[0][1],r=0;while(x){r++;x&=x-1;}return r;};
function profile(z){
 const pp=[1];for(let j=1;j<q;j++)pp.push(mul(pp[j-1],z));
 const piv=new Map(),ans={};let d0=0,bl=0;for(const o of [...orbs].sort((a,b)=>deg(a)-deg(b))){
 let vec=0n;for(const [a,b] of o)for(let j=a&b;j;j=(j-1)&(a&b)){let s=pp[j];for(let n=0;s;n++,s>>=1)if(s&1)vec^=1n<<BigInt(((a-j)*q+b-j)*g+n);}
 while(vec){const t=vec&-vec;if(piv.has(t))vec^=piv.get(t);else{piv.set(t,vec);break;}}
 d0++;if(!vec)bl++;ans[deg(o)]=[d0,bl];
 }return ans;
}

let x=1;const field=new Set();for(let i=0;i<31;i++,x=mul(x,2))field.add(x);
const tr=z=>{let s=0;for(let j=0;j<5;j++,z=mul(z,z))s^=z;return s;};
if(field.size!==31||field.has(0)||x!==1||tr(2)!==0||tr(3)!==1)throw Error("field");
const p=[1,2,3].map(profile);
const out=Object.keys(p[0]).map(Number).map(d=>[d,p[0][d][0],...p.map(x=>x[d][1])]);
if(JSON.stringify(out)!==JSON.stringify([[32,1,0,1,0],[33,3,0,1,0],[34,5,2,1,0],[35,9,2,1,0],[36,11,4,1,0],[37,15,4,1,0],[38,19,8,1,0],[39,27,8,1,0],[40,30,11,1,0],[41,36,15,1,0],[42,40,19,1,0],[43,48,19,1,0],[44,54,23,1,0],[45,62,31,1,0],[46,70,39,1,0],[48,77,40,1,0],[49,83,42,1,0],[50,89,44,1,0],[51,93,44,1,0],[52,96,46,1,0],[53,102,50,1,0],[54,106,54,1,0],[56,109,54,1,0],[57,111,54,1,0],[58,113,56,1,0],[60,114,57,1,0]]))throw Error("rank profile");
if(Array.from({length:4},(_,i)=>Math.min(...orbs.filter(o=>count(o)===i+1).map(deg))).join()!=="32,40,52,60")throw Error("gates");
```

This is a finite observer census. It does not construct a degree-30 tame retraction or an integral descent map.
