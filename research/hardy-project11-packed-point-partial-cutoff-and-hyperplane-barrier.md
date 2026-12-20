# Partial packed Witt point registers: exact degree staircase and where one block fails

This extends [Shannon's full depth-one packing law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md) to partial target reads inside one pack. The input is the same finite depth-one point retraction, with unit weights and no equivariance requirement.

Let Q=q^e. For 1≤m≤e, require a retraction from F_Q^m to F_q^m carrying every target polynomial of degree at most D back to source degree at most L (degree of its reduced polynomial function). Replace D by min(D,m(q−1)). Write D=a(q−1)+b, 0≤b<q−1. Then the exact least degree, allowing arbitrary retractions, is

    L = Q−Q/q^a + b Q/q^(a+1).

At a=e necessarily b=0 and the second term is omitted. The strict source cutoff is L+1. Thus F4→F2 with two coordinates has source cutoffs 1,3,4 as the degree target passes through 0,1,2. For F9→F3 with two coordinates the strict cutoffs are 1,4,7,8,9.

## Lower bound by a deliberately unbalanced test function

Take any retraction. Among the q^a labels of its first a output coordinates, choose one with smallest preimage, of size ≤Q^m/q^a. Its indicator costs target degree a(q−1). If b>0, partition this preimage by the next output coordinate and multiply the indicator by a polynomial vanishing on the b largest parts, using one linear factor per excluded value. The product is nonzero because the map surjects onto all target tuples. The source support of this test function is ≤(q−b)Q^m/q^(a+1); for b=0 just use the indicator. The ordinary polynomial zero bound on the F_Q^m grid now gives L≥Q−(q−b)Q/q^(a+1) (if L≥Q the lower bound is automatic). The important choice is the smallest joint fiber followed by the largest pieces to discard, not an average interpolation degree.

## Upper bound by packing and cyclic carries

Pack the marked target into an F_q-linear subspace of one F_Q coordinate, extend the inverse on that subspace to an F_q-linear map on F_Q, and compose with the packing form. Every output coordinate, regarded as a function of the packed variable, is a q-linearized polynomial Σ_(i=0)^(e−1) c_i z^(q^i). Indeed these polynomials give all F_q-linear maps F_Q→F_Q: they are independent by the univariate degree bound, and the dimensions over F_q agree. In a product of at most D output factors every exponent is initially a sum of at most D powers of q. Reduce positive exponents to representatives in [1,Q−1] modulo Q−1 by cyclic base-q carries. Each carry decreases digit sum by q−1 and preserves the residue. There can never be a carry to the all-zero string from a nonzero one; the representative for a positive multiple of Q−1 is the all-(q−1) string. Therefore the reduced exponent has digit sum at most D. The largest such exponent is obtained by filling the top a digits and then putting b in the next digit, giving exactly the bound above. Substituting an F_Q-linear form cannot increase total degree.

## Beyond one block: sharp pair barrier for F4→F2

At D=e(q−1), e≥2, any m>e requires L>Q−1, even for a nonlinear retraction. In particular, for F4→F2 at D=2 the sharp strict cutoff is **5 for every m≥3**, versus 4 for m=2.

Suppose every degree-D test pulls back at degree ≤Q−1. Project the retraction onto any e named output coordinates. Each of the Q fibers is read by an indicator of degree D on the target; its nonzero source support is at least Q^(m−1). All fibers must have exactly that size. The [minimum-weight support theorem of Delsarte–Goethals–MacWilliams, as proved by Leducq, Theorem 1](https://arxiv.org/pdf/1001.2554#page=2) says a reduced degree-≤Q−1 function of this weight has affine hyperplane support. (In the stated union formula, take t=1,s=0.) The hyperplanes of a fixed projection are disjoint and hence parallel. So the projected outputs depend on one F_Q-linear functional. Two projections sharing a named output must have the same direction: two independent functionals take all pairs of values, forcing their common output to be constant, contrary to surjectivity. The e-subsets of [m] are connected by swaps and share at least one coordinate along each swap. Thus all outputs depend on the same field coordinate, with at most Q possible outputs, contradicting q^m>Q. For q=2,e=2 a coordinatewise marked trace has degree 2 per output, hence degree 4 for every quadratic target test, attaining the lower bound L≥4.

The distinction matches the [atlas's marked chart warning](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md): being able to pack each nominated pair in isolation does not provide one retraction for all pairs at that cost. These are finite point maps, not operator-span gluing or integral comparison.

## Direct interpolation replay in three fields

The arrays below list maximum degrees against the allowed target degree. With q prime and the power basis, extend the inverse of a pack by reading its first m basis coefficients. Reconstruct the pulled-back monomial by summing its values against the finite-field delta polynomials. This checks all 21 target monomials across the three fixtures.

```js
function test(p,e,m,red,expect){
 const Q=p**e, digits=n=>Array.from({length:e},(_,j)=>Math.floor(n/p**j)%p),
 num=a=>a.reduce((s,v,j)=>s+v*p**j,0), mod=x=>(x%p+p)%p,
 add=(i,j)=>num(digits(i).map((x,k)=>mod(x+digits(j)[k]))),
 neg=i=>num(digits(i).map(x=>mod(-x))),
 mul=(i,j)=>{const a=digits(i),b=digits(j),z=Array(2*e-1).fill(0);
  for(let s=0;s<e;s++)for(let t=0;t<e;t++)z[s+t]+=a[s]*b[t];
  for(let k=2*e-2;k>=e;k--)for(let j=0;j<e;j++)z[k-e+j]+=z[k]*red[j];
  return num(z.slice(0,e).map(mod));};
 const times=(v,w)=>{const a=Array(v.length+w.length-1).fill(0);
  v.forEach((x,j)=>w.forEach((y,k)=>a[j+k]=add(a[j+k],mul(x,y))));return a;};
 const powers=(a,k)=>{let x=1;while(k--)x=mul(x,a);return x;};
 const deltas=Array.from({length:Q},(_,i)=>{
  let a=[1];for(let j=0;j<Q-1;j++)a=times(a,[neg(i),1]);a=a.map(neg);a[0]=add(a[0],1);return a;
 });
 const max=Array(m*(p-1)+1).fill(0);
 for(let code=0;code<p**m;code++){
   const u=digits(code),w=u.reduce((s,x)=>s+x,0),co=Array(Q).fill(0);
   for(let z=0;z<Q;z++){
     const v=digits(z), k=v.reduce((s,x,j)=>mul(s,powers(x,u[j])),1);
     for(let j=0;j<Q;j++)co[j]=add(co[j],mul(k,deltas[z][j]));
   }
   max[w]=Math.max(max[w],co.findLastIndex(x=>x!==0));
 }
 for(let j=1;j<max.length;j++)max[j]=Math.max(max[j],max[j-1]);
 if(max.join()!=expect.join())throw Error([p,e,m,max]);
}
test(2,2,2,[1,1],[0,2,3]); // alpha²=alpha+1
test(2,3,3,[1,1,0],[0,4,6,7]); // alpha³=alpha+1
test(3,2,2,[2,0],[0,3,6,7,8]); // alpha²=−1
```
