# Exact binary three-root sampling at every precision

For three distinct odd 2-adic roots, let D be the clean loss of times 0,1,2, and let D₂ be the clean loss for the squared roots (times 0,2,4 in the original bank). Write δ=D₂−D≥2. If two nodes are exact negatives of each other, use D₂=δ=∞. Their squared roots coincide, so all single-parity banks have rank at most two and do not identify the triple at any finite precision. The formulas below retain A=0 for every finite r in this case. I extend the [clean and one-extra-bit criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d1ac6645bc4a4d681b1115d775728d50ba2d273/sources/littlewood-project03-binary-third-root-one-extra-bit-time-classes.md) to every extra precision r≥0, with the exact nonadaptive fault budget. This is a local analogue of the [residue-tree precision register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), not a claim about the [Lean exact-vanishing theorem](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Edition/P/Roth/E/ExponentialPolynomialInitialVanishing.lean#L148-L172).

## Exact cost of a triple of times

Let a and b be the smallest and largest 2-adic valuations among the three pairwise differences of distinct times. Then b>a. Define δ₀=0 and δₐ=δ+2(a−1) for a≥1. The exact loss of those three times is

    D + δₐ + b − a − 1.

For a finite bank, the exact loss is the minimum over its triples. To see this last fact, the rows generate a rank-three lattice over ℤ₂. Choose three of the given rows whose reductions form a basis modulo twice that lattice; their determinant on the lattice is a unit, so those original rows already generate it.

Proof of the triple formula: remove the common time residue at depth a and replace each root by its 2^a-th power. This introduces baseline D+δₐ, since each squaring after the first gives valuation 1 in every pairwise sum. In the scaled time chart, two times have the same parity, differing by an integer b′ with k=v₂(b′)=b−a. Shift their first time to 0. The third time is odd. These shifts multiply columns by units, so negative exponents, if they occur, are harmless.

In the normalized recurrence ring of the three roots, X⁴=1+2Q. The X coefficient of Q is even and the X² coefficient is odd, as proved in the one-extra-bit note. If k=2, the row of (X^b′−1)/2 has these same two properties modulo 2 by raising 1+2Q to an odd power. For k=3, square to get X⁸=1+4(Q+Q²); Q+Q² reduces to 1+X² since X⁴=1 modulo 2. Every later squaring preserves that last residue after division by the new power of 2. Thus for k≥2 the divided row (X^b′−1)/2^(k−1) has no X coefficient and has an X² coefficient 1 mod 2. Together with 1 and the odd time, whose X coefficient is 1 mod 2, it gives an integral basis. For k=1 the three mod-4 classes already give a basis without division.

The row span has therefore added exactly 2^(k−1) on the last pivot. That loss cannot cancel on recovery of the original coefficients: take a column in recurrence coordinates annihilating the rows 1 and the odd time, with last coordinate 1. Its image under the scaled clean inverse has a unit entry, since the middle column of that inverse is even and the last has a unit entry. Its readings all vanish modulo the pivot precision. Scaling the ambiguity by 2^(t−1) proves necessity at any target t≥1.

## Exact arbitrary fixed noise budget

Let r be the extra bits, let H≥2 be the maximum number of readings allowed to agree on two inequivalent coefficient targets, and put

    A = 0                         if r < δ,
        1 + floor((r−δ)/2)         otherwise;
    ε = 1 if r=0, or if r≥δ and r−δ is even; 0 otherwise.

Then the **largest bank length** with agreements bounded by H is

    Cᵣ(H) = 2^A × (2H − ε × (H mod 2)).

Consecutive times attain the bound. For e wrong replies and u marked erasures put d=2e+u+1. The shortest fixed bank is H+d for the least integer H≥2 with H+d≤Cᵣ(H). In particular the full distance d on only d+2 reads is achievable exactly when d+2≤2^(A+2). For (1,3,5), δ=4: one wrong sample needs seven reads at clean precision, six with one extra bit, and the information-theoretic minimum five first at four extra bits.

### Proof of capacity

A set of indistinguishable readings is one that has no recoverable triple. The triple formula gives two exhaustive ways such a set can occur:

1. It lies in one residue class mod 2^(A+1). The loss baseline there exceeds D+r.
2. Its first split is at depth a≤A, and in each of the two child classes it lies in just one residue class at level hₐ=a+2+r−δₐ. Otherwise two times in one child differ at a valuation less than hₐ, and one in the other child completes a recoverable triple.

Each class at level A+1 must contain at most H times, giving the upper bound 2^(A+1)H. If ε=1, at the deepest allowed split level A one has h_A=A+2. For odd H, if both children achieve H, each child has some grandchild with at least (H+1)/2 times. These two grandchildren would give H+1 indistinguishable readings. So each parent loses at least one slot. This is precisely the stated upper bound.

For the consecutive bank of claimed length, counts in all dyadic residue classes differ by at most one. At the deepest split when h_A=A+2, work separately in each parent: the first 2H−(H mod 2) slots balance the child maxima to a sum of H. At the deepest split when h_A≥A+3, and at every shallower split, each relevant class has at most ceil(H/4) times, so the pair costs at most 2ceil(H/4)≤H. This also covers A=0 and r≥1 with r<δ. There are no other bad supports. Subtracting the largest bad support from the length gives distance between distinct coefficient targets, minimizing over their lifts. The standard disjoint-neighborhood condition for e lies and u erasures is exactly distance ≥d. Any two times alone always have an integral primitive kernel, so H≥2 is unavoidable. Prefixes inherit the agreement bound, establishing the shortest-bank rule.

## Replay

Exact Smith valuations of 39,680 triples of times; 2,860 boundary-capacity checks use the explicit occupancies of consecutive banks.

```js
const triples=()=>{
const vp=n=>{if(!n)return Infinity;let j=0;while(!(n&1n)){n>>=1n;j++;}return j;};
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
function loss(R){let m=Infinity;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let h=0;h<3;h++)for(let k=h+1;k<3;k++)m=Math.min(m,vp(R[i][h]*R[j][k]-R[i][k]*R[j][h]));return vp(det(...R))-m;}
let checked=0;for(const U of [[1,3,5],[1,5,9],[1,3,9],[1,3,13],[1,9,23],[3,21,29],[7,105,141],[1,257,65537]]){
 const X=U.map(BigInt),R=Array.from({length:32},(_,i)=>X.map(x=>x**BigInt(i)));
 const D=loss(R.slice(0,3)),D2=loss([R[0],R[2],R[4]]);
 for(let i=0;i<32;i++)for(let j=i+1;j<32;j++)for(let k=j+1;k<32;k++){
  const w=[vp(BigInt(j-i)),vp(BigInt(k-i)),vp(BigInt(k-j))],a=Math.min(...w),b=Math.max(...w);
  const want=(a===0?D:D2+2*(a-1))+b-a-1;
  if(loss([R[i],R[j],R[k]])!==want)throw Error([U,i,j,k,w,want]);checked++;
 }
}return checked;};
const capacities=()=>{
let verified=0;for(let delta=2;delta<=11;delta++)for(let r=0;r<=12;r++)for(let H=2;H<=12;H++){
 const A=r<delta?0:1+Math.floor((r-delta)/2);
 const eps=r<delta?+(r===0):+((r-delta)%2===0);
 const L=(2*H-eps*(H%2))*2**A;
 for(let m of [L,L+1]){
  let worst=Math.ceil(m/2**(A+1));
  for(let a=0;a<=A;a++){
   const h=a+2+r-(a===0?0:delta+2*(a-1));
   const width=2**a, mod=2**h;
   for(let j=0;j<width;j++){
    const cell=n=>Math.max(0,1+Math.floor((m-1-n)/mod));
    worst=Math.max(worst,cell(j)+cell(j+width));
   }
  }
  if((worst<=H)!==(m===L))throw Error([delta,r,H,m,worst]);
  verified++;
 }
}return verified;};
if(triples()!==39680||capacities()!==2860)throw Error("scope");
```
