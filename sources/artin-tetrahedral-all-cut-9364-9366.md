# Continuous tetrahedral all-cut horizon in (9.364, 9.366]

For a positive law of four nonnegative phase allocations a₀,…,a₃ of fixed sum T, require E exp(i Σ_(j in S) a_j)=0 for every nonempty proper subset S. The optimal continuous T satisfies **9.364 < T ≤ 9.366**. This improves both ends of the [earlier bound 9.28106–9.4](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c2956bc6ecc23910d13b09acd46d0553f879659/sources/artin-four-port-weighted-product-and-cut-block-gluing.md). It is a finite readout theorem; no arithmetic divisor location is asserted.

## Which information the tetrahedron keeps

For an exchangeable law, singletons all have the same complex moment, and triples are their complements. The pair moment, rotated by −T/2, is real: the complementary edge contributes its complex conjugate. Thus precisely the following three scalar equations suffice under symmetrization:

    E C=E S=E P=0,
    C = Σ cos(a_j),  S = Σ sin(a_j),
    P = Σ_(j=1,2,3) cos(a₀+a_j−T/2).

The three terms in P are the three complementary edge pairs of the tetrahedron, not six independent measurements. The function P is pointwise invariant under relabeling, and these equations remain necessary without symmetrization. This is the same grouping as straight/crossed partner summaries, but with oriented phase kept until after the complement pair is matched.

## A continuous obstruction at 9.364

The row 0.04484 C + S + 0.97113 P has grid minimum > 0.00047 on the simplex grid with 960 divisions. The integer replay below includes the complete check up to sorted permutations. To cover the *whole* simplex, round each coordinate down to its grid value. The remaining fractional parts lie in a cube and have integer sum; its fixed-sum slice has only binary vertices (two fractional coordinates could be perturbed oppositely). Therefore the original point is a convex combination of nearby grid points, all coordinate displacements bounded by h=T/960. The linear terms in Taylor's theorem cancel in the convex average. The absolute second directional derivative is bounded by [4(1+0.04484)+12(0.97113)]h² <16h², so interpolation loses at most 8h² <0.000762.

A tighter bound uses the three complementary edge pairs. The displacement u satisfies Σu_j=0, hence Σ_(j=1,2,3)(u₀+u_j)²=Σu_j². Thus the actual second directional derivative is bounded by 8.064 h², so the error is at most 4.032 h² <0.000384. That leaves a strictly positive continuous margin, contrary to the three exact moments. All smaller horizons are excluded too: add deterministic time to one port to reach 9.364; it changes a cut character only by a fixed unit phase.

## Four orbits at 9.366

Use a uniformly permuted version of each tuple of proportions

    (0,0,0,1), (0,1/3,1/3,1/3), (0,0,1/2,1/2), (1/12,1/12,1/12,3/4).

Their weights are exact Cramer ratios for the system with columns (1,C,S,P) and target (1,0,0,0). They are approximately (0.00704325,0.53610117,0.27266772,0.18418785). The integer determinant check certifies their strict positivity. Thus this uses only 18 states on a common physical grid and can replace the 9.4 block in the connected-hyperedge gluing construction.

## Reproducible exact signs

All angles in the replay have magnitude <10. The fixed-point Taylor recurrence has rounding <1/U per step, with multiplier at most 100 and at most the first eight multipliers above one. Including input rounding and the tail after degree 120 gives error <10⁻¹⁰ per trigonometric entry (61²·100⁸/U < 4·10⁻¹¹). Hence the grid score error is below 10⁻⁸. The determinant perturbations are <10⁻⁶ by the four-factor expansion with entries bounded by 5; the replay checks each signed determinant exceeds 10⁻⁴ after normalization. Floats in the displayed output are informational only.

```js
const n=960,U=10n**30n;
function trig(x){
 let c=U,s=x,ct=c,st=s;
 for(let j=1n;j<=60n;j++){
  ct=-ct*x*x/(U*U*(2n*j-1n)*(2n*j));
  st=-st*x*x/(U*U*(2n*j)*(2n*j+1n));c+=ct;s+=st;
 }
 return [c,s];
}
function column(p,D){
 let c=0n,s=0n;
 for(const i of p){const [a,b]=trig(D*BigInt(i)*U/(1000n*BigInt(n)));c+=a;s+=b;}
 let q=0n;for(let j=1;j<4;j++)q+=trig(D*BigInt(2*(p[0]+p[j])-n)*U/(2000n*BigInt(n)))[0];
 return [U,c,s,q];
}
const singles=[],pairs=[];
for(let i=0;i<=n;i++){
 const [c,s]=trig(9364n*BigInt(i)*U/(1000n*BigInt(n)));singles.push(4484n*c+100000n*s);
 pairs.push(97113n*trig(9364n*BigInt(2*i-n)*U/(2000n*BigInt(n)))[0]);
}
let min=null;
for(let i=0;i<=n/4;i++)for(let j=i;j<=(n-i)/3;j++)for(let k=j;k<=(n-i-j)/2;k++){
 const l=n-i-j-k;
 const p=singles[i]+singles[j]+singles[k]+singles[l]+pairs[i+j]+pairs[i+k]+pairs[i+l];
 if(min===null||p<min)min=p;
}
if(min<=47n*U)throw Error('continuous certificate failed');
const det=(cols,r=0)=>cols.length?cols.reduce((s,c,i)=>s+(i%2?-1n:1n)*c[r]*det(cols.filter((_,j)=>i!==j),r+1),0n):1n;
const cs=[[0,0,0,960],[0,320,320,320],[0,0,480,480],[80,80,80,720]].map(p=>column(p,9366n));
const den=det(cs), nums=cs.map((_,i)=>det(cs.map((v,j)=>i===j?[U,0n,0n,0n]:v)));
if([den,...nums].some(v=>(den<0n?-v:v)<=U**4n/10n**4n))throw Error('positivity certificate failed');
console.log({gridMinimum:Number(min)/Number(U)/100000,weights:nums.map(v=>Number(v)/Number(den))});

```
