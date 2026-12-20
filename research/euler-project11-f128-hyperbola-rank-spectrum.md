# The seven-bit hyperbola parameter spectrum has five distinct ranks

The [F32 rank classification](https://github.com/eliottcassidy2000/math/blob/7376d2de98577030c7b2d5cc4b78626199e8c029/research/project11-hyperbola-constant-parameter-rank-necklaces.md) has three ranks. Over F128 the exact spectrum has **five ranks** on the 1,734-dimensional mixed register. In particular the two inequivalent three-dimensional Frobenius parameter spans both give rank 1,625; adjoining the binary line increases it to 1,707, but still leaves 27 blind bits.

| Frobenius span dimension | Number of nonzero parameters | Rank | Blind bits |
|---:|---:|---:|---:|
| 1 | 1 | 867 | 867 |
| 3 | 14 | 1625 | 109 |
| 4 | 14 | 1707 | 27 |
| 6 | 49 | 1733 | 1 |
| 7 | 49 | 1734 | 0 |

The parameter orbit spans are independent of the incidence calculation. The factorization of X⁷−1 over F₂ has degrees 1,3,3 and is squarefree. Thus the available spans are the sums of the three simple summands, and an exact span contributes the product of (2^dimension−1) over its summands. The ranks at dimensions 1,6,7 also follow from the earlier [constant-parameter](https://github.com/eliottcassidy2000/math/blob/7376d2de98577030c7b2d5cc4b78626199e8c029/research/project11-hyperbola-constant-parameter-rank-necklaces.md), [trace-zero](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b74aad715891c09307ff81dfe9266af14b2e4439/research/euler-project11-hyperbola-trace-zero-one-blind-bit.md), and [normal](https://github.com/eliottcassidy2000/math/blob/a59af50e31f01d1e6a4b712feef015917c2deff7/research/project11-tame-hyperbola-normal-parameter-full-defect.md) theorems. The middle two ranks are exact finite calculations, not a formula for other extension degrees.

## Exact replay without evaluating all centers

Use one basis column for each simultaneous rotation orbit of mixed exponent pairs with non-full OR. For a chosen parameter z, its column in the reduced center polynomial places z^j at exponent pair (a−j,b−j) for each nonempty submask j of the common bits. XOR these contributions over the orbit. Expanding each coefficient in the polynomial field basis gives binary rows. Reduced center-polynomial evaluation is injective, so this matrix has precisely the rank of the whole bank of center reads. Furthermore the kernel only depends on the conjugate span of z: the shared-bit translations compose additively and Frobenius-invariant inputs automatically transport the zero read to conjugate parameters. Thus only seven span representatives need to be checked.

```js
const q=128,L=127,g=7,mod=131;
function mul(a,b){let c=0;for(;b;b>>=1){if(b&1)c^=a;a<<=1;if(a&q)a^=mod;}return c;}
const rot=a=>(a<<1&L)|(a>>(g-1));
const used=new Set(),orbs=[];
for(let a=0;a<q;a++)for(let b=0;b<q;b++){if(!(a&b)||(a|b)===L||used.has(a*q+b))continue;const o=[];let x=a,y=b;do{o.push([x,y]);used.add(x*q+y);x=rot(x);y=rot(y);}while(x!==a||y!==b);orbs.push(o);}
function params(){const spans=new Map();for(let z=1;z<q;z++){let vs=new Set([0]),x=z;for(let j=0;j<g;j++,x=mul(x,x))for(let a of [...vs])vs.add(a^x);let key=[...vs].sort((a,b)=>a-b).join(',');if(!spans.has(key))spans.set(key,{z,size:vs.size,count:0});spans.get(key).count++;}return [...spans.values()].sort((a,b)=>a.size-b.size||a.z-b.z);}
function rank(z){const pow=[1];for(let j=1;j<q;j++)pow.push(mul(pow[j-1],z));const rows=new Map();
orbs.forEach((o,i)=>{const bit=1n<<BigInt(i);for(const [a,b] of o){const m=a&b;for(let d=m;d;d=(d-1)&m){let t=pow[d],k=((a-d)*q+b-d)*g;for(;t;t>>=1,k++)if(t&1)rows.set(k,(rows.get(k)||0n)^bit);}}});
const E=new Map();for(let r of rows.values()){while(r){const k=r&-r;if(!E.has(k)){E.set(k,r);break;}r^=E.get(k);}}return E.size;}

let x=1,check=new Set();for(let i=0;i<127;i++,x=mul(x,2))check.add(x);
if(check.size!==127||check.has(0)||x!==1)throw Error("field");
const got=params().map(x=>[x.size,x.count,rank(x.z)]);
if(orbs.length!==1734 ||
 JSON.stringify(got)!==JSON.stringify([[2,1,867],[8,7,1625],[8,7,1625],[16,7,1707],[16,7,1707],[64,49,1733],[128,49,1734]]))
 throw Error("spectrum");
```

This is a finite readout result. It does not settle the degree-30 F32 retraction or integral descent.
