# The binary two-slice degree obstruction holds in every dimension d≥4

Let B_d be the sum of the degrees of the 2^d−1 cheapest distinct monic irreducibles over F₂. A primitive denominator-one numerator that forces d input-selected traces has maximum degree

    D ≥ floor(B_d/2)+1   (d≥4).

For d=5 this is the [degree-81 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md). The same proof in higher dimension gives floors **205, 489, 1143** in dimensions six, seven and eight, one above the previously recorded [higher-jet aggregate floors](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2eb896ef907b67e85529eb747bf8f0697fe64071/sources/project04-binary-five-trace-numerator-jet-degree-bracket.md). It is a lower bound, not an asserted sharp threshold. In dimension three the analogous improvement is false: the actual binary Fano threshold is nine.

## Both linear factors are forced at the candidate degree

Let N=2^d−1 and put B=B_d. A d-trace obstruction has dimension d. Select a distinct irreducible f_n for every hyperplane normal n≠0; two hyperplanes cannot share a factor in a primitive trace space. Their total degree b is at least B. Assume D≤floor(B/2). The sum of the degrees of all N nonzero traces is at most ND−(N−d) by the distinct leading-degree flag. First-order incidences alone use (N−1)b/2 of that budget.

Let m be the degree of the (N+1)-st cheapest irreducible. Omitting either linear factor would force b≥B+m−1. The difference between twice that forced charge and twice the cap is at least

    (N−1)(m−1) − B + 2N − 2d ≥ N−m+1−2d,

using B≤mN. This is positive for d≥5: m≤2d since [Gauss's irreducible count](https://archive.nptel.ac.in/content/storage2/courses/111101001/modules/lec11/11.5.html) gives at least (2^(2d)−Σ_(i=1)^d 2^i)/(2d) ≥ 2^d irreducibles of degree 2d. For d=4 the inequality also holds directly (N=15,m=6). Hence both linear factors occur.

## Saturation and pairing

Call their normals u,v and write w=deg f_(u+v)≥2. On the slice (u·x,v·x)=(1,1), which has 2^(d−2) masks, the mean forced degree is (b−2+w)/2: the one normal u+v charges every mask, and each normal outside span(u,v) charges half. Thus D≥B/2. For odd B this already proves the result. For even B equality is necessary, forcing b=B and w=2. All actual degrees on the slice equal D. The degree-D coefficient must be either u or v; choose names so it is u. On the slice (0,1) the actual degrees therefore cap at D−1, while the mean forced degree is 1+(b−2−w)/2=(b−w)/2=D−1. It follows that the forced degrees saturate there as well.

For each nonzero transverse t∈F₂^(d−2), use normals (a,b,t) in a dual coordinate system extending u,v. The two constant slice sums give the integer equalities w_(00,t)+w_(11,t)=w_(10,t)+w_(01,t) and w_(00,t)+w_(10,t)=w_(01,t)+w_(11,t). Hence the four degree weights split into two equal pairs. Every degree occurring outside the pinned normal plane must occur an even number of times. But a minimum-cost stock of N≥15 irreducibles uses all three quartics; only two linears and the unique quadratic were removed by pinning. The odd quartic count is impossible. This makes no assumption on actual coefficient residues beyond the stated divisibility and degree flag.

As d→∞ the lower bound is 2^(d−1)(d+log₂ d+O(1)). Indeed the degree cutoff m satisfies Σ_(j≤m) I(j)=Θ(2^m/m), where I(j) counts binary irreducibles of degree j, and Σ_(j<m)(m−j)I(j)=O(2^m/m); minimal stock size is comparable to 2^m/m. So the mean of the cheapest degree stock differs from m by a dimension-independent constant, and solving for m gives the claimed logarithmic correction. This is a lower asymptotic only, not an upper estimate for actual numerator degrees.

The [older Fano flip model](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-flip-optimum-recovers-lines-and-six-spheres.md) distinguishes projective incidence from orbit counts. Here the two actual affine slices are what make an odd-sized irreducible inventory visible.

```js
function B(d){
 const N=2**d-1,I=[0];let left=N, cost=0, m=0;
 for(let j=1;left>=0;j++){
  let s=0;for(let k=1;k<j;k++)if(j%k===0)s+=k*I[k];
  I[j]=(2**j-s)/j;
  const use=Math.min(left,I[j]);left-=use;cost+=use*j;
  if(I[j]>use){m=j;break;}
 }
 return {d,B:cost,m,D:Math.floor(cost/2)+1};
}
const audit=Array.from({length:9},(_,i)=>B(i+4));
if(audit.map(x=>x.D).join()!=="30,82,205,489,1143,2601,5811,12802,27916")throw Error(JSON.stringify(audit));
console.log(audit);
```
