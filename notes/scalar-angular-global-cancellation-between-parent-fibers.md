# Two-sided angular cancellation can be shared across parents

In [rank two](https://github.com/eliottcassidy2000/math/blob/06849724958ee2fa4f953adbde33080e6f91f9ef/research/scalar-angular-diagonal-bank-leading-denominator-code.md), canceling the worst denominator on a balanced angular switch bank requires each higher sibling fiber to pass its own moment test. This does not extend to rank three. At every balanced rank r≥3, every depth d≥2, and every odd p and weight 1≤j≤p−2, we construct a bank supported on exactly p²(p−j) marks of order p^d. It cancels at least the first denominator digit globally, although **every one of its p² active parents fails the local degree-(p−1−j) moment test**. There is no cross-depth cancellation in this example. The distinction is between a matched Fourier flag and a bank supported on original cyclic marks.

## Setup and reduction

Use B=(Z/p^b)^r, b≥d, and the reciprocal pair X,Y of weights j and k=p−1−j, in row-weighted incidence conventions, with XY=p^(rb−1)I. The normalized matrix for the first denominator digit of a switch bank w is p^(1−b) X diag(w) Y modulo p. Vanishing of that matrix is equivalent to improving the trivial denominator bound (r−1)b by at least one. Every term with a port of order p^d in left row depth a has factor p^(a+d−2), and is zero if a+d≤b. Consequently only a=b−d+1 matters modulo p. In such a left row, the angular factor is the jth power of a linear functional α on the root direction. If the right read has depth less than b, all its factors are constant on the child fiber of a fixed parent. At full right depth b, with primitive coefficient vector y, a parent P is active precisely if y·P is zero modulo p^(d−1). The children P+p^(d−1)t e₂ then contribute the kth power of c+t y₂, where c=(y·P)/p^(d−1) mod p. Write e₂ for the second coordinate vector.

To implement the construction, give children t=0,…,k the integer weights (-1)^(k−t) binom(k,t). All these weights are nonzero mod p. Their sum against any polynomial of degree <k vanishes, whereas their kth moment is k!, a unit. Therefore lower right reads vanish, and each active parent contributes α(P mod p)^j k! y₂^k to a full right read, independently of c. Set every other port weight to zero.

## Depth two: projective hyperplane sum

Use the three-dimensional coordinate subspace W, and put an active parent at each P=(1,u,v,0,…,0), u,v∈F_p. Use their canonical integer lifts. The full-read sum, divided by k! y₂^k when that scalar is nonzero, is the sum of α(P)^j over those parents in the hyperplane ȳ⊥. Let β(x)=x₁. This equals the sum of the homogeneous polynomial α^j β^k over **all** projective points of W∩ȳ⊥: points at β=0 contribute zero and elsewhere use the normalized β=1 representative. The expression is invariant under nonzero rescaling because its degree is p−1. The vector space W∩ȳ⊥ has dimension at least two. The sum of any homogeneous degree-(p−1) polynomial over its vectors is zero mod p: a monomial would need positive exponents divisible by p−1 in every variable to have a nonzero sum, which is impossible in at least two variables at that total degree. The origin contributes zero, and p−1 is a unit, so the projective sum is zero too.

## All deeper layers: affine plane of parents

For d≥3 use P_(u,v)=e₁+p^(d−2)(u e₂+v e₃), u,v∈F_p. All these parents have root e₁ and one common grandparent. The full right read selects solutions to y₁+p^(d−2)(u y₂+v y₃)≡0 mod p^(d−1). If nonempty, this is one affine equation over F_p in two variables, possibly trivial. Hence the count is a multiple of p. The contribution from every selected parent is the same, namely α(e₁)^j k! y₂^k, and the sum again vanishes.

The selected children in both constructions are distinct since the first coordinate is 1 and parents are distinct. Each active parent has a genuine nonzero degree-k tangent moment, detected locally by the second free coordinate. Thus global cancellation cannot be tested fiber by fiber in rank three or higher. At p=3 and j=1 the explicit bank has 18 ports, two children of opposite weight at each of nine parents. Checked the depth-two formulas against all pairs of root left reads and full right reads in rank three at (p,j)=(3,1),(5,1),(5,2),(5,3),(7,2); checked the depth-three affine-plane formula on every full right mark for (3,1),(5,1),(5,2),(5,3), with the common left scalar factored out. Neither minimal support nor the exact number of digits beyond the first is asserted. This is a scalar calculation, not an integral Fourier flag decomposition or projective Lean lift.

## Ternary depth two: exact minimum with zero sum in every parent

For p=3 and r=3, restrict to banks on the order-nine layer with zeroth moment zero at every parent. Their linear moments are two coordinates per parent (the directions complementary to the normalized coordinate). For each primitive right root y the exact test becomes the vector congruence
```
sum_{P·y=0} P (m_P·y) = 0 in F_3^3.
```
The reduction follows from the same full-right read formula: the local constant term drops out, and testing arbitrary α is equivalent to testing this three-component sum. It is necessary and sufficient and involves only the root of the right read; lower right reads vanish. The 39×26 matrix has rank 18. Enumerating its 3^8 kernel words gives parent weights 0,8,9,10,11,12,13 with counts 1,234,104,468,1872,2730,1152. Thus a nonlocal bank in this zero-sum class needs at least eight active parents with a nonzero moment, and at least two marked changes per such parent. Any desired nonzero moment at one parent is realized by +1 on the child at that displacement and −1 at the zero child. Therefore **16 switches are necessary and sufficient in the zero-sum class**. This does not exclude other banks in which some parents have a nonzero zeroth moment.

Exact small replay (only arithmetic in F_3):
```js
const P=[];
for(let x=0;x<3;x++)for(let y=0;y<3;y++)P.push([1,x,y]);
for(let y=0;y<3;y++)P.push([0,1,y]);
P.push([0,0,1]);
const U=P.map(x=>[0,1,2].filter(y=>y!==x.findIndex(z=>z)));
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0)%3;
const C=P.flatMap(y=>[0,1,2].map(i=>P.flatMap((q,t)=>U[t].map(u=>dot(y,q)?0:q[i]*y[u]%3))));
const n=C[0].length,piv=[];
for(let k=0;k<n;k++){
  const i=C.findIndex((x,i)=>i>=piv.length&&x[k]);if(i<0)continue;
  const j=piv.length;[C[i],C[j]]=[C[j],C[i]];
  const l=C[j][k];for(let w=k;w<n;w++)C[j][w]=C[j][w]*l%3;
  for(let z=0;z<C.length;z++)if(z!==j&&C[z][k]){
    const q=C[z][k];for(let w=k;w<n;w++)C[z][w]=(C[z][w]-q*C[j][w]+9)%3;
  }
  piv.push(k);
}
const B=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i))
  .map(i=>Array.from({length:n},(_,x)=>x===i?1:piv.includes(x)?(3-C[piv.indexOf(x)][i])%3:0));
const hist={},v=Array(n).fill(0);
function visit(i){
  if(i===B.length){
    let s=0;for(let z=0;z<n;z+=2)s+=+(v[z]!==0||v[z+1]!==0);
    hist[s]=(hist[s]??0)+1;return;
  }
  for(let k=0;k<3;k++){visit(i+1);for(let j=0;j<n;j++)v[j]=(v[j]+B[i][j])%3;}
}
visit(0);
if(piv.length!==18||JSON.stringify(hist)!==JSON.stringify({0:1,8:234,9:104,10:468,11:1872,12:2730,13:1152}))throw Error("unexpected census");
```

### The zeroth-moment hypothesis is forced in the ternary rank-three case

Vary a full right read with fixed root y by adding p times a tangent vector. Subtracting the two readings leaves the degree-two tests α(P)λ(P) against the zeroth moments of the parents on y⊥. Both linear forms vary freely on that projective line: tangent coefficient vectors on the right restrict onto its full dual, since the normalized coordinate of y is a unit. The quadratics on a projective line have the constant vector as their only annihilator (rank three on the four points). Therefore the sums at the parents on any line are constant, hence the same constant at every parent. If nonzero, scale all sums to one. The full read at the canonical lift of y would then require
```
sum_{P·y=0 mod 3} P (m_P·y) = −sum_{P·y=0 mod 3} P ((P·y)/3)
```
where the pairing on the right uses the ordinary integer representatives. This is the previous rank-18 matrix with one appended column. The augmented rank is **19**. For a replay, save the following vector immediately after defining C above and before its elimination; then rerun the elimination, replacing the two loop tests `w<n` by `w<=n`, and append the test shown here after elimination.
```js
const intDot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const rhs=P.flatMap(y=>[0,1,2].map(i=>
 (3-(P.filter(q=>!dot(y,q)).reduce((s,q)=>s+q[i]*intDot(q,y)/3,0)%3))%3));
C.forEach((row,i)=>row.push(rhs[i]));
// After elimination:
if(!C.some(row=>!row.slice(0,26).some(Boolean)&&row[26]))throw Error("expected inconsistency");
```
Thus every bank passing the first test has zeroth moment zero in every parent. The **16-switch minimum holds without that hypothesis**, for genuinely cross-parent cancellation at port depth two in ternary rank three. This is separate from the smaller three-child banks that pass their own local test and do not use cross-parent cancellation.
