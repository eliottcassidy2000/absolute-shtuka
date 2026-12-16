# Exact local gap transport for the Frobenius dual

In the [degree-82 five-trace reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ffd6ba2aff5d38368c9bd317c56982ff7f6674e/sources/project04-binary-five-trace-degree82-frobenius-dual-reduction.md), a hypothetical binary solution has primitive Frobenius dual W². Here is an exact local test on that branch. It applies at every factor, not only to the 31 marked ones. It is a filter, not an exclusion at degree 82.

Let q=p^a, and let P=(P₁,…,P_d) over F_q[T] have linearly independent coordinates over F_q. For a factor f write V_j for the subspace of F_q coefficient vectors x with f^j | x·P. Let U be the cofactor vector of the d−1 rows P,P^[q],…,P^[q^(d−2)], and let U* be its primitive normalization. For nonzero x let H_x be its coefficient hyperplane. Then

    v_f(x·U) = Σ_{j≥1} (q^dim(V_j ∩ H_x)−1)/(q−1),
    v_f(gcd U) = Σ_{j≥1 : dim V_j>0} (q^(dim V_j−1)−1)/(q−1).

In particular, the primitive valuation is the exact sum of q^(dim V_j−1) over those nonzero V_j which lie in H_x. This formula remembers the entire nested jet flag, not only the smallest order.

**Proof.** The [Moore product factorization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb2567769c76b1470da55868c2e561e9f359cecd/sources/project04-binary-five-trace-degree126-and-frobenius-screen.md) identifies x·U, up to a nonzero scalar, with the product of one normalized polynomial for each projective point of H_x. Counting its valuation one jet at a time gives the first equality. A hyperplane meets each nonzero V_j in codimension at most one. Choose a hyperplane not containing the last nonzero V_j; because the V_j are nested, that same hyperplane attains the minimum at every level. Subtract to get the primitive formula.

## A square test and exact sorted gaps

Purely locally, take an adapted basis of the primal trace space with nondecreasing valuations a₁≤···≤a_d; equivalently the tail basis vectors of order at least j span V_j. The dual coordinate indexed by omitting the primal vector i has value
`v_f(U_i^*)=Σ_{k>i} q^(d-k)(a_k−a_(k−1))`
after subtracting the common minimum. Indeed V_j is contained in this hyperplane precisely when j>a_i. The dual basis is itself adapted: for any linear combination of dual basis coordinates, the primitive sum uses exactly the levels above the highest supported basis index. Therefore the adjacent dual gaps, in reverse order from the primal gaps, are q^(d−i−1)(a_(i+1)−a_i). If U*=W^[p] divide each gap by p to get the gaps for W.

All proper-flag levels of dimension ≥2 contribute a multiple of p. The dimension-one tail contributes the single congruence a_d−a_(d−1)≡0 mod p. Thus **U* is a coordinatewise p-th power iff the two deepest primal orders differ by a multiple of p at every finite factor.** The forward implication uses both a hyperplane containing the one-dimensional tail and one avoiding it; the reverse uses polynomial factorization over the perfect finite ground field. Apply the same local formula at infinity by multiplying P by T^(−D) with D=max deg P. A p-power primitive dual consequently forces the bottom two distinct degrees in a degree-reduced primal basis to differ by a multiple of p. In binary degree at most 82 this pushes the minimum degree cap from 78 to **77**.

## The extra marked charges in the binary five-coordinate case

For a marked degree-m factor, the four-dimensional initial hyperplane loses at most m dimensions per jet. If m=1 the minimum orders are (0,1,2,3,4); if m=3 they are (0,1,1,1,2). In both patterns the top gap is odd. Any square-dual tuple must exceed at least one forced jet incidence at that factor, adding at least its degree to the global charge. At the cheapest 31-factor inventory this gives eight extra degree units (two linears and two cubics) beyond the [unconditional jet charge 2464](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2eb896ef907b67e85529eb747bf8f0697fe64071/sources/project04-binary-five-trace-numerator-jet-degree-bracket.md). It does not by itself eliminate degree 82.

Moreover, at every marked factor f_n the *first* jet subspace has dimension four and is exactly H_n. The exact primitive formula forces f_n^8 | n·U*, so f_n^4 | n·W. Split W=Σ_(j=0)^3 T^j C_j^[4]. Since F₂[T] is free over F₂[T⁴] on these four residues, f_n | n·C_j for each j. This exposes a small degree-at-most-nine linear constraint for each of the four coefficient splits, directly on the marked factors. If the total marked degree is 162 or 163, every selected factor has degree at most eight: replacing any member of the cheapest stock by degree at least nine costs at least two. Any nonzero C_j of rank k over the constants has (2^k−1) nonzero projected polynomial values, each repeated 2^(5−k) times on the 31 labels. If k≤4, the total degree of the factors assigned to nonzero values is at least 162−8(2^(5−k)−1), but those polynomials can supply at most 9(2^k−1) degrees. The inequalities are incompatible for k=1,2,3,4. Thus **each nonzero C_j has five independent coordinates over F₂**, despite the [function-field rank-three constraint on the bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ffd6ba2aff5d38368c9bd317c56982ff7f6674e/sources/project04-binary-five-trace-degree82-frobenius-dual-reduction.md). Keeping those two scalar fields separate is necessary.

The archive analogy is the [seven-sheet cyclotomic deck computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fano-flip-optimum-recovers-lines-and-six-spheres.md): reduce a marked invariant without erasing the fine filtration. The identity here concerns valuations on a finite coefficient chart, not global descent.

## A degree-82 witness cannot use a marked degree-eight factor

Let C be the binary vector space of five-coordinate tuples Z of degree ≤9 satisfying all 31 relations f_n | n·Z. The preceding rank argument shows every nonzero Z has five linearly independent coordinates over F₂. For any marked n, the linear map Z↦(n·Z)/f_n is therefore injective. In particular the analogous space of degree ≤L has dimension at most L+1−deg f_n.

For degree 82 the total marked degree B is ≤163. If some marked factor has degree eight, then B=163 (the cheapest stock ends at seven); the same cofactor bound gives deg W≤floor((1219−7·163−10)/2)=34. All four coefficient splits C_j of W then have degree ≤8, and injecting into the quotient associated with the degree-eight factor shows they lie in a binary vector space of dimension at most one. Consequently W=h(T) C₀^[4] for one nonzero tuple C₀ of degree ≤8. Primitivity of W forces h=1 and C₀ primitive. The four existing orthogonality identities W²·P=0 and W·P^[2^i]=0 for i=0,1,2 now imply that P is the primitive cofactor of C₀,C₀^[2],C₀^[4],C₀^[8]. They are independent by the constant-rank-five result and the Moore criterion.

Distinct leading degrees bound those cofactors by 8·8+4·7+2·6+5=109. At every irreducible of degree m the space of combinations of C₀ divisible by f^j has dimension ≥5−jm even if the place was not marked. The exact gcd formula above therefore gives a common factor budget of at least 34: two linear places each contribute 7+3+1=11, the quadratic contributes 2·3=6, and two cubics contribute 2·3=6. Thus deg P≤109−34=75, contradicting the degree floor 82. The surviving marked inventories for degree 82 are the cheapest stock of total 162, or total 163 obtained by replacing one sextic by a septic; the degree-eight replacement is impossible. This is still not a complete exclusion.

There is also a useful restriction without the degree-eight hypothesis. A septic is present, so the degree-≤9 constraint space has binary dimension at most three. If the four C_j had function-field rank three, they would span this entire space. At least one of C₂,C₃ would then be nonzero, and has degree ≤8. Its T multiple belongs to the same degree-≤9 space and is binary-independent of it, but function-field dependent with it. That is incompatible with function-field rank three of a space of binary dimension three. Hence the four *deepest splits alone* have function-field rank at most **two**, even though the full seven-row bank including shallower splits has rank three.

For the surviving B=163 stock, the deepest rank is **exactly two**, and C₃=0. Indeed deg W≤34, so all C_j have degree ≤8; a septic makes the degree-≤8 constraint space at most two-dimensional over F₂. If the C_j had function-field rank one, write them as polynomial multiples of one primitive tuple H. Then W is a scalar polynomial times H^[4], so primitivity forces W=H^[4] and deg H≤8. The same universal cofactor estimate would again give deg P≤75. Thus the constraint space has two independent directions over the function field. A nonzero member of degree ≤7 and its T multiple would instead span the whole two-dimensional space over F₂ but give function-field rank one. Hence every nonzero deepest split has degree exactly eight, and the degree cap ≤7 for C₃ forces C₃=0.

## Exact audit

The following computes each product explicitly over F₂ and checks 33,864 valuation identities.

```js
const dg=x=>x?x.toString(2).length-1:-1;
function div(x,y){let q=0n,k;while((k=dg(x)-dg(y))>=0){q^=1n<<BigInt(k);x^=y<<BigInt(k);}return [q,x];}
function gcd(a,b){while(b)[a,b]=[b,div(a,b)[1]];return a;}
function mul(a,b){let p=0n;for(;b;b>>=1n,a<<=1n)if(b&1n)p^=a;return p;}
const dot=(a,b)=>{let q=a&b;q^=q>>4;q^=q>>2;q^=q>>1;return q&1;};
function ord(x,f){let v=0;for(;;){const [q,r]=div(x,f);if(r)return v;x=q;v++;}}
let seed=5153, checks=0;
for(let d=3;d<=5;d++)for(let trial=0;trial<80;trial++){
 const N=1<<d, A=Array.from({length:d},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=BigInt(1+((seed>>>10)%4095));return trial%2?x:mul(x,x);});
 const V=Array.from({length:N},(_,x)=>A.reduce((s,v,i)=>s^((x>>i&1)?v:0n),0n));
 if(V.slice(1).some(x=>!x))continue;
 const U=V.map((_,x)=>V.reduce((s,v,n)=>n&&!dot(x,n)?mul(s,v):s,1n));
 for(const f of [2n,3n,7n,11n,13n,19n,25n,31n]){
  const a=V.map((v,n)=>n?ord(v,f):0), max=Math.max(...a);
  const M=Array.from({length:max},(_,i)=>a.reduce((s,v,n)=>v>i?s.concat(n):s,[]));
  const min=M.reduce((s,Z)=>s+(Z.length-1)/2,0);
  if(Math.min(...U.slice(1).map(x=>ord(x,f)))!==min)throw Error("min");
  for(let x=1;x<N;x++){
   const pred=M.reduce((s,Z)=>s+(Z.every(n=>!dot(x,n))?(Z.length+1)/2:0),min);
   if(ord(U[x],f)!==pred)throw Error("signed gap");checks++;
  }
 }
}
console.log(checks);
```
