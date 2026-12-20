# A six-orbit tame F32 witness lowers the strict cutoff to 32

For two binary lanes inside F32² under simultaneous squaring, [Kaczynski excluded degree at most 29](https://github.com/eliottcassidy2000/math/blob/16279dcaf5203f5c87c39498d6019920270bcf3f/research/project11-tame-f32-two-binary-lanes-lower-bound.md). There is an explicit **degree-31** solution, improving the separate trace's degree 32. The optimal strict cutoff is therefore either 31 or 32; degree 30 is not decided here.

Let O(a,b) be the sum of distinct reduced monomials in the simultaneous doubling orbit of (a,b). Positive exponents reduce to 1,…,31; exponent zero stays zero. Choose

    F = X^31 + O(5,26) + O(15,16),
    G = Y^31 + O(11,20) + O(15,16).

Both are invariant and binary-valued, since squaring either values or arguments traverses the same cycle. On binary corners each of the two mixed five-term orbit sums restricts to XY, so they cancel, and (F,G)=(X,Y). The only remaining full-register check is the degree of FG, since the four indicators are 1+F+G+FG, F+FG, G+FG and FG. Multiplying and reducing over F₂ gives no term above degree 31. This check is entirely symbolic and does not need a representation of F32 or a scan of its points.

```js
const red=(e)=>e===0?0:1+((e-1)%31);
const orbit=(a,b)=>{
 const S=[];
 do {S.push([a,b]);a=red(2*a);b=red(2*b);}
 while(a!==S[0][0]||b!==S[0][1]);
 return S;
};
const F=[...orbit(31,0),...orbit(5,26),...orbit(15,16)];
const G=[...orbit(0,31),...orbit(11,20),...orbit(15,16)];
const H=new Set();
for(const [a,b] of F)for(const [c,d] of G){
 const k=32*red(a+c)+red(b+d);
 if(H.has(k))H.delete(k);else H.add(k);
}
if(Math.max(...[...H].map(k=>(k>>5)+(k&31)))!==31)throw Error('product degree');
```

The witness is nonlinear: it uses mixed monomials, unlike separate additive traces. All input support lies on total degree 31. This suggests an exact geometry for the degree-30 exclusion, where those projective-degree terms disappear, but the witness alone does not prove that exclusion. Finite tame point statement only; no integral descent.
