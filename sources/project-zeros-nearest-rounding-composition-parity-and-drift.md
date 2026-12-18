# Which marked rounding maps compose, and at what cost?

The [half-step Gram repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362b46d428c866c49ad4384e53e2f0fc55490357/sources/project-zeros-half-step-dyadic-stability-exact-blocks.md) requires a chart that actually allows the offset. The following calculation places an exact restriction on that permission. A fine-to-coarse rounding tower can preserve either coarse *labels* or coarse *partition cuts*. In an even-ratio nearest tower the two requirements are incompatible, with a sharp tradeoff. This is a property of the named maps, not just their separate squared errors.

## One seam

Write F(x) for nearest rounding to f+δZ, C(x) for nearest rounding to c+ΔZ, and use the upper value at each tie. Let Δ=kδ with integer k≥2. Define

    d = dist(c−f, δZ),
    e = dist(c−f+(Δ−δ)/2, δZ).

Then F∘C=C exactly iff d=0, and C∘F=C exactly iff e=0. For the former, every coarse value lies in a single fine-grid coset, and fine reflection into the nearest fine site moves it by distance d. For the latter, each coarse cut T=c+Δ(j+1/2) moves to the first boundary separating fine outputs below T from the rest, namely

    T' = f + δ(ceil((T−f)/δ) − 1/2).

The difference T'−T is the same for every cut and has magnitude e. This proves both directions including the chosen tie convention. More generally, if two commensurate widths do not have integer ratio, exact C∘F=C is impossible: the entire coarse cut progression would have to lie in the fine cut progression, forcing its step to be a multiple.

Over one period, F∘C differs from C by constant magnitude d, and C∘F differs on exactly the fraction e/Δ of the period, by one coarse step. Their averaged squared errors against C are therefore **d² and Δe**. The same statements apply per unit mass on a fixed input law after averaging a common shift. They are sharp for each fixed relative phase; a uniform input modulo Δ attains the same values for every common shift.

If k is odd, e=d, and both tests can pass together. If k is even, e+d=δ/2. Preserving coarse labels exactly then introduces a fraction 1/(2k) of disagreements in coarse-after-fine; demanding exact coarse-after-fine instead moves every coarse label by δ/2 when rechecked at the fine scale. With nonnegative penalties u,v, the exact optimum for u d²+v Δe over an admissible freely chosen even-seam offset is obtained at d=min(δ/2,vΔ/(2u)) when u>0. If the offset is fixed, the displayed d,e expose the already determined cost rather than allowing a repair.

## A chain: the lost half-steps can add up to almost half a coarse cell

For aligned centers with widths δ₁|δ₂|…|δ_n (successive integer ratios ≥2), let Q_i denote nearest rounding at width δ_i. Then the exact map is

    Q_n∘⋯∘Q₁(x) = Q_n(x+A),     A = (1/2) Σ_(i<n : δ_(i+1)/δ_i even) δ_i.

Indeed pull each final cut backward through the maps. After crossing any row with width δ_(i+1), the cut is an odd half-multiple of that width. In units of δ_i it is an integer if the ratio is even, a half-integer if odd. Applying the displayed cut formula shifts it backward by δ_i/2 or zero respectively. All output labels match at all pulled-back cuts, proving the map identity. For the dyadic ladder δ,2δ,…,Δ this gives A=(Δ−δ)/2. The successive path disagrees with direct coarsest rounding on fraction (1−δ/Δ)/2, approaching one half, whereas just rounding on the fine grid and then directly on the coarsest disagrees on fraction δ/(2Δ). So even though each map is monotone, the extra intermediate charts can make the final disagreement much larger.

Conversely, a nearest tower with grids θ+δ_i/2+δ_i Z puts all partition cuts in the nested grids θ+δ_i Z. Then every coarser read after any finer read equals the direct read. This is exactly the half-step family whose normalized covariance is positive at every pair. Nested *centers* on an even ladder instead force the aligned negative-pair chart up to one shared shift. The two exact requirements pick different geometries. An analogous read of the two diagrams in a marked commutative square must distinguish these labels and cuts, not merely count how many arrows pass.

## Source interpretation

The [original source w734847](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54) defines a **floor** map, for which grid values are themselves cuts and aligned nested floors compose in both senses. Using the interval midpoint as its representative produces precisely the shifted nearest tower above, keeping the same cells but relabeling their output by δ_i/2. The same-object identity w559687 prices these monotone-map differences. The arithmetic question is now specific: which filtration comparisons preserve containment of cuts, and which pin actual grid values so a midpoint relabeling would be illegal? This theorem does not assert that the actual cross-prime steps use one shared chart.

## Exact replay

```js
const q=(x,d,c=0)=>c+d*Math.floor((x-c+d/2)/d);
const dist=(x,d)=>Math.abs(x-q(x,d));
let pairs=0,points=0;
for(let d=2;d<=12;d+=2)for(let k=2;k<=8;k++){
 const D=k*d;
 for(let c=0;c<d;c++){
  let fineAfter=0,coarseAfter=0;
  for(let t=0;t<D;t++){
   const x=t+0.5,F=q(x,d),Ca=q(x,D,c);
   fineAfter+=(q(Ca,d)-Ca)**2;coarseAfter+=(q(F,D,c)-Ca)**2;
  }
  if(fineAfter!==D*dist(c,d)**2 || coarseAfter!==D*D*dist(c+(D-d)/2,d))throw Error("pair");
  pairs++;
 }
}
for(let b=2;b<=5;b++)for(let c=2;c<=5;c++)for(let d=2;d<=5;d++){
 const w=[2,2*b,2*b*c,2*b*c*d],last=w.at(-1);
 const E=w.slice(0,-1).reduce((s,a,i)=>s+((w[i+1]/a)%2?0:a/2),0);
 for(let x=-last;x<=last;x+=0.5){
  if(w.reduce((y,a)=>q(y,a),x)!==q(x+E,last))throw Error([w,x,E]);points++;
 }
}
if(pairs!==294||points!==22016)throw Error("coverage");
```
