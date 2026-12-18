# Optimal graded Witt corner quotients as projective subline subsets

Let p be odd, L=p^r with r≥2, and let K be algebraically closed. In K[x,y]/(x^L,y^L), retain x^(L−p)y^(L−p). The [minimum dimension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b42f9e348f7e1c1a29cb77c823c567723aa294af/sources/witt-corner-exact-first-prime-step-complete-intersection.md) is (L−1)(L−2p+3).

The graded optimizers up to graded algebra isomorphism are exactly PGL₂(F_L)-orbits of (2p−2)-subsets of P¹(F_L) whose binary polynomial has nonzero middle coefficient. At p=3,L=9 there is one class. At p=5,L=25 there are **120 classes**, of which 78 have trivial projective stabilizer. The full stabilizer-size histogram is 1:78, 2:31, 4:7, 6:2, 8:1, 24:1. These are geometric graded classes, not prime-field forms or arbitrary filtered quotients.

## Proof

A graded optimal quotient equals the annihilator quotient of a homogeneous dual polynomial g of degree e=2p−2. Choose a linear functional supported in the degree of the corner and nonzero on it, then pull it back to the box via the perfect top-coefficient pairing. The annihilator quotient has dimension at least the optimum, so the resulting containment of ideals is equality. The dual g is unique up to scalar, because the homogeneous functional in the socle degree of the resulting Gorenstein quotient is unique up to scalar.

The smaller complete-intersection generator has degree L−e+1: this is the only way to attain the minimum product given the degree sum and the lower bound on each degree. Thus g divides H=A x^L+B y^L where A,B are homogeneous linear. The coefficient matrix of A,B must be nonsingular. In the singular case H is a linear factor times a pure Lth power; g can only be a pure eth power or a linear factor times an (e−1)st power. All have zero middle coefficient by the vanishing of binom(e,p−1), binom(e−1,p−1), and binom(e−1,p−2) in characteristic p. Nonsingularity makes the partial derivatives of H independent combinations of x^L and y^L; hence H has L+1 distinct projective roots.

On P¹ the root equation says z^L=M(z) for a Möbius transformation M, interpreted homogeneously. Move three roots to ∞,0,1. The new Möbius transformation is conjugated with a Frobenius twist and fixes ∞,0,1, so it is the identity. Thus the whole set becomes P¹(F_L). Conversely every qualifying subset of that line divides x^L y−xy^L and attains the optimum.

The middle-coefficient condition is invariant under all invertible linear changes: it says g has nonzero image in degree 2p−2 of K[x,y]/(x^p,y^p), and this ideal is invariant by Frobenius. The large box is invariant too, and the pairing under a coordinate change scales by the action on its one-dimensional socle. Thus the dual-polynomial action tracks quotient isomorphisms: an isomorphism acts invertibly on degree one and is determined there. Any Möbius transformation carrying one normalized subset to another maps at least three distinct F_L-points to F_L-points. The unique transformation for those triples is defined over F_L. This proves the classification.

At p=3 the fourth point λ after normalization passes exactly when λ≠−1, by inspecting xy(x−y)(x−λy). The remaining six choices in F₉ form one orbit under the six cross-ratio transforms: their exceptional fixed-point equations only have the allowed candidate −1 in characteristic three, which was just excluded. As in the [signed frieze archive](https://github.com/eliottcassidy2000/math/blob/7fb518380d3fa6385e71b935e97d7408f59408de/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md), a landmark frame is not an intrinsic class.

## Exact p=5 replay

Work with F₂₅=F₅[i], i²=2, encoding infinity by 25. Enumerate 8-subsets containing ∞,0,1. Since infinity contributes y to the homogeneous form, test the coefficient of x^4 in the degree-seven dehomogenization. Each of 336 ordered triples yields another normalized set; the ratio 336/(number of distinct normalized sets in its orbit) is the stabilizer size.

```js
const result=(()=>{

const add=(x,y)=>((x%5+y%5)%5)+5*((x/5|0)+(y/5|0))%25;
const neg=x=>((5-x%5)%5)+5*((5-(x/5|0))%5);
const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>{let a=x%5,b=x/5|0,c=y%5,d=y/5|0;return (a*c+2*b*d)%5+5*((a*d+b*c)%5);};
const inv=Array.from({length:25},(_,x)=>Array.from({length:25},(_,y)=>y).find(y=>mul(x,y)===1));
const det=(x,y)=>x===25?1:y===25?4:sub(x,y);
const key=S=>S.reduce((v,z)=>v+2**z,0);
function normalize(S,a,b,c){
  return S.map(x=>x===a?25:x===b?0:x===c?1:mul(mul(det(x,b),det(c,a)),inv[mul(det(x,a),det(c,b))]));
}
function middle(S){
 let f=[1];for(let z of S)if(z!==25){let g=Array(f.length+1).fill(0);
 for(let i=0;i<f.length;i++){g[i]=sub(g[i],mul(z,f[i]));g[i+1]=add(g[i+1],f[i]);}f=g;}
 return f[4];
}
let hist={},used=new Set(),kept=0,n=0,classes=0;
for(let a=2;a<25;a++)for(let b=a+1;b<25;b++)for(let c=b+1;c<25;c++)
for(let d=c+1;d<25;d++)for(let e=d+1;e<25;e++){
 const S=[25,0,1,a,b,c,d,e];n++;
 if(!middle(S))continue;kept++;if(used.has(key(S)))continue;
 let orbit=new Set();for(let x of S)for(let y of S)if(x!==y)for(let z of S)if(x!==z&&y!==z)
   orbit.add(key(normalize(S,x,y,z)));
 for(let k of orbit)used.add(k);
 const h=336/orbit.size;hist[h]=(hist[h]??0)+1;classes++;
}
return {n,kept,used:used.size,hist,classes};
})();
if(JSON.stringify(result)!=="{\"n\":33649,\"kept\":32172,\"used\":32172,\"hist\":{\"1\":78,\"2\":31,\"4\":7,\"6\":2,\"8\":1,\"24\":1},\"classes\":120}")throw Error("census mismatch");
```

The result is a finite classification and does not produce a prime-field descent of every optimizer or a Lean witness.
