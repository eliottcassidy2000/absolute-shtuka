# Counting the geodesics hidden by the two-stage radial budget frontier

The [exact cost frontier](https://github.com/eliottcassidy2000/math/blob/32d4e929b0a8a5249d2022b41ee2794e34ebbc76/research/project11-radial-two-stage-repair-budget-frontier.md) puts the first full length-500 route at budget 450. For its explicit F32 palette (3,2,1,1,1,0) and first matching direction 2, there are **exactly 1,048,576 ordered pairs of intermediate and final repairs** at this minimum budget. Full geodesics for that same starting map and matching are possible only at first-stage costs 450,460,470,480,490,500, with counts in the binomial ratio 1:5:10:10:5:1.

## Product over the marked four-point orbits

On each binary coset correct the four original labels by XOR with their input offsets. A final repair has all four corrected labels equal to some a; a first-stage repair is constant on each of the two matching edges. For any fixed final choice a, equality in the Hamming triangle inequality holds exactly when, at each entry, the intermediate label equals either the original label or a. A geodesic of total length equal to the directly nearest cost must have a majority final label on every coset. These conditions are local and sufficient.

Let f be the number of bad edges before repair in one coset. Enumerate the four possible majority labels, then the 16 pairs of intermediate edge labels, testing direct-distance equality. Record each surviving pair with weight t^(r−f), where r is its first cost on that coset. Frobenius equivariance transports the choice around each size-five coset orbit, so a unit of t means five edits above the aggregate nearest-first cost 390. The pinned binary coset is unchanged. The local orbit-polynomial census for this map is:

| Local polynomial | Number of nonpinned coset orbits |
| --- | ---: |
| 1 | 29 |
| 2 | 5 |
| 2+2t² | 5 |
| 4t | 5 |
| t | 7 |

Their product is **2²⁰ t¹² (1+t²)⁵**. The initial t¹² accounts for the 60 edits that must be advanced to avoid backtracking. The five optional t² factors come from whole good matching edges that can be changed early rather than late without changing the total length. This counts ordered midpoint/endpoint maps, not sequences of individual point edits. It is for one fixed globally optimal starting palette and direction, not a census over all palettes.

## Exact replay

```js
const q=32,L=31;
function mul(a,b){let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&32)a^=37;}return z}
function pow(x,k){let v=1;while(k--)v=mul(v,x);return v}
const reps=[2,3,6,7,8,9],assign=[3,2,1,1,1,0],labels=new Map([[0,1],[1,3]]);
for(let i=0;i<6;i++){let x=reps[i];for(let j=0;j<5;j++,x=mul(x,x))labels.set(x,assign[i]);}
function radial(x,y){return x?labels.get(mul(y,pow(x,30))):(y?2:0);}
const pairs=[[0,2],[1,3]], seen=new Set(), hist={};let poly=[1n];
for(let x=0;x<q;x+=2)for(let y=0;y<q;y+=2){
 if(seen.has(32*x+y))continue;
 for(let a=x,b=y,j=0;j<5;j++,a=mul(a,a)&30,b=mul(b,b)&30)seen.add(32*a+b);
 if(!x&&!y)continue;
 const v=[0,1,2,3].map(d=>radial(x^(d&1),y^(d>>1))^d);
 if(v.some(a=>a===undefined))throw Error("label");
 const f=pairs.filter(([i,j])=>v[i]!==v[j]).length;
 const D=4-Math.max(...[0,1,2,3].map(a=>v.filter(b=>a===b).length));
 const pf=[0,0,0,0,0];for(let a=0;a<4;a++)if(v.filter(b=>a!==b).length===D)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
 const w=[b,c,b,c],r=v.filter((z,i)=>z!==w[i]).length,s=w.filter(z=>z!==a).length;
 if(r+s===D)pf[r-f]++;
 }
 while(pf.at(-1)===0)pf.pop();const key=pf.join(',');hist[key]=(hist[key]||0)+1;
 let out=Array(poly.length+pf.length-1).fill(0n);
 for(let i=0;i<poly.length;i++)for(let j=0;j<pf.length;j++)out[i+j]+=poly[i]*BigInt(pf[j]);poly=out;
}

if(JSON.stringify(hist)!==JSON.stringify({"1":29,"2":5,"2,0,2":5,"0,4":5,"0,1":7}))throw Error("local census");
const expected=[1n,5n,10n,10n,5n,1n].map(x=>x*(1n<<20n));
if(poly.length!==23||poly.some((x,i)=>x!==(i>=12&&i%2===0?expected[(i-12)/2]:0n)))throw Error("frontier count");
```

The distinction is marked: a repaired coset has a majority value, but the first matching determines which degrees of freedom are available to move a simultaneous decision earlier. This is finite Hamming geometry, with no polynomial degree bound on the repairs.
