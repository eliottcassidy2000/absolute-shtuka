# A prescribed shallow angular digit forces spill at every depth

Use the [terminal rank-two transpose comparison](https://github.com/eliottcassidy2000/math/blob/05e412fa50a468d5e0dcb4448d440eb28f943ffe/research/ramanujan_angular_transpose_terminal_mixed_layer_digit.md), at ambient depth b≥2 and weight j. Fix the order-p leading word to a nonzero homogeneous binary form f of degree j over F_p, evaluated on the marked projective representatives. Require the leading digits in all other layers to vanish. Let ρ(f) be the least number of weighted powers of linear forms needed for f (one per nonzero projective coefficient). Then for **each individual layer d from 2 through b**, the smallest possible number of nonzero normalized changes mod p^b in that layer is exactly
```text
(p−j) ρ(f).
```
In particular no intermediate layer can be cleared by routing all spill to the top. The sum of spill supports on depths ≥2 is at least (b−1)(p−j)ρ(f). The minimizer for one layer can depend on the layer: the separate optima are **not** asserted simultaneous. The top case agrees with [Lagrange's independent Veronese-rank result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c580c6e4d9ac13758ec25ac0ef5b1afc5d1b776/notes/scalar-angular-terminal-spill-prescribed-word-veronese-rank.md) and [Weil's prescribed-word top bound](https://github.com/eliottcassidy2000/math/blob/1ac64f09225015a91f72bd7e940be6257cd8d400/research/weil_scalar_angular_terminal_prescribed_word_top_spill.md).

## Follow the same input mass through the whole tree

In the terminal notation y=Nw, the block from reciprocal depth e to output depth d is a pullback of F_t^j, times p^(t−1), where t=d+e−b≥1 (and is zero for smaller t). This follows from the explicit inverse: the factors of the two depth weights, after the common normalization, give p^(d+e−b−1). Reduction in the input coordinate sums the coefficients of w_e on the appropriate descendant fibers. The first output layer sees only w_b reduced to level one: if v is that vector of root totals mod p, then f=F_1^j v. Hence at least ρ(f) root directions have nonzero totals.

Fix any output layer d≥2 and one such reciprocal root. Summing w_b over its depth-(d−1) parent fibers recovers that same nonzero root total, so some parent total in it is nonzero mod p. In rank two, that reciprocal parent matches one unique orthogonal output parent. Its child block comes only from e=b and is p^(d−1) times a convolution with ω^j. Mod p the resulting child values are polynomial of degree j with nonzero leading coefficient, since the coefficient is a unit times that parent total. Every contribution from e<b is constant on those output siblings (it uses t<d). If this constant is not divisible by p^(d−1), every child changes. If it is divisible, it adds only a constant term to the child polynomial, which then has at most j zeros. In either case at least p−j different y entries are nonzero mod p^b, because d≤b. Different root directions select different output parents. This is a simultaneous lower bound at all layers regardless of intermediate corrections.

## Exact attainment at a selected layer

Take a shortest representation of f in the elementary angular columns. For every root used, pick one reciprocal parent at depth d−1. Use only w_b and concentrate its total for this root on descendants of that one parent. Choose j+1 of its children at depth d. Require the convolution at j chosen output children to vanish exactly mod p^b, and require the input sum to be the specified coefficient (lifted to an integer unit). These j+1 equations are invertible modulo p by the Vandermonde calculation: the chosen j+1 translated powers form a basis of polynomials of degree ≤j, and specifying j evaluations and the leading coefficient is an isomorphism. The unit determinant lifts the whole system modulo p^b. Assign the solution's weight at each child to any single top descendant, so its pushforward at depth d is exactly the solution. Now the other output children in this fiber are nonzero mod p, and every other output parent at depth d is identically zero because w_e=0 for e<b. The first leading word is unchanged and all other leading digits still vanish. This proves the exact separate minimum.

## Example and replay

For p=5 and j=2, the word f=XY needs two weighted squares, since its quadratic rank is two; explicitly 4XY=(X+Y)^2−(X−Y)^2. Every layer above one therefore needs at least six changed marks. The direct replay attains six at the top for ambient depths 2, 3, and 4, giving support profiles (4,6), (4,8,6), (4,8,8,6) respectively. The middle layers of this *particular top-optimal construction* are not claimed to be optimal.

```js
const out=(()=>{
function run(b){
 const p=5,j=2,M=p**b,mod=x=>(x%M+M)%M;
 function power(a,n){let t=1;while(n){if(n%2)t=t*a%M;a=a*a%M;n=Math.floor(n/2);}return t;}
 const inv=a=>power(mod(a),4*p**(b-1)-1),E=Array.from({length:p},(_,k)=>k?power(power(k,p**(b-1)),j):0);
 const U=Array.from({length:3},(_,k)=>k);
 const A=[U.map(()=>1).concat(1),U.map(k=>E[k]).concat(0),U.map(k=>E[(k+1)%p]).concat(0)];
 for(let i=0;i<3;i++){const l=A.findIndex((r,k)=>k>=i&&r[i]%p);if(l<0)throw Error("pivot");
  [A[l],A[i]]=[A[i],A[l]];const x=inv(A[i][i]);A[i]=A[i].map(t=>mod(t*x));
  for(let k=0;k<3;k++)if(k!==i){const z=A[k][i];A[k]=A[k].map((t,j)=>mod(t-z*A[i][j]));}
 }
 const coeff=A.map(r=>r[3]),parents=[1,-1],weights=[inv(4),-inv(4)];
 const hist=[];
 for(let d=1;d<=b;d++){
  const q=p**d,marks=[...Array.from({length:q},(_,z)=>[1,z]),...Array.from({length:q/p},(_,z)=>[z*p,1])];
  let n=0;
  for(const [x,y] of marks){
   let v=0;
   for(let a=0;a<2;a++)for(let k=0;k<3;k++){
    let z=((x+(parents[a]+k*p**(b-1))*y)%q+q)%q;
    if(z%(q/p)===0)v=mod(v+p**(d-1)*weights[a]*coeff[k]*E[z/(q/p)]);
   }
   if(d===1&&v%p!==x*y%p)throw Error("specified digit");
   if(d>1&&v%p)throw Error("other leading digit");
   if(v)n++;
  }hist.push(n);
 }return hist;
}
return [2,3,4].map(run);
})();
if(String(out)!=="4,6,4,8,6,4,8,8,6")throw Error("spill");
console.log(out);
```

## Archive transfers

- [Signed even-cactus tree flow](https://github.com/eliottcassidy2000/math/commit/f9cdae71e82498d7d614b87fb1d6ce9823e00710): a nonzero aggregate cannot disappear by repartition into child budgets. Here this statement is literal at each reciprocal reduction level.
- [Vandermonde and tournament noncancellation](https://github.com/eliottcassidy2000/math/commit/c4e07d4d49ff4f6cbc43917f90294125431fc9ae): a square interpolation matrix certifies independent named choices. The present determinant is an output-child condition in a scalar chart, not a tournament identity.
- [Exact support decomposition](https://github.com/eliottcassidy2000/math/commit/f23349419026eff9f4f718d2f87533f751a02dfb): a marked support bound is stronger than a count of valuations. Here a leading digit forces support on every level, but a one-layer optimum does not assert simultaneous attainability.
