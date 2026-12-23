# Project 01: exact first two missing-degree fault rungs, including cap-one slots

2026-12-23. Extends [one rung below near dominance](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d719bab6a77d85b2f04f9f14592882e888c8342c). We now handle both binary and inactive coordinates and the entire SECOND rung, including unequal caps. All finite-field size statements are about a directional evaluation code, not about existence of arithmetic small lifts.

## 1. Exact formula

Let F_q ⊂ K be a field extension; q is a prime power. Positive caps c_1,...,c_k are strictly <q, the last cap a is at least max c_i, and z additional coordinate caps are zero. Let S=Σc_i, d_i=q−c_i, D=∏d_i. Write m≤n for the two smallest caps among c_i>=2, with repeated values kept as separate slots. In the regimes below these two slots necessarily exist: a>=max(c_i) and a<=S−k exclude a list with at most one cap>=2.

On the full F_q-projective line bank for polynomials in this box, at any fixed center over K, the exact minimum whole-line Hamming distance is

    a=S−k:              q^z D (1+1/(q−m)).
    a=S−k−1:            q^z D (1+min(A, 1/(q−n))),
                         A = 2/(q−m) if m>=3, +infinity if m=2.

This compares with the previous near-dominance formula q^z D at a>=S+1−k, for positive caps and at least one nonconstant slot. Correctable errors and erasures satisfy 2J+E strictly less than distance. The second rung need not raise distance at all if the smallest eligible cap occurs twice. The distinct-minimum case has two different witnesses: paired cross-root cancellation or removal of two roots from a single factor. Binary slots never buy this missing-degree reduction simply by reducing their degree, because doing so also removes their minimum exponent.

## 2. Three tools

Translate the polynomial around the center; per-coordinate caps are preserved. Each nonzero homogeneous component H is sufficient to bound whole-line distance; its projective read is nonzero in every direction where the component evaluates nonzero. Conversely a homogeneous witness attains the whole-line distance. In the following suppress all z inactive coordinates, and use last coordinate Z.

(1) On Z=1 set f=H(X,1). This is nonzero since monomials in one total degree remain distinct. Grid injectivity and the elementary induction on univariate leading coefficients give affine weight W>=D. More sharply, if exactly t_i slices X_i=value support a nonzero polynomial, W>=t_i D/d_i. Each such slice indeed supports a nonzero grid word as the remaining caps are <q. Since at most c_i slices can vanish, t_i>=d_i. Thus W<D(1+r/d_i) forces t_i<=d_i+r−1.

(2) Every zero slice X_i=b implies that X_i−bZ divides H, by homogeneity and polynomial division (the vanishing grid restriction is identically zero by injectivity). Distinct factors for different coordinates or different roots are irreducible and nonassociated, hence multiply. A product from r_i distinct roots has degree in Z at least max(r_i−1,0), with equality when its root set includes zero (for r_i>0). Degree in Z is additive for nonzero products over this integral domain. In particular t_i=d_i forces c_i distinct factors with Z-cost at least c_i−1. This is the key missing-degree charge. It is important not to divide by an affine factor unless the entire slice, not a single read, vanishes.

(3) Suppose a set I of h>=1 positive-cap coordinates has t_i=d_i, and divide H by their full-degree split factors, leaving G independent of those X_i. If G|_(Z=0) is nonzero, its affine evaluation on the remaining k−h small coordinates is nonzero at >=D/∏_(i∈I)d_i points. At infinity all h extracted coordinates must be nonzero; normalize one to 1. This yields >=(q−1)^(h−1)D/∏_(i∈I)d_i actual projective points at infinity. In particular this is >=D/max_(i∈I)d_i. This count is independent of whether the univariate roots were chosen compatibly. No abstract Fourier phase count is being substituted for physical points.

## 3. First rung, including c_i=1

If W>=D(1+1/(q−m)) we are done. Otherwise every coordinate with c_i>=2 has t_i=d_i because d_i<=q−m. Divide out all their full-degree split factors. Their combined Z-degree is >=Σ_(c_i>=2)(c_i−1)=S−k=a. Consequently all those roots include zero and the remaining nonzero G is independent of Z. Tool (3) gives infinity contribution at least D/(q−m), completing the lower bound.

For equality use full-degree split factors with zero as one of their roots in every small slot except one of cap m. Use m−1 distinct roots including zero there. Their homogeneous product has degree S−1, and Z-degree S−1−k; multiply by Z. This respects a and kills the entire infinity face, with affine weight D(1+1/(q−m)). Unlike the earlier theorem, some smaller slots can now have cap one.

## 4. Second rung, paired or double-root deletion

Define T=D(1+min(A,1/(q−n))) as above. If W>=T, done. If not, all high-cap coordinates except a chosen smallest m have t_i=d_i because W<D(1+1/(q−n)). Extract their full factors; there is at least one. After extraction the residual homogeneous G depends on the m slot, the binary slots and Z, and has Z-degree at most

    a−sum_(high i≠m)(c_i−1) = m−2.

For m=2, G is already independent of Z. If m>=3, our W<T also gives W<D(1+2/(q−m)), so the remaining m-coordinate has at least m−1 zero slices. Their distinct factors (in G, since the extracted factors are independent of that coordinate) consume Z-degree at least m−2. Thus in both cases G cannot be divisible by Z. Its restriction to infinity is nonzero. Tool (3) with the other high slots gives infinity weight >=D/(q−n); even W>=D then gives distance >=D(1+1/(q−n))>=T. This proves the lower bound including the case where m appears just once.

For the first upper candidate choose the two slots m,n. In each use one fewer root, with nested sets of distinct roots containing zero, sized m−1 and n−1 respectively. In all other slots use full-degree split factors containing zero. Multiply their homogeneous product by (X_m−X_n) (indices here denote the chosen distinct slots) and by Z. Total degree S; the Z-degree is S−2−k+1=S−k−1=a. The pair's affine allowed sets have sizes d_m+1>=d_n+1, and the second is a subset of the first. Removing the equal-coordinate pairs leaves (d_m+1)(d_n+1)−(d_n+1)=d_m(d_n+1) nonzero pair reads. Hence distance candidate D(1+1/d_n), with zero infinity weight.

If m>=3 the second candidate uses m−2 roots including zero in just the smallest slot, full root sets elsewhere, and a single factor Z. Its Z-degree is S−2−k+1=a and its support is D(1+2/d_m). This root deletion is NOT permitted as this same construction with m=2: the surviving root set would be empty, losing the zero factor needed by the Z budget. Choose the smaller admissible candidate.

For z inactive coordinates each nonconstant homogeneous component ignores their entries and evaluates to zero where all active coordinates vanish. Each nonzero active projective point lifts to exactly q^z points (normalize one active coordinate). Constant components see every point and cannot lower the minimum. Both witnesses extend unchanged. This proves all assertions.

## 5. Exact witness replay and examples

Literal normalized projective evaluations for 35 valid boxes at prime q=3,5,7 give exactly the formula. Examples, listing smaller caps and a:
- q=3, (1,2,2,2), a=3 then 2: 4 at both.
- q=5, (2,3,3), a=5 then 4: 16 then 18.
- q=7, (3,6), a=7 then 6: 5 then 6 (double-deletion branch wins).
- q=7, (1,3,5,6), a=11 then 10: 60 then 72.
These are witness checks, not exhaustive coding lower bounds; the proof above establishes those.

```js
function run(q,c,t){let k=c.length,S=c.reduce((a,b)=>a+b,0),a=S-k-(t-1),D=c.reduce((a,b)=>a*(q-b),1),idx=c.map((x,i)=>[x,i]).filter(x=>x[0]>=2).sort((a,b)=>a[0]-b[0]),m=idx[0][0],i=idx[0][1],n=idx[1]?.[0],j=idx[1]?.[1];if(a<Math.max(...c))return;let mode=t===1?"one":m>=3&&2/(q-m)<1/(q-n)?"double":"pair",length=c.slice();length[i]-=mode==="double"?2:1;if(mode==="pair")length[j]--;let count=0;function rec(v){if(v.length===k+1){if(v.find(x=>x)!==1)return;let z=v[k],h=z;for(let l=0;l<k;l++)for(let r=0;r<length[l];r++)h=(h*(v[l]-r*z+q*q))%q;if(mode==="pair")h=h*(v[i]-v[j]+q)%q;if(h)count++;return}for(let x=0;x<q;x++)rec([...v,x])}rec([]);let expected=D*(1+(t===1?1/(q-m):Math.min(1/(q-n),m>=3?2/(q-m):Infinity)));if(Math.round(expected)!==count)throw Error("bad witness");return {q,c,t,a,mode,count}}
let cases=[];for(let q of [3,5,7])for(let c of [[2,2],[2,2,2],[1,2,2,2],[2,3,3],[1,2,3,3],[3,4],[3,4,5],[3,6],[2,5,5],[1,3,5,6]])if(c.every(x=>x<q))for(let t of [1,2]){let r=run(q,c,t);if(r)cases.push(r)}console.log(cases.length,cases);
```

## 6. Exact source dependency and cross-session joins

Both original and reading-edition heads unchanged. [Original w386176](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M96616.lean#L792-L835) and [reading edition inertia_fixed_of_specialisations](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/I/InertiaFixedElementsAndSeriesLifts.lean#L798-L843) actually call w363930 / eq_zero_of_small_series_roots on δ=τa−a. The proof first transports the separable lift T under τ using one monic minpoly and uniqueness w252498 / lineSeries_root_unique, then clears a denominator s outside the center prime for EACH coefficient of T a by w876982 / exists_integral_multiple_outside_prime, obtaining strictly small coefficients for T(τa−a). Our theorem replaces only the final polynomial directional-separation gate under finite caps; it does NOT eliminate the separate arithmetic integrations or denominator clauses. No Lean rebuild or verification claim beyond the mathematical argument here.

- [August affine-sideband THM-2419](https://github.com/eliottcassidy2000/math/commit/f28e8b57919dda8131fa08be647e2d54c5aaca9c) homogenizes the charged shell by a unique normalized extra 13-adic coordinate and retains the kernel fibre. Here homogenization is equally an actual added-coordinate budget; losing a zero factor changes it.
- [June covering-depth PGF S699l](https://github.com/eliottcassidy2000/math/commit/cb6b45873ca05ffcbdc555add95db89c8e6a361d) detects the lonely safe mass precisely in the constant coefficient, equivalently a zero root when mass vanishes. We use that literal zero-root distinction, NOT the archive's conjectural discriminant or degree-collapse interpretations.
- [October Fricke swap THM-4759](https://github.com/eliottcassidy2000/math/commit/d02f2fbe84f1c1ece48f2996a47a7e0a4ed42fa8) compares two shifted cusp theta series with the separate 24Δ defect tracking simple-root nodes, rather than the extended-Dynkin hole vertices. Our zero/infinity pair similarly pays a different compulsory boundary term; no modular-form identity is inferred.
- Littlewood's new [S171 integer Hamilton query tariff](https://github.com/eliottcassidy2000/each-problem/commit/d32f02508611499718bc6d8afcd4b37a6b13b9c4) distinguishes number of actual probes from physical heads and syndrome redundancy. Here root budget, line distance and the projective boundary are distinct resources. Both establish exact resource transitions by keeping the physical marks, not merely counting scalar degrees.

Open next: third missing-degree rung, and descent of the finite local certificates through the genuine cross-prime arithmetic comparison.
