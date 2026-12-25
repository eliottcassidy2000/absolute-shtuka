# Project01 M26042: rational Newton pole weights and the Kummer genus defect

Actual original [M26042 L1851–2250](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L1851-L2250); external reading-edition main unchanged at ebfb7833ed6b1d16a628033b1788a0b22f8dde2b. Next L2251. These are source interpretations and independently proved local polynomial-ring models, not a Lean build, absolute-shtuka construction, or global conjecture proof.

w978357 reads integrality backward from exact positive pole-power scaling; w077187 extends integrality from primary to auxiliary coordinates; w211643 invokes the valuation-ring intersection characterization of integral closure. w419537 turns integral forward/backward charts into equal relative transcendence ranks. w638879 then proves a uniform C d^(um) cardinality bound on the restriction to a prime component of dimension m, via a chosen m-variable chart. w184600 applies it to the divisor bank of a nonzero polynomial, gaining d^u against the n-dimensional fiber bound. w047238 defines the universal polynomial-evaluation pole filter; w180050 is a monic-root valuation bound, w820835 a degree-to-pole bound, w661439 supplies the coarse exponent (1+Σ_j T_j)deg(g) using maximum coefficient degrees T_j, and w127987 upper-bounds the generic span rank by C(H+1)^m.

## 1. Individual Newton weights in arbitrary ordered value groups

Write the monic relation of auxiliary Y_j as
    Y_j^(D_j)+Σ_(i<D_j) a_ji(X)Y_j^i=0.
Define τ_j=max(0,max_{i<D_j:a_ji≠0} deg(a_ji)/(D_j−i)). Give all primary X variables weight one and Y_j weight τ_j. For any polynomial g let W(g) be its maximum monomial weight (ignore zero coefficients). Then w047238(g,ceil W(g)) holds. More precisely, for a common denominator Q of the τ_j,
    v(g)^Q ≤ B^(Q W(g)),   B=max(1,max v(X_i)).
This is valid without adjoining fractional powers to the value group.

Proof: v(a_ji)≤B^deg(a_ji) by w820835. If v(Y_j)^Q>B^(Q τ_j), each lower term has Qth power of its valuation strictly less than that of Y_j^(D_j), by the defining ratio inequality and positivity; no cancellation of the highest-valued term is then possible. Thus v(Y_j)^Q≤B^(Q τ_j). Multiplying over a monomial and taking the ultrametric maximum gives the g inequality. Ceil W bounds in the original group since taking a positive integer power is order-reflecting. If g=0 its bound is automatic.

This refines the coarse shared exponent even for finite nonrational valuation groups and is exact as a universal *coefficient-degree-only* monomial bound: for Y^D=X^a over k(t), put X=t^D,Y=t^a and take the pole at infinity. Then τ=a/D and v(X^rY^s) realizes r+(a/D)s exactly. For particular sums with cancellations, the upper bound need not be equality. One must not infer that the syntactic weighted degree is a canonical filtered rank.

## 2. An exact pole filtration with a persistent arithmetic defect

Take coprime positive integers D,a and the integral curve A=k[t^D,t^a]⊂k(t), chart X=t^D, Y=t^a. It is isomorphic to k[X,Y]/(Y^D−X^a), since the normal monomials X^rY^s, r≥0,0≤s<D, have distinct t exponents. The generic chart degree over k(X) is D (the fraction field is k(t) by Bézout), independent of a.

The pole filter of w047238 on the actual coordinate algebra is exactly
    F_H A = span_k {t^e : e∈<D,a>, 0≤e≤DH}.
Indeed v(t)≤1 gives B=1, whereas v(t)>1 gives B=v(t)^D. At infinity the highest exponent of a nonzero polynomial in t realizes its weight, so this is not just a sufficient bound. Even under the source's universal-evaluation requirement every field-valued point with X,Y nonzero comes from a t in that field by Bézout (and at X=Y=0, t=0); the same valuation argument therefore covers all points. Every exponent in the semigroup has a unique normal form Dr+as with 0≤s<D. At integer height H,
    dim F_H A = Σ_(s=0)^(D−1) max(0, floor(H−as/D)+1).
For H≥ceil(a(D−1)/D), all terms can be summed. The nonzero residues as mod D permute 1,…,D−1, hence
    dim F_H A = D(H+1) − (a+1)(D−1)/2.
Normalization gives B_norm=k[t] with the same chart and degree D and dim F_H B_norm=DH+1. The eventual exact gap is
    dim F_H B_norm−dim F_H A = (a−1)(D−1)/2.
This is the classical two-generator semigroup gap count recovered directly from the arithmetic pole filter. It can grow arbitrarily even at fixed chart degree D and transcendence rank one. For D=2,a=3 the dimensions eventually differ by one; for D=2,a=2r+1 they differ by r. Neither the leading dimension asymptotic, nor generic degree, nor integrality by itself identifies the subleading filtered defect. Frobenius and finite map clocks should not be taken as a replacement for the normalization/toric semigroup register.

## Replay

```js
let checks=0;
for(let d=2;d<=30;d++)for(let a=1;a<=30;a++){
 let gcd=(x,y)=>y?gcd(y,x%y):x;if(gcd(a,d)!==1)continue;
 let H0=Math.ceil(a*(d-1)/d);
 for(let H=0;H<=H0+4;H++){
  let sem=new Set,count=0;
  for(let s=0;s<d;s++){let R=Math.floor((d*H-a*s)/d);
   count+=Math.max(0,R+1);for(let r=0;r<=R;r++)sem.add(d*r+a*s)}
  if(sem.size!==count)throw Error("basis");
  if(H>=H0&&count!==d*(H+1)-(a+1)*(d-1)/2)throw Error("Hilbert");
  if(H>=H0&&d*H+1-count!==(a-1)*(d-1)/2)throw Error("defect");
  checks++;
 }
}
if(checks!==9999)throw Error("census");
```

Three archive roots: [weighted Newton polygon for tournament module moves](https://github.com/eliottcassidy2000/math/commit/e6926ed81c3a442c463b0f0a62ae85da5a754bfe) suggests keeping relative slopes rather than aggregate degree; [integral Pascal determinant's Newton polygon](https://github.com/eliottcassidy2000/math/commit/1ce7f1154006d3a5d45270880ad81ae23b7e3763) separates denominator-scaled valuation weights; [singular alternating compositum weighted filtration](https://github.com/eliottcassidy2000/math/commit/40a6d50ceda864c53e4000a05caff5f1f8782c34) motivates retaining the filtered defect rather than the unfiltered dimension. The prior [tangent-Jordan clock](https://github.com/eliottcassidy2000/absolute-shtuka/commit/84e509c8ecb02aeb4d831610ee8853fd75964b0c) shows a distinct missing scheme-level datum. The two examples do not assert that every source object is monomial or that a complete shtuka is reconstructed.
