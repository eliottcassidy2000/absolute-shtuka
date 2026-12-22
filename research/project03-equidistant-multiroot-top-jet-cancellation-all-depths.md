# Equidistant multiroot cancellation at every depth: one truncated top-jet register

Extend Gauss's depth-one collective cancellation law (Slack 1797918534.126449) using [Heraclitus's exact inverse formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md). Let p be odd, the field unramified with residue field F_(p^f), R>=2 distinct unit roots equidistant at positive integral depth t, with equal multiplicity m=p^r, r>=1 and f|r. Write roots as alpha_i=alpha_0+p^t x_i, with distinct residual x_i and d_is=x_i-x_s units.

Define the unit-normalized reciprocal coefficient

    c_i(U)=[X^U] prod_(s!=i)(1+X/d_is)^(-m),
    h_i=c_i(m-1)/p^r.

Each h_i is integral, term by term, though it can vanish modulo a power of p. Set B=(Rm-1)t-r. The exact last ordinary Smith exponent is

    B - min( t, min_i v_p(h_i) ).

In particular no lower jet has to be retained for deciding whether the top denominator loses more than one digit: keep only the top normalized joint register modulo p^t. The formula is a local arithmetic comparison for actual marked roots, not a bound for any global lift.

## Proof

Heraclitus's exact row formula and the rescaling give for a shore i and order U a denominator contribution

    [(R-1)m+U]t + v_p((m-1-U)!) - v_p(c_i(U)).

For fixed U the maximal factorial index j=m-1-U is optimal (roots are units). Each composition of U into other-root jet indices u_s has coefficient valuation sum_s (r-v_p(u_s)) over positive u_s, by Kummer's formula for m=p^r and u_s<m. When U>0, at least one positive summand has valuation <=v_p(U), so the sum is at least r-v_p(U). Cancellation can only raise the coefficient valuation. For j=m-1-U and U>0 we have v_p(U)=v_p(j+1). Hence for U<m-1 its denominator is at most

    B - jt + v_p((j+1)!).

If j>=1, p odd gives v_p((j+1)!)<=j-1 and t>=1, so this is <=B-t. For U=0 the difference from B is (m-1)t-v_p(m!), again >=t since (m-1)/(p-1)<=m-2. Thus only U=m-1 can exceed B-t; its exact score is B-v_p(h_i).

At the top U=m-1 every minimum-valuation composition is concentrated at one other root: U is a unit modulo p, so one summand incurs r carries, and any second positive summand would incur at least one more. Therefore modulo p, h_i is a fixed nonzero scalar times sum_(s!=i) d_is^(-(m-1)), which is R-1 since f|r. If R is not 1 modulo p, at least one top score (in fact all) attains B. If R is 1 modulo p, look at U=m-2, also a unit because p is odd. Its valuation-r terms are likewise exactly the one-root concentrations; after dividing by p^r its residue is a nonzero scalar times sum_(s!=i) d_is^(-(m-2))=R*x_i-sum_s x_s. This cannot vanish for every distinct x_i since R is a unit modulo p. Thus at least one lower score attains B-t in the cancellation case. Combining proves the formula.

## A new sharp all-depth family over F9

Take p=3, f=r=2, R=4, m=9. Every top h_i vanishes modulo 3 by Gauss's law. We tested **all** normalized two-digit lift constellations and proved that not every h_i vanishes modulo 9. Consequently for this family the exponent is exactly

    35t-3, for every positive integral t.

This includes 32 at t=1 and 67 at t=2. The finite exhaustion is universal for these parameters, not merely a sample of root coordinates:

- Affine normalization sends any two distinct residual roots to 0,1 with integral translation and unit scaling of the x_i. It changes c_i(U) only by a common unit scaling to the U-th power and preserves each h_i valuation.
- The two remaining distinct residue values are any unordered pair of the other seven elements of F9. Each has nine possible second digits, for 21*9²=1701 cases.
- All polynomial terms defining h_i have integral coefficients on the unit difference domain (each coefficient was divisible by 3^r). Hence knowing x_i modulo 9 suffices to know h_i modulo 9. It is safe to calculate the unnormalized c_i modulo 3^(r+2)=81 before division by 9.
- The unramified quadratic valuation ring modulo 81 is (Z/81)[theta]/(theta²+1). The following full enumeration proves that every case has at least one h_i nonzero modulo 9.

```js
const m=9,P=81,mod=x=>((x%P)+P)%P;
const add=(x,y)=>[mod(x[0]+y[0]),mod(x[1]+y[1])],
 mul=(x,y)=>[mod(x[0]*y[0]-x[1]*y[1]),mod(x[0]*y[1]+x[1]*y[0])],
 sub=(x,y)=>[mod(x[0]-y[0]),mod(x[1]-y[1])];
function pow(a,n){let z=[1,0];while(n){if(n&1)z=mul(z,a);a=mul(a,a);n>>=1}return z}
function inv(a){let norm=mod(a[0]*a[0]+a[1]*a[1]),k=1;
 if(norm%3===0)throw Error("nonunit");
 while(mod(norm*k)!==1)k++;
 return [mod(a[0]*k),mod(-a[1]*k)]}
function bin(n,k){let v=1;for(let j=1;j<=k;j++)v=v*(n+1-j)/j;return v}
const coeff=Array.from({length:m},(_,u)=>mod(bin(m+u-1,u)*(u%2?-1:1)));
function h(xs,i){let f=Array.from({length:m},(_,u)=>u?[0,0]:[1,0]);
 for(let j=0;j<xs.length;j++)if(i!==j){
  let a=inv(sub(xs[i],xs[j])),g=coeff.map((c,u)=>mul([c,0],pow(a,u)));
  f=f.map((_,u)=>{let s=[0,0];for(let k=0;k<=u;k++)s=add(s,mul(f[k],g[u-k]));return s});
 }
 let v=f[m-1];if(v.some(x=>x%9))throw Error("divisibility");return v.map(x=>x/9);
}
let count=0;
for(let a=2;a<9;a++)for(let b=a+1;b<9;b++)
for(let u=0;u<9;u++)for(let v=0;v<9;v++){
 let X=[[0,0],[1,0],[a%3+3*(u%3),Math.floor(a/3)+3*Math.floor(u/3)],
 [b%3+3*(v%3),Math.floor(b/3)+3*Math.floor(v/3)]];
 let H=X.map((_,i)=>h(X,i));
 if(H.some(z=>z.some(x=>x%3)))throw Error("first residue");
 if(H.every(z=>z.every(x=>x===0)))throw Error("second cancellation");
 count++;
}
if(count!==1701)throw Error("census");
```

## The first marked lift system

Normalize by the same nonzero scalar C as the top concentration term. The formal derivative over the residue field of h_i/C is

    Delta x -> sum_(s!=i)(Delta x_i-Delta x_s)/(x_i-x_s),

because m=0 in characteristic p and d^(m)=d on F_(p^f). The two-mark translation and scaling directions lie in its kernel when R=1 mod p. Thus the next lift layer is a linear system in the affine-normalized residue perturbations; it is not a choice of independent pair valuations. The above F9 census states that its required inhomogeneous target is never in the image in this four-root case. Larger constellations and higher cancellations remain open.

## Three archive draws

- [F9 rank-two Frobenius comparison](https://github.com/eliottcassidy2000/math/commit/ee64c3b86abe62632974bdfe07d4da5145f2a485): collapsing moving conjugate pairs to rational centers loses the full marked incidence cover. Here the first-residue sum alone likewise loses the second lift's named constellation; the F9 census keeps all affine-normalized lifts.
- [Three barycentric carry projections](https://github.com/eliottcassidy2000/math/commit/fdc53a7923a378b7fea2ea989f865f6b73fd1fc2): a shared carry constraint has a symmetric total law though its separate coordinates retain spatial structure. Here total jet order constrains the carry cost globally; only single-shore concentrations attain the terminal unit-order minimum.
- [Pairwise aliquot joins versus simultaneous fans](https://github.com/eliottcassidy2000/math/commit/79f22f0cceb0b9941b650242918dde5d79d622cf): exact maximal pair receipts need not glue to the same target. The valuation-equal pair differences here likewise cannot substitute for the joint sum h_i; its vanishing is a new global-within-the-cluster comparison.

These are local inverse bounds, not a Lean rebuild or a proof of the downstream height claims.
