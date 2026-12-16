# A quadratic descent stage can inflate the last threshold by (m+1)/2

The [four-chart tower defect](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ba17a42bdae76d57efc67e07a92a63fbff3a439/notes/frobenius-quantile-tower-defect-and-one-mixed-rank.md) generalizes sharply. For 2m distinct lines grouped into m pairs, replacing the pairs by their quadratic quantile flags can raise the last nonzero threshold by a factor of at most (m+1)/2. This is attained for every m>=2 by a genuine Frobenius orbit over F_(2^(2m)) with intermediate field F_(2^m). Thus the error is unbounded even though the intermediate extension always has degree two.

## Universal bound for lines

For a query Y of dimension y>0 let a be the number of pair planes that meet Y nontrivially, and b the number contained in Y. The staged overlap is (a+b)/(2m); each pair meet is zero. Write t_direct = max_X #{original lines in X}/(2m dim X) over positive-dimensional queries. If a=0 there is no staged signal. Otherwise span Y together with the a active planes. Each active but noncontained plane charges at most one extra dimension, so this larger query has dimension at most y+a-b and contains at least 2a original lines. Hence
```
 ((a+b)/(2m y)) / t_direct <= (1 - (a-b)/(2a)) (1 + (a-b)/y).
```
If b=0, this is at most (1+a)/2. If b>0, y>=2 and a-b<=a-1, so even dropping the first factor leaves at most (a+1)/2. Finally a<=m. The definition of last nonzero threshold is the maximum positive-query density: at equality zero ties but the greatest optimizer includes any maximizing query.

## Exact extremizer and true Frobenius realization

Over F_(2^(2m)) let W have basis z,e_0,...,e_(m-1). Chart lines are e_i and e_i+z, paired by index. This is not merely a permutation analogy: start with a 2m-dimensional space with a basis E_0,...,E_(2m-1) cyclically permuted by coefficient Frobenius (as in the linked four-chart construction). Quotient by the invariant space identifying all E_i+E_(i+m) for 0<=i<m. The quotient has basis as above and inherits a genuine descended semilinear action; the image of E_0 has orbit of 2m distinct lines. The intermediate involution pairs exactly the two lines at each index. Equivalently, the stable relation space has equations over F_2 in the original coefficient coordinates by Galois descent.

**Direct flag:** W up to and including 1/(m+1), then zero. A query containing lines with d doubled indices and s single indices has rank at least d+s+1 if d>0 and at least s otherwise. Thus its density is at most 1/(m+1): for d>0 use (2d+s)(m+1)<=2m(d+s+1), or 2d<=2m+(m-1)s. Full W attains equality; comparing with its objective shows it is the greatest optimizer at every smaller threshold too.

**Staged flag:** W through 1/(2m), the line Z=span(z) through 1/2, then zero. The pair planes meet at Z and become independent modulo Z. Consequently the sum of their intersections with Y has total rank at most dim Y+(m-1)dim(Y∩Z) before the normalization 1/(2m). More explicitly, the images of Y∩span(e_i,z) in W/Z are independent and lie in the image of Y. This upper bound is attained at W, Z and zero, giving the stated flag. Each pair supplies a spurious 1/2 on the query Z, and the true overlap there is zero. The last threshold ratio is exactly (m+1)/2. Taking direct sums makes the fictitious median any prescribed rank. This is a same-prime structural obstruction, not a claim that the geometric reconstruction already carries the queried correction.

## Binary replay

This checks the two greatest flags on all 16, 67, 374 and 2,825 binary subspaces for m=2,3,4,5. The proof works over the actual extension field; the replay checks the combinatorial carriers.
```js
const verify=(m)=>{
const d=m+1,N=1<<d,u=1n,Z=1<<m,B=i=>u<<BigInt(i), lines=Array.from({length:m},(_,i)=>[1<<i,(1<<i)^Z]).flat(), planes=Array.from({length:m},(_,i)=>u|B(1<<i)|B((1<<i)^Z)|B(Z));
const spaces=new Map([[u,0]]);
for(let i=1;i<N;i++)for(const [S,r] of [...spaces])if(!(S&B(i))){let R=S;for(let j=0;j<N;j++)if(S&B(j))R|=B(i^j);spaces.set(R,r+1)}
const W=(u<<BigInt(N))-u;
const f=Y=>lines.filter(x=>Y&B(x)).length;
const g=Y=>planes.reduce((s,P)=>s+spaces.get(Y&P),0);
for(let n=1;n<=2*m*(m+1);n++){
 const d=2*m*(m+1);
 const arg=fun=>{let best=-Infinity, bits=u;for(const [Y,r] of spaces){const x=d*fun(Y)-n*2*m*r;if(x>best){best=x;bits=Y;}else if(x===best)bits|=Y;}return bits;};
 if(arg(f)!==(n*(m+1)<=d?W:u)||arg(g)!==(n*2*m<=d?W:n*2<=d?u|B(Z):u))throw Error(m+"/"+n);
}
return spaces.size;
};
console.log([2,3,4,5].map(verify));
```
