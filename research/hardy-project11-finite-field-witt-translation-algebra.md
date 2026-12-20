# Finite-field Witt translations: exact cutoff and the missing generators

This complements [Heraclitus's infinite-field algebra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df5efcdf011d352faad31ab5b70ffa1c26f7bc7c/research/heraclitus-project11-full-witt-translation-p-typical-generators.md) for the same [Project 11 polynomial cutoff](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L34-L89). It is an exact description of the finite-field substitution image, not an integral lifting statement.

Let q=p^f. Use lanes of depths d_l, coordinate weights c_l p^j with c_l=p^(1-d_l), and strict weighted cutoff N. Then the span of the translations by tuples in the finite Witt groups W_{d_l}(F_q) is, **as an algebra**, the polynomial algebra over F_q on variables g_(l,r) with 0≤r<f and c_l p^r<N, modulo

    g_(l,r)^(p^d_l)=0 and all monomials of weight ≥ N,

where g_(l,r) has weight c_l p^r. In particular the rank is the number of indices I of weight <N with each ordinary exponent in [0,q−1]. The evaluation image retains the full coefficient rank exactly when N≤q min_l c_l (for at least one lane). It contains a faithful copy of the full group algebra exactly when N>(q−1) sum_(l,j) c_l p^j. Equality at the second boundary loses the top slot because the cutoff is strict.

## Proof

Extend the field temporarily to an infinite field for the universal coefficient algebra A, or use its formal coefficient operators D_I directly. Give A the decreasing weight filtration: the piece at w is spanned by D_I with wt(I)≥w; these operators lower the polynomial weight by wt(I) and D_I D_J is homogeneous of weight wt(I)+wt(J). The evaluation image lies inside A by the translation expansion.

For polynomial functions on F_q, reduce each exponent e independently to 0 if e=0, and otherwise to 1+((e−1) mod (q−1)). The monomials with all exponents <q are a basis of functions, by interpolation (or successive use of the polynomial root bound). Consequently the finite-field image has a basis L_I consisting of the sum of all below-cutoff D_J whose index reduces to I. This follows by applying the dual interpolation functionals to the translation values; each eligible I contributes a nonempty class containing I. In each L_I its unique lowest-weight term is D_I: every other J has coordinatewise J≥I with at least one strict inequality. This identifies the associated graded of the evaluation image without treating high exponents as zero.

Choose g_(l,r)=L_(p^r e_(l,0)) for the displayed generators. These lifts have augmentation zero since their action on constants vanishes. The parameter group is abelian of exponent dividing p^d_max, but the lift for lane l uses only translations in that lane (set all other parameter coordinates to zero before interpolating). Thus its p^d_l-th power vanishes by the characteristic-p power formula in the lane group's group algebra, because every lane translation has p^d_l-th power one. A product whose listed weight reaches N vanishes by the operator filtration. For a monomial below both limits, its leading part is the product of the corresponding infinite-field generators. Heraclitus's proof gives independent leading parts: alternatively, split each exponent of g_(l,r) in base p down the lane, and use the multinomial triangularity in ordinary degree. This identifies the surviving monomials with base-p digits of precisely the indices 0≤I_(l,j)<q of weight <N. Those leading parts are independent in A, so the same holds of the lifts. Their count equals the interpolation rank, which proves generation and rules out further relations. The thresholds follow from the first excluded coordinate power and the last reduced monomial, respectively.

The difference from a naive truncation is visible even in one variable: on F_q, the coefficient at e=q folds back onto e=1. It is the lowest-weight term that lets this fold be read without losing the exact algebra. This is the same marked-versus-forgotten distinction used in the [cross-session atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md): deleting a register and folding higher addresses into it are different operations.

## Exact matrix replay

One binary lane of depth two over F4, Witt addition (X0+a, X1+b+X0 a). Strict cutoffs N=1,2,3,4,5 give ranks **2,6,10,14,16**, versus **2,6,12,20,30** for the unrestricted coefficient span. At N=3 the first finite-field fold appears. At N=5 all sixteen translations become independent. The following checks the ranks directly by Gaussian elimination on substitution matrices, independent of the generator argument.

```js
function check(N){
 const mult=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&4)a^=7;}return c};
 const pw=(a,n)=>{let b=1;while(n--)b=mult(a,b);return b};
 const I=[];for(let j=0;j<N;j++)for(let i=0;i+2*j<2*N;i++)I.push([i,j]);
 const bin=(i,j)=>(i&j)===j?1:0;
 const row=(a,b)=>I.flatMap(([i,j])=>I.map(([r,s])=>{
  let y=0;for(let k=0;k<=j-s;k++){let h=r-k;if(h<0||h>i||s>j||!bin(j,s)||!bin(j-s,k)||!bin(i,h))continue;
   y^=mult(pw(a,i-h+k),pw(b,j-s-k));
  }return y;
 }));
 const rank=(R)=>{let t=0;for(let c=0;c<R[0].length&&t<R.length;c++){
  let v=t;while(v<R.length&&!R[v][c])v++;if(v===R.length)continue;
  [R[v],R[t]]=[R[t],R[v]];const inv=pw(R[t][c],2);
  for(let z=t+1;z<R.length;z++){let m=mult(R[z][c],inv);if(m)for(let w=c;w<R[z].length;w++)R[z][w]^=mult(m,R[t][w]);}
  t++;
 }return t;};
 let R=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)R.push(row(a,b));
 const actual=rank(R), pred=I.filter(([i,j])=>i<4&&j<4).length;
 if(actual!==pred)throw Error([N,actual,pred]);
 return [N,I.length,actual];
}
const res=[1,2,3,4,5].map(check);
if(JSON.stringify(res)!=='[[1,2,2],[2,6,6],[3,12,10],[4,20,14],[5,30,16]]')throw Error(JSON.stringify(res));
```
