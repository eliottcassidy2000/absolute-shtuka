# Five-port continuous all-cut cancellation in (12.275, 12.286]

For positive clocks on the five-port simplex, the least time for cancelling every proper cut lies in **(12.275,12.286]**. In particular the five-port block beats the upper bound 9.365136+π obtained by attaching a two-port half-turn to the [four-port block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97e746c0c307412f93b46140a0dc9cff91d328cf/sources/artin-tetrahedral-five-curves-six-microradian-bracket.md). The new block costs at most 3.0715 per newly attached port, versus about 3.1217 for the four-port block.

## Four measured coordinates and the only two-dimensional family

For phases z_j=exp(ia_j), write the feature vector M=(Re e₁, Im e₁, Re e₂, Im e₂). Under permutation averaging these impose all cuts, since the three- and four-port coefficients are the complementary conjugates of e₂ and e₁ with deterministic phase. Exact clocks, even without permutation averaging, satisfy E M=0.

By the [all-dimensional collision reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d1daacdae0a057d5676e801de969328717c2ff0c/sources/artin-all-cut-skeleton-all-dimensions.md), checking a linear row only requires a list of phase classes with at most one singleton, plus any physical zero marks. The possible lists of nonzero-time multiplicities are [1], [2], [3], [4], [5], [1,2], [1,3], [1,4], [2,2], [2,3], [1,2,2]. Since T<4π, at most one class member can carry a +2π lift; include all choices of that class and subtract 2π from the unallocated phase budget when it occurs. We allow classes that coincide at boundary, which is harmless. This list contains only one two-dimensional pattern, [1,2,2].

## Lower certificate at 12.275

The row (0.16699, 1, −0.16016, −0.90518) has value >0.0024 at every grid point in the replay. To interpolate on each stratum, divide the available budget among the classes into simplex coordinates, then divide each coordinate by its class size to give a physical phase. The 1,000 subdivisions round the class-budget coordinates by ≤T/1000, with a convex mixture that preserves those coordinates exactly. Thus the induced displacement per physical coordinate is at most h=T/1000, and their sum is zero. The directional second derivative of the row has absolute value bounded by
```
(1+0.16699) Σu_j² + (0.16016+0.90518) Σ_(i<j)(u_i+u_j)²
= (1+0.16699+3(0.16016+0.90518)) Σu_j²
<22 h².
```
The linear term cancels in the convex interpolation. The error is at most 11h²<0.00166, so the row is positive on all strata and hence on the whole simplex. Smaller horizons would be feasible at 12.275 by adding deterministic time to any port, which preserves every zero cut moment.

## Upper certificate and gluing

For T=12.286, put equal weights within each of the permutation orbits of the following tuples in units of T/120:

    (0,0,0,0,120), (11,12,12,12,73), (24,24,24,24,24),
    (0,0,40,40,40), (0,30,30,30,30).

Solve for the five total orbit weights with columns (1,M) and target (1,0,0,0,0). The exact weights are the Cramer ratios; the replay certifies they are strictly positive. This produces a 51-state rational-mesh clock, with no rounding of its weights in the definition. The [connected-hyperedge gluing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c2956bc6ecc23910d13b09acd46d0553f879659/sources/artin-four-port-weighted-product-and-cut-block-gluing.md) therefore gives a horizon at most 12.286m+eπ for r=1+4m+e, 0≤e≤3. One shared port attaches each new block. This is a finite phase-clock statement, not arithmetic divisor location.

## Integer replay

All trigonometric arguments have modulus <13. The recurrence is truncated at degree 124 or 125. Scaling by 10³⁰, each update truncates by <1 unit; all multipliers are ≤169 and, starting at update seven, ≤1. Thus even the crude accumulated estimate 63²·169⁶/10³⁰, plus angle rounding and the alternating Taylor remainder, is <10⁻¹¹ per entry. π is within one unit at scale 10³⁰ by Machin's identity with 35 alternating terms at each argument (or any rational enclosure of the displayed precision). Thus the normalized separator error is <10⁻⁸. For the determinants, each entry error is <10⁻⁹, entries have magnitude at most 11, and the permutation expansion bounds the error by 5!·5·11⁴·10⁻⁹<0.009. The determinant test below uses the stronger observed margin 0.1, not a floating sign.

```js
const U=10n**30n,n=1000,T=12275n*U/1000n,pi=3141592653589793238462643383279n;
function tr(x){let c=U,s=x,ct=c,st=s;for(let j=1n;j<=62n;j++){ct=-ct*x*x/(U*U*(2n*j-1n)*(2n*j));st=-st*x*x/(U*U*(2n*j)*(2n*j+1n));c+=ct;s+=st;}return [c,s];}
const W=[16699n,100000n,-16016n,-90518n],D=12*n;
const table=[T,T-2n*pi].map(R=>{
 let o=Array.from({length:D+1},(_,i)=>tr(R*BigInt(i)/BigInt(D))),w=Array.from({length:D+1},(_,i)=>tr(2n*pi+R*BigInt(i)/BigInt(D)));
 return [o.map(([c,s])=>W[0]*c+W[1]*s),o.map(([c,s])=>W[2]*c+W[3]*s),w.map(([c,s])=>W[0]*c+W[1]*s),w.map(([c,s])=>W[2]*c+W[3]*s)];});
let min=null,checked=0;
for(const m of [[1],[2],[3],[4],[5],[1,2],[1,3],[1,4],[2,2],[2,3],[1,2,2]])for(let wrap=-1;wrap<m.length;wrap++){

 const t=table[+(wrap>=0)],step=m.map(i=>i===5?0:12/i);
 function visit(v){
  const a=[],b=[];
  for(let j=0;j<m.length;j++)for(let l=0;l<m[j];l++){a.push(v[j]*step[j]);b.push(j===wrap&&l===0?1:0);}
  while(a.length<5){a.push(0);b.push(0);}
  let z=0n;for(let i=0;i<5;i++){z+=t[2*b[i]][a[i]];for(let j=0;j<i;j++)z+=t[1+2*(b[i]+b[j])][a[i]+a[j]];}
  if(min===null||z<min)min=z; checked++;
 }
 if(m[0]===5){ // D not divisible by five: evaluate this isolated point directly
   const R=wrap<0?T:T-2n*pi,a=R/5n,z=Array.from({length:5},(_,i)=>a+(wrap>=0&&i===0?2n*pi:0n));
   let w=0n;for(let i=0;i<5;i++){const [c,s]=tr(z[i]);w+=W[0]*c+W[1]*s;for(let j=0;j<i;j++){const [c,s]=tr(z[i]+z[j]);w+=W[2]*c+W[3]*s;}}
   if(min===null||w<min)min=w; checked++;continue;
 }
 if(m.length===1)visit([n]);
 if(m.length===2)for(let i=0;i<=n;i++)visit([i,n-i]);
 if(m.length===3)for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)visit([i,j,n-i-j]);
}
if(min<=240n*U)throw Error('separator');
const V=12286n*U/1000n;
const v=[[0,0,0,0,120],[11,12,12,12,73],[24,24,24,24,24],[0,0,40,40,40],[0,30,30,30,30]].map(p=>{
 let z=[U,0n,0n,0n,0n];for(let i=0;i<5;i++){const [c,s]=tr(BigInt(p[i])*V/120n);z[1]+=c;z[2]+=s;for(let j=0;j<i;j++){const [c,s]=tr(BigInt(p[i]+p[j])*V/120n);z[3]+=c;z[4]+=s;}}return z;
});
const det=(v,r=0)=>!v.length?1n:v.reduce((s,x,i)=>s+(i%2?-1n:1n)*x[r]*det(v.filter((_,j)=>j!==i),r+1),0n);
const den=det(v),nums=v.map((_,i)=>det(v.map((p,j)=>j===i?[U,0n,0n,0n,0n]:p)));
if([den,...nums].some(x=>(den<0n?-x:x)<=U**5n/10n))throw Error('weights');
console.log({checked,min:Number(min)/Number(U)/100000,weights:nums.map(v=>Number(v)/Number(den))});
```
