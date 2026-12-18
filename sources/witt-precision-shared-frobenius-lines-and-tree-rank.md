# One Witt probe line versus a shared bank across precision

The new degree m=p^r contributes a carry on products of any number of factors. The [fixed-coordinate rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79d6dab7050a5def62f973075de3328adb15d14/sources/witt-higher-precision-multifactor-carry-exact-tensor-rank.md) and the [two-factor mixed-direction construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a2254866ebdd92d505cf3968cf2bb2fbd1b241e/sources/hardy-witt-mixed-direction-carry-perfect-imperfect-ranks.md) can be combined, but they answer different questions from whether one can reuse a common line as precision grows.

## Claim 1: one correction simultaneously minimizes every arity

Let K be a perfect field of characteristic p, and prescribe a nonzero pure coefficient vector c=(c_i) at degree m=p^r. Corrections are arbitrary functionals supported inside the old exponent box. Set a_i=c_i^(1/m) and take the degree-m coefficient after substitution y_i=a_i z. This is an allowed correction: every degree-m monomial except the pure powers already has all its exponents <m. The substitution preserves multiplication of probes and is onto the one-variable truncated algebra, since some a_i is nonzero. It respects the constant/positive splitting. Thus for each t=2,...,m the resulting positive-leg tensor is exactly the pullback of the one-variable carry, with no extra terms; it has the same ranks as that carry, by restricting along a linear section on each leg.

Every other correction has a pure-coordinate restriction with a nonzero top coefficient. Put n=m−t+1; after subtracting one from every positive degree this restriction is lambda(b_1...b_t) on B=K[z]/z^n, with lambda(z^(n−1)) nonzero. The anti-triangular pairing lambda(bc) is perfect. Consequently:

* Over an infinite field, the minimum ordinary tensor rank is (t−1)(n−1)+1, simultaneously for all t with the single line correction above. The same ordinary-rank claim holds individually over finite K with at least (t−1)(n−1)+1 points. The lower bound holds without a field-size assumption. The proof of the fixed-coordinate result applies after scaling the nonzero top coefficient.
* **Every nontrivial bipartition** has minimum flattening rank n, simultaneously for this correction. Multiply within each side to obtain the perfect pairing on B. Those multiplication maps are surjective, by setting all but one input to 1. An arbitrary correction restricts to the same perfect pairing argument on a pure coordinate.
* In a contraction tree (any binary parenthesization of the factors), the minimum size of every cut register is n, and all edges can meet that bound simultaneously. Store the product in B on each edge and apply lambda at the root. Conversely a cut register of size q factors the corresponding flattening through q dimensions. Thus exact one-shot separable rank and recursively composable register width have different budgets.
* The minimum geometric border rank is also n, even in positive characteristic. The flattening gives the lower bound. On B, change one leg by multiplication by a unit and rescale to take lambda=[z^(n−1)]. For the upper bound choose n distinct a_j over the algebraic closure. Solve the Vandermonde system sum_j w_j a_j^s=0 for 0≤s<n−1, =1 for s=n−1. The sum of the n product evaluations at epsilon a_j, weighted by w_j epsilon^(-(n−1)), has no negative powers of epsilon and specializes at zero to the claimed tensor. No factorial division is involved.

At binary degree 8 with four factors, the rank is 13 even though every cut and the border rank cost only 5. The raw 35 positive degree allocations (compositions of 8 into four parts) are neither budget. The single-channel example at t=m is the other extreme. The polytope count does not predict rank.

## Claim 2: Frobenius-unwind the register before comparing precision levels

Now prescribe vectors c^(r) in the same named coordinate frame at any finite collection of degrees p^r. A **shared probe line** has fixed direction v in K^d, meaning y_i=v_i z at every level; its scalar coefficient extractor may be scaled independently per level. A bank of L lines allows linear combinations of their degree-p^r extractors. These substitutions commute with the truncation quotients at all levels. This definition concerns ordinary probe multiplication, not whether the lines respect Witt addition or Lean's certificate spaces.

Write u^(r)=(c_i^(r))_i raised componentwise to p^(−r), using perfectness. The exact minimum number of shared lines is
\[
L_{\min}=\dim_K\operatorname{span}\{u^{(r)}\}_r.
\]
In fact c^(r)=sum_j b_(rj) (v^(j))^[p^r] is equivalent, by inverse Frobenius, to u^(r)=sum_j b_(rj)^(p^(−r)) v^(j). A basis of the latter span supplies all the required lines and coefficients. In particular a single line is enough precisely when the nonzero projective marks unwind to the same point. This is an exact shared-bank count, not an additivity assertion for ordinary tensor rank.

The same rank computes the shared-bank size for *several* requested generators at any one level. Moreover on the maximal-arity carry (t=m) it equals the minimum ordinary tensor rank of all generators stacked with one output leg. Indeed, flattening by the output and reading positive input multi-indices (i,i,...,i) recovers the prescribed coefficient matrix; ordinary rank is at least its matrix rank. The shared-line basis attains the bound, one rank-one input tensor per line, with the output leg carrying the scalar coefficients. The unwound matrix has the same rank as the raw matrix when the level is fixed (Frobenius is a field automorphism). Across different levels, applying distinct entrywise powers to rows need not preserve rank.

For example in K=F8, take a primitive a with a^3=a+1. At levels r=1,2, the two vectors (1,a^2),(1,a^4) have raw rank two but need one line, of direction (1,a). Conversely the same raw vector (1,a) at both levels gives unwound vectors (1,a^4),(1,a^2) and needs two lines. This is an explicit same-address failure across precisions despite pointwise optimality.


### Imperfect fields: retain the coefficient directions as well

The shared-line law extends to any K, without line directions over its perfect closure. For each r work inside E_r=K^(1/p^r). Let beta_(rj) be a K-basis of the finite-dimensional K-span of the entries of u^(r) in E_r, and write u^(r)=sum_j beta_(rj) w_(rj) with w_(rj) in K^d. Then the minimum size of a common K-line bank is exactly the K-rank of the combined list of all w_(rj). Neither this rank nor the span depends on the chosen coefficient bases.

Indeed, writing c^(r) as a weighted sum of pure mth powers of K-lines is equivalent to writing u^(r) in the E_r-span of the same K-lines: the scalar weights on taking mth roots range over all E_r. Membership of u^(r) in an extended K-subspace is equivalent to membership of each w_(rj) in the original K-subspace, by taking the quotient by that subspace and using independence of the beta_(rj). This argument is also valid when the ground field has infinite imperfection degree, since only finitely many coefficient directions are used here. It extends the [single-level extremal-arity field test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fed3bd4c17827cc0f039b11ab285b5e033e6b011/sources/witt-mixed-all-factor-carry-purely-inseparable-rank.md) to a fixed family of lines shared across levels.

For K=F2(T), use raw marks (1,T^2,0) at r=1 and (1,0,T^2) at r=2. The first alone needs only the line (1,T,0). The second alone needs exactly the first and third coordinate directions, since the fourth root of T^2 is a square root of T, outside K. Taken together these three forced K-directions are independent, so the common bank needs three lines, even though the raw marks span only two directions. This example is a statement about the line-bank model, not a lower bound for every nonlinear multi-level representation.

## Related mechanisms, and scope

* The [marked 9/4 tensor chart](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849) likewise separates interpolation sites from the continued local register, but retains a different coefficient and a different integral descent problem.
* The [Pascal binary lanes](https://github.com/eliottcassidy2000/math/blob/d538fba2fcb2e247dc50e8898905a9b5770d595c/research/gilbreath-21-prime-joins-sharp-binary-lane-terminal-states.md) have a power-of-two register under composition. The common mechanism is to prove which states are sufficient for continuation, then distinguish the width of that register from the cost of unfolding all inputs at once. There is no map identifying Gilbreath's integer carry with Witt extraction.
* No operator composition section, coalgebra retraction, cross-prime Frobenius transport, or statement about the actual Lean witness follows from the one-line construction.

## Finite replay

These tests check the interpolation channels and unit removal on all possible partial exponents in two test fields, not the general lower bound. The F8 loop confirms both shared-line examples and the distinct raw/unwound ranks.
~~~js
// Run with Node, or in a JavaScript isolate.
const assert=(x)=>{if(!x)throw Error("failed");};
const F={
 name:"F128", q:128, add:(a,b)=>a^b, neg:a=>a,
 mul:(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&128)a^=131;}return c;}
};
const G={name:"F101",q:101,add:(a,b)=>(a+b)%101,neg:a=>(101-a)%101,mul:(a,b)=>a*b%101};
const pow=(f,a,n)=>{let x=1;while(n){if(n&1)x=f.mul(x,a);a=f.mul(a,a);n>>=1;}return x;};
function solve(f,A){
 const n=A.length;
 for(let j=0;j<n;j++){
  const i=A.findIndex((row,i)=>i>=j&&row[j]); assert(i>=0);
  [A[i],A[j]]=[A[j],A[i]];
  const v=pow(f,A[j][j],f.q-2); A[j]=A[j].map(a=>f.mul(a,v));
  for(let k=0;k<n;k++)if(k!==j&&A[k][j]){
   const a=f.neg(A[k][j]); A[k]=A[k].map((b,l)=>f.add(b,f.mul(a,A[j][l])));
  }
 }return A.map(a=>a[n]);
}
let basisTotals=0,unitTests=0;
for(const f of [F,G]){
 for(let a=1;a<f.q;a++)assert(f.mul(a,pow(f,a,f.q-2))===1);
 for(const m of [4,8,9,16,25])for(let k=2;k<=Math.min(6,m);k++){
  const d=m-k,R=(k-1)*d+1;
  const moment=Array.from({length:R},(_,s)=>Array.from({length:R},(_,a)=>pow(f,a,s)));
  const W=Array.from({length:d+1},(_,b)=>solve(f,moment.map((row,s)=>row.concat(Number(s+b===d)))));
  // Run through every partial degree and every final basis exponent.
  for(let s=0;s<R;s++) for(let b=0;b<=d;b++){
   const c=W[b].reduce((a,v,i)=>f.add(a,f.mul(v,moment[s][i])),0);
   assert(c===Number(s+b===d)); basisTotals++;
  }
  // Independent unit-correction and flattening slice test with nonzero
  // old coefficients. Lambda(x^i)=lambda[i] for degrees <=d.
  const lambda=Array.from({length:d+1},(_,i)=>i===d ? 1 : (13*i*i+7*i+19)%f.q);
  const U=lambda.slice().reverse();
  const V=[1];
  for(let s=1;s<=d;s++)V[s]=f.neg(U.slice(1,s+1).reduce((x,a,j)=>f.add(x,f.mul(a,V[s-1-j])),0));
  for(let s=0;s<=d;s++){
   const v=V.slice(0,d-s+1).reduce((a,b,j)=>f.add(a,f.mul(b,lambda[j+s])),0);
   assert(v===Number(s===d)); unitTests++;
  }
  const H=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>lambda[i+j]??0).concat(i===0?1:0));
  solve(f,H);
 }
}
console.log({basisTotals,unitTests});
const E={q:8,mul:(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&8)a^=11;}return c;}};
const a=2, a2=pow(E,a,2), a4=pow(E,a,4);
assert(a2!==a4 && pow(E,a2,4)===a && pow(E,a4,2)===a);
assert(pow(E,a,4)!==pow(E,a,2));
~~~ 
