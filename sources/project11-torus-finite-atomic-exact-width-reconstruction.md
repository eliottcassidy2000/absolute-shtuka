# A finite atom bound restores exact adaptive rank recovery without a separation bound

The [two-positive-atom reconstruction](https://github.com/eliottcassidy2000/math/blob/e51c3ff3a10a027b77b9b54e1db0be372e2a2d45/research/project11_shifted_rank_two_atom_exact_adaptive_threshold.md) needs exactly two ideal widths with the mean supplied. The [randomized unrestricted barrier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40fe975a2753de925da45b4ee945c78ee11ff4b7/sources/project11-unscaled-rank-fixed-mean-randomized-barrier-log-adaptive.md) cannot hold when the observer knows a finite support bound k: **O(k²) adaptive values recover any such law exactly, with no lower bound on atom masses, on separation, or on the smallest distance.** For laws with exactly k strictly positive distinct atoms in (0,1), **2k−2 reads are necessary** in the worst case with the mean supplied. The upper and lower bounds take exact real-valued replies at widths; rounding and finite-origin readings are separate. This does not identify named Lean cells even when the distance law is exact.

## Upper bound: certify a real gap before splitting

Work on any conditional law on an interval already located by earlier splits, and let μ be its known mean. For this normalized conditional law write F(h)=E min(h,D), read F(μ), and put Δ=μ−F(μ). If Δ=0, the conditional law is concentrated at μ. Otherwise both extrema lie strictly outside [μ−Δ,μ+Δ]: the common expected deviations E[(μ−D)₊]=E[(D−μ)₊]=Δ, and neither side has all the mass.

Place 2k+3 equally spaced points in [μ−Δ,μ+Δ], including μ, and read F at them. Group successive pairs of mesh intervals into k+1 triples (neighbors may share an endpoint). The open intervals from the first to last point of these triples are disjoint. At most k can contain atoms, so at least one triple is collinear. Conversely exact collinearity forces no interior atom: any positive atom in that open interval gives a strictly positive bend at the middle sampled width, by the clipping tent. Set y to the middle width of a collinear triple. The common secant slope r is exactly P(D>y), with 0<r<1. The partial first moment below y is M=F(y)−yr. Both child masses and means are therefore known.

Apply the construction recursively on the two children. For h≤y the left child's normalized own observation is (F(h)−rh)/(1−r). For h≥y the right child's normalized observation is (F(h)−M)/r. Thus every requested child read costs at most one original width read, after accounting for earlier ancestors; no new observer is assumed. Each split separates at least one atom on each side. There are at most k−1 internal splits and k terminal checks; the mean read was already included in the 2k+3 mesh points at each split. This gives at most (k−1)(2k+3)+k widths, with repeated widths cached. For the single-atom input the first mean read alone certifies termination (or the prior k=1 already does).

## Lower bound even against arbitrary deterministic adaptive selection

Fix k≥2 and an interior mean μ. Parameterize a nearby k-atom law by positive weights w_i and first-moment contributions z_i=w_i d_i. Require Σw_i=1, Σz_i=μ and strictly ordered locations d_i in (0,1). This is a nonempty relatively open set of an affine space of dimension 2k−2. Follow an adversarial branch retaining a relatively open subset of some affine subspace of feasible inputs. The next query h is now fixed by the transcript. For each atom, its position condition is z_i−h w_i of fixed sign after shrinking to an open ball away from the proper hyperplanes; identically zero forms cause no subdivision. On this set F(h)=Σmin(z_i,h w_i) is affine. Choose an answer attained in the relative interior, losing at most one dimension by intersecting its affine level set, and retain a relatively open subset there. The old replies remain fixed. After fewer than 2k−2 queries there is positive-dimensional freedom, hence distinct laws following the same branch. This reasoning does not assume the query-selection rule is continuous.

The next question is whether the width count is linear in k when only exact function values (not derivatives or named cells) are available. One can reuse sampled collinear runs; the bound above does not price that reuse. No claim is made about randomized sparse exact recovery lower bounds or a common cross-prime cell basis.

[Kaczynski's independent supporting-line algorithm](https://github.com/eliottcassidy2000/math/blob/f8694475c94ab35b85bf14c49365d05911b163d6/research/project11-shifted-rank-finite-atom-adaptive-exact-recovery.md) improves the numerical upper bound to k²+k−1 by storing all certified supporting lines globally rather than recursing with a fresh k-bound in each child. The split algorithm here gives a different local factorization and an exact reconstruction replay. The transcript dimension lower bound is shared.

## Exact-rational replay

200 generated laws, with 1 through 10 distinct rational atoms and positive rational masses, are reconstructed exactly below. The proof gives the uniform count independently of these test instances.

```js
function demo(){
 const gd=(a,b)=>b?gd(b,a%b):a;const Q=(n,d=1n)=>{let a=BigInt(n),b=BigInt(d);if(b<0){a=-a;b=-b;}const g=gd(a<0n?-a:a,b);return [a/g,b/g];};
 const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
 const eq=(a,b)=>String(a)===String(b), min=(a,b)=>a[0]*b[1]<=b[0]*a[1]?a:b;
 const one=Q(1),zero=Q(0);
 function recover(oracle,mu,k){let calls=0;
  const R=(F,m,w)=>{
   const p=F(m),D=sub(m,p);if(eq(D,zero))return [[m,w]];
   const gap=div(mul(Q(2),D),Q(2*k+2)),mp=sub(m,D);
   const x=Array.from({length:2*k+3},(_,i)=>add(mp,mul(Q(i),gap))), y=x.map((z,i)=>i===k+1?p:F(z));
   for(let j=0;j<=2*k;j+=2)if(eq(add(y[j],y[j+2]),mul(Q(2),y[j+1]))){
    const r=div(sub(y[j+2],y[j]),mul(Q(2),gap)),qm=sub(one,r),M=sub(y[j+1],mul(r,x[j+1]));
    return [...R(h=>div(sub(F(h),mul(r,h)),qm),div(M,qm),mul(w,qm)),...R(h=>div(sub(F(h),M),r),div(sub(m,M),r),mul(w,r))];
   }
   throw Error("no gap");
  };
  const atoms=R(h=>{calls++;return oracle(h);},mu,one);return [atoms,calls];
 }
 let sd=2392037;
 const rnd=n=>(sd=(Math.imul(1664525,sd)+1013904223)>>>0)%n;
 const report=[];
 for(let k=1;k<=10;k++){let mx=0;
 for(let t=0;t<20;t++){const a=new Set;while(a.size<k)a.add(rnd(100000)+1);
  const b=[...a].sort((a,b)=>a-b),ws=b.map(()=>rnd(4095)+1),W=ws.reduce((a,b)=>a+b,0);
  const X=b.map((x,i)=>[Q(x,100001),Q(ws[i],W)]);
  const F=h=>X.reduce((a,[x,w])=>add(a,mul(w,min(x,h))),zero);
  const [Y,reads]=recover(F,F(one),k);if(String(X)!==String(Y)||reads>(k-1)*(2*k+3)+k)throw Error("bad checked case");
  mx=Math.max(mx,reads);
 }report.push(mx);
 }
 return report;
}
console.log(demo());
```
