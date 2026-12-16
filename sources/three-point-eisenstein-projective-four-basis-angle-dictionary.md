# Four optimal bases replace the 57-bank for Eisenstein projective jets

The [effective Eisenstein jet bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/759a67778d1dc9a1fcbebdb97f4968c100767840/sources/three-point-eisenstein-projective-jets-effective-sharp-height.md) gave a finite bank of 57 candidate basis pairs. After just one unit rotation, four basis shapes are necessary and sufficient for every optimal common matrix. The exact normalized height ranges between 3/sqrt(13) and sqrt(3); both are sharp over the fixed 7/349 branches by angle density.

Rotate the Eisenstein generator Δ=A+Dω by a unit so A>0 and 0≤D≤A. This does not change the ideal or its named local jets. With t=D/A, choose the following second multiplier; the first is 1 throughout. Both parameters denote a basis over Z after multiplying by Δ and mapping a+bω to (b,a−2b).

| t interval | optimum height H | second multiplier |
| --- | --- | --- |
| [0,1/2] | A+D | 1+ω |
| [1/2,6/11] | 5A−7D | 3−ω |
| [6/11,5/9] | −A+4D | 3−ω |
| [5/9,5/8] | 4A−5D | 2−ω |
| [5/8,2/3] | −A+3D | 2−ω |
| [2/3,3/4] | 3A−3D | 1−ω |
| [3/4,1] | D | 1−ω |

The apparent irregularity 5A−7D here is literal, not an equality inferred from the reappearance of 5 and 7: it is an actual coordinate of the third-shell basis in the normalized chart. The four second multipliers have norms 1,13,7,3. Their order is determined by the angle, not by increasing norm.

## Exact verification of the finite envelope and minimal menu

The previous effective bound restricts each relevant parameter a+bω to norm at most 21. Up to signs and ordering it gives 57 basis pairs. The height for a pair is the maximum of four absolute linear forms in (A,D): the two forms for one parameter are bA+(a−b)D and (a−2b)A+(b−2a)D. The same holds for its partner.

Form all intersections of the signed linear functions on 0≤D/A≤1. This gives only 67 rational breakpoints, including the endpoints. Between consecutive breakpoints the total order of the signed forms cannot change. Evaluating at a positive rational interior point therefore proves the minimizer and the winning linear form throughout the interval. Continuity gives the boundary values. The exact replay checks the formula and the stated basis on all intervals, using only integer arithmetic.

At the four test directions (A,D)=(4,1),(15,8),(5,3),(5,4) the optimizing sets of basis pairs are disjoint, with cardinalities 3,1,1,1. Therefore every fixed preinstalled bank needs at least four different pairs on this sector. This applies to the actual 7/349 depth progression: the four directions can be approximated in disjoint neighborhoods because the 7-adic generator's complex angle is irrational modulo π/3, and every nonoptimal pair at each sample has a strict gap. The bank of four above attains the lower bound.

For the minimum of H/sqrt(N), use N=A²−AD+D². Along each chamber the active positive form divided by sqrt(N) is a positive sinusoid in the angle, so any interior stationary point is a maximum. Substituting the seven interval endpoints and 0 gives the minimum at t=3/4, with H=3 and N=13 at (A,D)=(4,3). The maximum sqrt(3) follows from the previous bound and the exact value at t=1/2. The range describes unrestricted projective bases, not the one-vector or pinned-affine models.

```js

const f=(a,b)=>a*a-a*b+b*b, W=[];
for(let a=0;a<=6;a++)for(let b=-6;b<=6;b++)if((a>0||b>0)&&f(a,b)<=21)W.push([a,b]);
let pairs=[];
for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)
 if(Math.abs(W[i][0]*W[j][1]-W[i][1]*W[j][0])===1)
 pairs.push([W[i],W[j]]);
if(W.length!==42||pairs.length!==57)throw Error("menu");
const forms=P=>P.flatMap(([a,b])=>[[b,a-b],[a-2*b,b-2*a]]);
const evalAt=(P,A,D)=>Math.max(...forms(P).map(([a,b])=>Math.abs(a*A+b*D)));
const lines=[...new Set(pairs.flatMap(P=>forms(P).flatMap(([a,b])=>[a+","+b,-a+","+-b])))].map(s=>s.split(",").map(Number));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const cuts=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
 let n=lines[j][0]-lines[i][0],d=lines[i][1]-lines[j][1];if(d<0){n=-n;d=-d}
 if(!d||n<0||n>d)continue;let g=gcd(n,d);cuts.set(n/g+"/"+d/g,[n/g,d/g]);
}
const v=[...cuts.values()].sort(([a,b],[c,d])=>a*d-b*c);
const br=[[1,2],[6,11],[5,9],[5,8],[2,3],[3,4],[1,1]];
const linear=[[1,1],[5,-7],[-1,4],[4,-5],[-1,3],[3,-3],[0,1]];
const primitive=[[1,1],[3,-1],[3,-1],[2,-1],[2,-1],[1,-1],[1,-1]];
for(let i=1;i<v.length;i++){
 let [x,y]=v[i-1],[z,w]=v[i],A=y+w,D=x+z,i0=br.findIndex(([p,q])=>D*q<p*A);
 let [a,b]=linear[i0],P=[[1,0],primitive[i0]],h=Math.min(...pairs.map(P=>evalAt(P,A,D)));
 if(h!==a*A+b*D||evalAt(P,A,D)!==h)throw Error("sector");
}
const sample=[[4,1],[15,8],[5,3],[5,4]];
const labels=P=>P.map(z=>z.join(",")).sort().join(";");
let wins=sample.map(([A,D])=>{let h=Math.min(...pairs.map(P=>evalAt(P,A,D)));return new Set(pairs.filter(P=>evalAt(P,A,D)===h).map(labels))});
if(wins.some((w,i)=>wins.some((u,j)=>j>i&&[...w].some(s=>u.has(s)))))throw Error("overlap");
console.log({breakpoints:v.length,samples:wins.map(w=>w.size)});

```
