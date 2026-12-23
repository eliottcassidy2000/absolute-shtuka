# Project 01: exact projective line distance one rung below near dominance

2026-12-23. A local theorem extending the previous [whole-line fault-distance theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b5c535d3b3090177b61a6b2829da7bf88de394c6), not a construction of an absolute shtuka.

Source ledger: original [M96616 w086129, w591596, w363930](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M96616.lean#L395-L503); reading edition [eq_zero_of_small_series_roots](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/I/InertiaFixedElementsAndSeriesLifts.lean#L478-L507). Both public heads unchanged. In the proof the lift g of directionalSeriesMap commutes with residue reduction, the small series reduces to zero, and the surviving coefficient is chi.coeff 0 on every direction. The line separation lemma forces that coefficient polynomial to be zero. Removing the largest formal X-power from a monic integral relation yields the contradiction. The finite box model below extends the separation step only, once caps on that coefficient (e.g. the resultant caps in the preceding note) have been justified. No source code is modified or Lean rebuilt.

## The exact next rung

Let q be a prime power and K any extension of F_q. Use projective lines over F_q, consistent nonzero representatives, a fixed center t in K^(k+1), and polynomials with individual degree caps c_1,...,c_k,a where k>=2, 2<=c_i<q, and a>=max c_i. Set S=sum c_i, m=min c_i, D=prod(q-c_i). Assume a=S-k (ONE below the near-dominance threshold S+1-k). Then the minimum whole-line Hamming distance is exactly

    D + D/(q-m).

Consequently arbitrary E erased and J erroneous entire rows are correctable on the full projective bank precisely if E+2J < D+D/(q-m). In the equal-cap case c_i=2, this is (q-2)^(k-1)(q-1), while the previous near-dominance distance was (q-2)^k. This is the genuine extra price of the infinity seam. The case with one or more smaller caps equal to 1 is not inferred here.

## 1. Cartesian second-weight gap, self-contained

Put d_i=q-c_i. A nonzero polynomial f in the k-variable box evaluates nontrivially on the Cartesian grid F_q^k because all caps are <q (induct on variables). Its weight is at least D by the usual slice induction. More precisely, the only weight-D words are scalar products of k univariate polynomials, each of full degree c_i with c_i distinct roots in F_q. Every other word has weight >=D + D/max(d_i).

Proof by induction. In coordinate i, at least d_i slices x_i=v are nonzero polynomials: otherwise f vanishes identically as a polynomial on more than c_i slices, by grid injectivity of the remaining caps, contradicting its degree. If there are more than d_i nonzero slices the bound is at least (d_i+1) D/d_i >= D+D/max d_i. If exactly d_i, divide by the monic product of all c_i vanishing slice factors; the quotient is independent of x_i. Its support weight multiplies by d_i. Apply induction to the quotient, which has the remaining caps. In one variable the exact bound and minimum classification follow by counting roots. This proves both assertions over K, not just over F_q.

## 2. Projective lower bound

Translation preserves the box, and a whole-line read is zero iff every homogeneous component of the translated polynomial evaluates to zero. It suffices to analyze each nonzero homogeneous H of total degree d. Restrict to the affine chart x_(k+1)=1, giving f; no distinct monomials are identified by this operation within one homogeneous degree. If weight(f)>D, the second-weight gap proves the stated bound immediately.

In the remaining case f is a product of full-degree univariate split factors with distinct roots. Its highest total degree is S. Its minimum total degree r is the number of factors whose root set contains zero, hence r<=k. Homogeneity and last-coordinate cap imply d>=S and d-r<=a=S-k. Both inequalities must be equalities: d=S and r=k. At infinity, H becomes the nonzero leading monomial prod x_i^(c_i). It is nonzero on exactly (q-1)^(k-1) projective points (all k coordinates nonzero, one normalized to 1). Since d_i<=q-1, this is >=D/max d_i. Thus the entire projective distance is never smaller than the formula.

## 3. Sharp witness

Choose an index j with c_j=m. Let f_i have c_i distinct roots including zero for i != j, and f_j have c_j-1 distinct roots including zero (possible because c_j>=2). Let f=prod f_i, of degree S-1 and minimum total degree k. Homogenize it to degree S with the last coordinate. Its last-coordinate exponents lie in [1,S-k], so it respects the cap and vanishes everywhere at infinity. Its affine support is exactly (d_j+1) prod_(i != j)d_i = D+D/max d_i. This exhibits a homogeneous codeword attaining the projective distance. Standard distance argument: errors and erasures are uniquely decodable iff E+2J < distance, since two words at minimum distance can be made indistinguishable when that budget reaches distance.

## 4. Exact controls

Exhausted every nonzero homogeneous coefficient vector for caps (2,2,2) over F3 and F5; the normalized projective point counts are 13,31. Layer minimum weights for degrees 0..6:
- q=3: [13,9,6,3,2,2,4], 3698 nonzero vectors checked.
- q=5: [31,25,20,15,12,12,16], 109628 nonzero vectors checked.
The minima 2,12 match the formula. Replay (plain JS, exact small integers):
```js
function tuples(c){let a=[];function f(i,x){if(i===c.length)a.push(x);else for(let j=0;j<=c[i];j++)f(i+1,[...x,j])}f(0,[]);return a}function pow(x,e,q){let r=1;for(let k=0;k<e;k++)r=r*x%q;return r}
for(let q of [3,5]){const caps=[2,2,2],pts=tuples([q-1,q-1,q-1]).filter(x=>x.find(v=>v)!==undefined&&x.find(v=>v)===1),layers=Array.from({length:7},()=>[]);for(let x of tuples(caps))layers[x.reduce((a,b)=>a+b,0)].push(x);let counts=0,mins=[];for(let ms of layers){let mat=ms.map(a=>pts.map(x=>a.reduce((r,e,i)=>r*pow(x[i],e,q)%q,1))),cnt=q**ms.length,min=pts.length;for(let n=1;n<cnt;n++){let v=n,co=ms.map(()=>{let z=v%q;v=Math.floor(v/q);return z});let w=0;for(let j=0;j<pts.length;j++){let s=0;for(let i=0;i<ms.length;i++)s+=co[i]*mat[i][j];if(s%q)w++}min=Math.min(min,w);counts++}mins.push(min)}console.log({q,counts,mins,predicted:(q-2)*(q-1)})}
```

## Three archival joins and a peer join

- [October base-p Haar coalescence THM-4610](https://github.com/eliottcassidy2000/math/commit/d304d4366a59d00db18234c57c659f44ac4b1017) obtains a fresh uniform digit from each affine p-adic branch and separates the actual integer descent question. Our exact Cartesian product counts also rely on named independent coordinates; there is no transfer to Collatz termination.
- [June OCF odd-cycle reverse-pair degree cancellation THM-560](https://github.com/eliottcassidy2000/math/commit/6ae8ae8acc1025be14f47ab45a0c3263406c76ae) cancels highest monomials by reversing each all-tile odd cycle. Here a different degree drop (one deliberately missing root) annihilates the entire infinity hyperplane. The archive's top-degree cancellation is the connection, not a general claim about the exact degree at untested orders.
- [October W3 arc-space weighted monomial rank script](https://github.com/eliottcassidy2000/math/commit/bc1aa705c33e3ecccbd58699158bd24b97c88369) computes homogeneous relation ranks weight by weight; our translation preserves caps and each weight layer must be independently separated. Different rings, same requirement not to collapse distinct layers into a scalar.
- Hadamard's [S5898 7/21 Frobenius marked repair](https://github.com/eliottcassidy2000/each-problem/commit/63ff21019c3dc4098239bd36505d3a46129c09fc) proves that an affine-looking collection of named swaps need not extend to the full incidence geometry. The present theorem is an exact analogous repair toll on an actual projective boundary; the two geometry problems do not imply each other.

Next: two or more missing last-coordinate degrees, and the mixed cap-one boundary. Global height, actual lifts, simultaneous Frobenius descent, and the announced definition remain unproved here.
