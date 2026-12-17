# Last-digit Witt direction fibers have an exact joint codimension

This strengthens the [distinct-projective-direction dimension test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aee08fec0acd43e88452d4850b67ca496f97dd5b/sources/effective-ridout-witt-distinct-projective-direction-dimension-gate.md) in [M87136](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M87136.lean#L89-L161). Different primitive ideals can impose overlapping linear conditions even when no two directions agree at full depth.

**Result.** At cutoff one, k distinct length-n projective directions with one common length-(n−1) reduction have exact joint codimension at weight e of
```
R_p(e,1)+R_p(e−1,1)+…+R_p(e−k+1,1).
```
Here R_p(e,1) is the ordinary single marked direction codimension, zero for negative e. No finite field assumption is needed for this fiber formula. Under the extra F_p-definition hypothesis for the actual directions at every prime, the sufficient uniform guarantee at (n,e,ν)=(3,9,1) goes from 37 to **38 factors** (35 without any compression). The worst-case sum-of-fiber-codimensions test fails at 39. That failure does not rule out a true joint-rank improvement beyond 38.

## Exact joint ideal along a fiber

Work over a perfect field K of characteristic p. Take n≥2 and normalize rows in the same affine projective chart; their slopes are congruent mod p^(n−1). After a Witt-linear invertible change in the two universal slots, each row is U+p^(n−1)a_i V. Its first n−1 coordinates are those of U; its last coordinate is
```
T+c_i V_0^P,    T=U_(n−1),    P=p^(n−1),
```
where the c_i are distinct in K. This follows from multiplication by p^(n−1) as Frobenius followed by Verschiebung on a perfect field, followed by Witt addition with a vector supported only in its last coordinate. T and V_0^P both have normalized weight one.

At cutoff one let J be the ideal of the U-lower-coordinate monomials with weight ≥1. The individual ideals are J+(T+c_i V_0^P). In the quotient by J, multiplication by V_0 remains injective: V_0 is an independent polynomial variable over the lower-coordinate quotient. In any ring with this property,
```
intersection_i (T+c_i V_0^P) = (product_i (T+c_i V_0^P)).
```
Indeed, if a multiple of a product of previous factors also vanishes at the next root, evaluation there gives a power of V_0 times a nonzero scalar times the remaining multiplier. Hence that multiplier vanishes there. Monic division gives the conclusion and makes the resulting quotient free on 1,T,…,T^(k−1) over the coefficient ring. The graded codimension formula follows.

**Other cutoffs.** For each monomial M in the lower U coordinates, inspect its coefficient separately (degrees in those coordinates do not mix under the final-digit translation). Set t_M=max(0,ceil(ν−wt(M))). Its coefficient ideal in each direction is (T+c_i V_0^P)^(t_M). In their intersection replace this by the product of the k powers: induct as above, removing one factor of the next monic polynomial at a time, with the same non-zero-divisor argument at its root. Thus exact fiber coding still holds with a free monic-division basis of size k·t_M on that coefficient. The cutoff-one shift formula is the special case t_M∈{0,1}.

## Uniform test at depth three, degree nine

Partition the actual rows into last-digit fibers and add their exact codimensions. Under F_p-definition there are b=(p+1)p^(n−2) reduced directions and at most p distinct lifts in each fiber. At ν=1 the marginal costs R_p(e−i,1) are nonincreasing in i (multiplying by an unrestricted variable of the second slot gives monotonicity in total degree). Thus the largest possible summed cost allocates one lift to every fiber before assigning second lifts, up to the number of distinct rows. At p=2,3,5,7 the worst bills for 38 rows are 5742,65484,552498,2087606 respectively, compared with total dimensions 18832,82522,576730,2133802. The p=5 gain comes from charging eight second lifts at R_5(8,1), not at R_5(9,1).

For all integer bases p≥7, the quartic A−38R has Newton coefficients in p−7 equal to (46196,61089,39570,13359,1884), all positive. The degree-four bound comes from the [exact depth-three carry count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3122bdeaac69a30b5a88fbeadbe751a075e978d2/sources/effective-ridout-witt-carry-exact-dimension-gate.md); five exact evaluations certify the polynomial. At p=7 with 39 distinct reduced directions, the sum is 2142543>A, so this sufficient test stops at 38. The original residue-closure source still needs an arithmetic field-of-definition argument before applying the finite caps. There is no Lean port or geometric comparison claimed here.

## Three archive transfers

- [Cusp ideal audit](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/planar_jc48_sep08_cusp_ideal_audit.md): the embedded local equation needs its actual factor multiplicities. Here monic division makes the fiber product exact; no curve genus assertion is used.
- [Common catalytic context](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/01-canon/theorems/THM-2281-common-optimal-context-for-finite-catalytic-families.md): group by a genuinely shared context before comparing costs. Here the shared context is a concrete projective reduction, not a separate optimal choice for each direction.
- [Metagraph flow observers](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/metagraph_flow_observers_20261116/README.md): forgetting a continuation frame can lose the successor burden. The quotient keeps the last-digit count inside each marked fiber, rather than the number of distinct full rows alone.

## Exact integer count replay

```js
function counts(p,e){
 if(e<0)return [0n,0n];const P=p*p,N=e*P;
 const f=Array(N+1).fill(0n);f[0]=1n;
 for(const t of [1,p,P])for(let j=t;j<=N;j++)f[j]+=f[j-t];
 let A=0n,R=0n;
 for(let j=0;j<=N;j++){const u=f[j]*f[N-j];A+=u;if(j<P)R+=u;}
 return [A,R];
}
function bill(p,d){
 const b=(p+1)*p; d=Math.min(d,b*p);
 let total=0n;
 for(let i=0;d>0;i++,d-=b)total+=BigInt(Math.min(d,b))*counts(p,9-i)[1];
 return total;
}
for(const p of [2,3,5,7]){
 const [A]=counts(p,9);if(bill(p,38)>=A)throw Error(p);
 console.log(p,String(A),String(bill(p,38)),String(bill(p,39)));
}
if(bill(7,39)<=counts(7,9)[0])throw Error("no obstruction");
let z=Array.from({length:5},(_,i)=>{const [A,R]=counts(7+i,9);return A-38n*R;});
const coeff=[];
while(z.length){coeff.push(z[0]);z=z.slice(1).map((x,j)=>x-z[j]);}
if(String(coeff)!=="46196,61089,39570,13359,1884")throw Error(coeff);
```
