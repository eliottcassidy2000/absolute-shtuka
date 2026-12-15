# Higher-order scalar returns: exact digits in the first cyclotomic ramification band

The [prime-order cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ca0173900723aa8314b67ab3e050b2b9bf9a791d/sources/witt-ramified-prime-order-scalar-return-exact-precision.md) concerns a return of order p. Here the return can have order p^b, including b>1. The exact count comes from the distances to all p^a-th roots, not just the deepest logarithm range. This uses the [cyclotomic first-unit/overlap distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cyclotomic-clock-first-digit-and-leading-unit.md) in a different carrier.

Let K contain the p^b-th roots of unity, b≥1, and have absolute ramification index e satisfying
```
(p−1)p^(b−1) <= e < (p−1)p^b.
```
In particular K can be the standard p^b cyclotomic field or an unramified extension of it. Let L/K be unramified cyclic of degree h, with base residue size q. Consider a rank p^a determinant-one projective clock with scalar return λ of exact order p^b. Necessarily a≥b, since its determinant return is one. Write c=e/(p−1) and m=c/p^(b−1) (an integer in [1,p−1]).

**Exact gate.** If p does not divide h, the return is integrally correctable. If p divides h, the exact last good π-adic precision is
```
(a−b+1)e+c.
```
For example over the unramified cubic of Q₃(ζ₉), a rank-nine clock with primitive ninth-root return passes through π⁹ and fails at π¹⁰. The prime-order formula applied with just the rank and e would predict the wrong cutoff 15 if one forgot the order of the return.

## Root-distance calculation and all scalar fiber counts

Normalize the extended valuation by v(π)=1. For j≥1 put c_j=e/((p−1)p^(j−1)); the distance from 1 to any primitive p^j-th root has valuation c_j, since their factors multiply to p at 1 and are conjugate. Define
```
F(d) = d + sum_{j=1..a} phi(p^j) min(d,c_j),
d(k) = least integer d>=1 with F(d)>=k.
```
For an approximate correction x, its residue is necessarily 1, so v(x−1)≥1. All higher-order roots (order >p^b) have distance from 1 of valuation <1 by the ramification assumption; none is a closest root to x. Thus a closest p^a-th root ζ always belongs to μ_{p^b}(K), and its distance from x is an integer valuation d or infinity.

If an exact root is reached there is nothing to bound. Otherwise all other root distances have valuation precisely min(d,v(ζ−ζ′)): when the two terms have equal valuation, a larger resulting value would contradict maximality of d. Multiplying over all roots therefore gives v(x^(p^a)−1)=F(d). Equivalently the full correction-root set at level k is μ_{p^b}(K)·(U_{d(k)}(L)/U_k(L)), where U_s denotes principal units of depth s.

Write j=max{0 ≤ i ≤ b : μ_{p^i} lies in U_{d(k)}}, taking i=0 for the trivial group. The torsion labels modulo U_d form a cyclic group of order p^(b−j) on which the norm is raising to h, because all participating torsion lies in K. The image contains λ modulo U_d precisely if j=b or p∤h. If either holds, exactly one torsion coset works: for j=b the quotient is trivial, and otherwise multiplication by h is invertible. The unit norm U_d(L)/U_k(L)→U_d(K)/U_k(K) is surjective by the residue trace on every graded layer. This proves the exact count of scalar corrections:
```
q^((h−1)(k−d(k))) if d(k)<=m or p∤h;
0 otherwise.
```
These count scalars modulo π^k, not frames. Since F(m)=p^(b−1)m+(a−b+1)e=c+(a−b+1)e, this gives the gate. When p∤h the exact μ_{p^b}(K) norm is already surjective. At k beyond the first cyclotomic band e≥(p−1)p^b, roots of order p^(b+1) can be close to L-valued points; this proof does not replace them by roots inside L.

For an actual scalar clock take u∈O_L^× with norm λ and A diagonal with p^a−1 entries u and last entry u^{−(p^a−1)}. Its determinant is one and all diagonal entries have norm λ. Dividing by any admissible correcting scalar at level k gives a genuine finite étale semilinear action and a determinant-one invariant basis. The archived Witt frame completion preserves marked rows and repairs a determinant; it does not itself supply this scalar norm relation or all-prime absolute-shtuka descent.

## Binary order-four replay

Take K=Q₂(i), π=i−1, and L=K(ω) with ω²+ω+1=0. Here b=a=2, e=2, h=2, so the last good precision is 4. Enumerate the four representatives 0, 1, ω and 1+ω at each successive π digit. For k=1 through 6 the numbers of correcting scalars with target λ=i are 1, 2, 4, 8, 0, 0. Ordinary fourth roots before the norm test number 1, 4, 16, 64, 128, 512.

```js
function gaussianReplay(max=6){
 const add=(x,y)=>x.map((v,i)=>v+y[i]);
 const G=(a,b,c,d)=>[a*c-b*d,a*d+b*c];
 function mul(x,y){
  const [a,b]=G(x[0],x[1],y[0],y[1]),[c,d]=G(x[2],x[3],y[2],y[3]);
  const [u,v]=G(x[0],x[1],y[2],y[3]),[s,t]=G(x[2],x[3],y[0],y[1]);
  return [a-c,b-d,u+s-c,v+t-d];
 }
 const conj=x=>[x[0]-x[2],x[1]-x[3],-x[2],-x[3]];
 const pi=[-1,1,0,0],one=[1,0,0,0],i=[0,1,0,0],zero=[0,0,0,0];
 function equalMod(x,y,k){
   let [a,b,c,d]=x.map((v,i)=>v-y[i]);
   for(let t=0;t<k;t++){
      if((a+b)%2||(c+d)%2)return false;
      [a,b,c,d]=[(b-a)/2,(-a-b)/2,(d-c)/2,(-c-d)/2];
   }
   return true;
 }
 const result=[];
 for(let k=1;k<=max;k++) {
   let S=0,N=0;
   function visit(x,e,j){
     if(j===k){const xx=mul(x,x);if(equalMod(mul(xx,xx),one,k)){S++;if(equalMod(mul(x,conj(x)),i,k))N++;}return;}
     const f=mul(e,pi);
     for(const a of [0,1])for(const b of [0,1])visit(add(x,mul(e,[a,0,b,0])),f,j+1);
   }
   visit(zero,one,0);result.push([k,S,N]);
 }
 return result;
}
console.log(gaussianReplay());
```
