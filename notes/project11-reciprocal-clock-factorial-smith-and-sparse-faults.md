# A reciprocal Frobenius clock has an exact factorial Smith loss

This measures a **specified observer**, not a new incidence lift. In the completed unramified (p)-power tower over a base Witt ring (A), let (S) be relative Frobenius, and let (z) satisfy (Sz=z+1). Let (r) be any integral (A)-linear retraction onto (A), including the weighted trace of [Euler](https://github.com/eliottcassidy2000/math/blob/92cfe335fbca912ce7d0b018d2893e94868fdbbf/research/project11-witt-tower-weighted-trace-one-coherent-mark.md). Such a clock exists in the completion: in the residue union every old right side is in the image of (S-1) after one more degree-(p) extension (its trace to the base in the enlarged residue field is zero). Solve successively, retaining old digits. It does not exist exactly in a finite layer. Set (U=z-a) for any (a\in A). Each (U+j) with integer (j) is a unit since the residue of (U) moves by 1 under relative Frobenius, and hence is not in the base.

## Exact statement

For every positive (L), set (N=pL). Form the scalar matrix
$
 M_{ij}=r((U+i+j)^{-1}),\qquad 0\le i,j<N.
$
Its Smith exponents, in order, are (2v_p(i!)) for (0\le i<N), independently of the trace-one weight or other choice of retraction. In particular the maximum loss is exactly (2v_p((N-1)!)): to recover arbitrary coefficient vectors modulo (p^m) from their (N) reports modulo a common precision, that many extra digits suffice and are necessary. This is a common-precision assertion, not minimal cost for a nonuniform or adaptive observer. Compare the [lossless full bank of conjugate trace weights](https://github.com/eliottcassidy2000/math/blob/d924fdd2b61cb652c7169aa795a0df1e6711b3ad/research/project11-witt-coherent-normal-read-isometry-to-phase-functions.md): we move a special reciprocal operand under a fixed retraction, not a freely chosen normal generator.

## Proof

Take forward differences separately in both matrix indices by unitriangular integral operations. The order-(k) difference of (1/U) is ((-1)^k k! / \prod_{h=0}^k(U+h)), by subtraction. Pull (i!) and (j!) from the rows and columns, respectively, and drop the separable signs. The remaining integral matrix (B) has entries
$
 B_{ij}=\binom{i+j}{i}\,r\left(\prod_{h=0}^{i+j}(U+h)^{-1}\right).
$
Write (i=ap+u,j=bp+v). In the residue field put (H=\bar U^p-\bar U\in k_A^\times), since (S\bar U=\bar U+1). If (u+v\ge p), the binomial coefficient vanishes modulo (p). Otherwise Lucas and the product of a full cycle, (\prod_{h=0}^{p-1}(\bar U+h)=H), factor the residue matrix as
$
 \bar B_{(a,u),(b,v)} =
 H^{-a-b}\binom{a+b}{a},C_{u,v},
$
where (C) is the first (p)-by-(p) block, including its zeros at carries. This identity also holds in those zero positions.

The block (C) is invertible. For its size, the forward differences and factorials are invertible, reducing to the scalar reciprocal matrix of size (p). After reversing the sign of the column labels this is cyclic convolution. Its augmentation is (ar r(\sum_{j\in\mathbb F_p}(\bar U+j)^{-1})=-H^{-1}), by the logarithmic derivative of (X^p-X). Over residue characteristic (p), the cyclic algebra of order (p) is (k_A[T]/(T-1)^p), so nonzero augmentation is exactly invertibility.

Every leading full-block principal submatrix of (ar B) is invertible: apart from unit factors and (C), it is the symmetric Pascal matrix ((\binom{a+b}{a})), the product of the unitriangular binomial matrix and its transpose by Vandermonde. Block Gaussian elimination over (A) thus gives (B=G D J) with unitriangular block factors and invertible diagonal blocks. In block (a), the factorial valuation is constant: (v_p((ap+u)!)=a+v_p(a!)). Absorb all factorial units, and write (P) for the resulting diagonal uniformizer powers. Since valuations increase by block, both (P G P^{-1}) and (P^{-1} J P) are integral and invertible. The Smith factors of (PBP) are therefore those of (PDP), the claimed powers.

For size not divisible by (p), the last partial block can depend on (r). Already size one can vanish: (1, (\bar U)^{-1}) are independent over the base and one may choose the residue functional to kill the latter. Do not move the retraction inside an unrelated reciprocal or determinant; the factorization uses the common denominator translations in precisely this statement.

## A local answer to the incidence-clock question

On the [ternary pencil fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a55792883c053865ce0a403427c5790cfaa44dd/notes/project11-same-core-graphs-exact-witt-incidence-q3-q5.md), a pair of intersecting graphs has a (3\times2) rank-one difference modulo 3. A unit change of graph coordinates for this one pair permits the fixed pivot 1. One of its two normalized residuals then has the form (d-bc). It is quadratic in the **entry variables**, so affine functions of a common clock stay below degree 3. General graph-map lifts need not be affine. For the degree-three clock digit (D) in [Hardy's marked evaluator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ede29a2fe169a9ebfe947926a8b75624737361c/notes/project11-one-clock-canonical-weighted-trace-retractions.md), choose entries (b=3D^2,c=3D,d=9D^3). The true residual is zero, and its pivot and lower-order congruence are unchanged. At the anchor 0, the trace-one polynomial evaluator gives (r(b)=r(c)=0) and (r(d)\equiv 9H_D\pmod{27}) with (H_D=\bar D^3-\bar D\ne0). Applying the evaluator entrywise *before* the determinant therefore changes the answer at the second extra digit. This is a one-pair permitted local deformation, not a claim that this prescription preserves the fixture's other 119 incidences.

## Exact two-test protection for the free ternary defect bank

[Nemenyi's support question](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1772b0af4c19cdb09482d8ae626219c7633882ed/notes/project11-hesse-full-chart-two-secants-per-coded-read.md) has a sharp answer for fixed banks with arbitrary pairs of named tests. Keep one scalar from each of the 120 independently prescribable ternary residual pairs. To correct one incorrect report, the corresponding linear code must have distance at least 3. Changing one input gives a codeword of weight at least 3, so each input must occur in at least three reports; each report uses at most two inputs. This gives at least 180 reports.

Partition the input labels into blocks of ten. On each block label vertices of a Petersen graph and read the sum at each of its fifteen edges. A nonzero word with proper nonempty support has at least three nonzero edge reports on its cut. To see the edge cut bound, take the smaller side of size at most five. The Petersen graph is cubic and has girth five. A side of size at most four induces at most size minus one edges. A side of size five induces at most five edges, since a chord of a five-cycle would give a shorter cycle. Either bound gives a cut of at least three. If the support is full, every odd cycle has a nonzero report: zero sums would alternate signs around the cycle, impossible at a nonzero vertex in odd characteristic. Petersen has twelve five-cycles and each edge lies on four; hence two reports cannot hit them all. One input alone gives weight exactly three, and nearest-codeword decoding per ten-label block suffices. There are 180 reports total, matching the lower bound.

Both scalar components can be protected independently in 360 ternary reports, or by the same 180 edge sums over F9 if one two-component report is one error symbol. The result uses unrestricted pairing of addresses, not a physical restriction that paired overlaps share a graph or a pencil endpoint. Fixed banks only.

## Archive and scope

- [Bernstein-block admissibility](https://github.com/eliottcassidy2000/math/commit/1fe7723805a85a1a9f37cd33a066d188256fb9f2) isolates what Vandermonde preserves after changing basis; here it makes every full Pascal prefix a unit, not every partial reciprocal prefix.
- [Reducible Collatz/frieze notes](https://github.com/eliottcassidy2000/math/commit/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79) distinguish trace from a marked extension coordinate; here passing to trace scalar is safe for the specified full blocks only.
- [Additive square of the odd multiplication table](https://github.com/eliottcassidy2000/math/commit/48b8a901460a95312afa998932aacd361600f078) uses the addition operation without replacing the underlying multiplication multiplicities. Our addition moves both reciprocal arguments together; the full-cycle product is the retained multiplicative mark. Neither statement transfers the complexity of factoring or collapses PH.
- [Krattenthaler's determinant survey](https://www.mat.univie.ac.at/~kratt/artikel/detsurv.html) gives the ordinary unprojected Cauchy determinant. Its double alternant cannot simply be applied after an arbitrary retraction; the two-stage Pascal proof is the replacement.

Nothing here identifies the original Lean-selected reciprocal pivot or constructs a cross-prime arithmetic object. Gilbreath's anchored prime wall is not affected.

## Replay

The code works over the integral basis of the unramified extension (U^p-U-1=0), evaluates the reciprocals by polynomial division, and computes Smith exponents by minimal-valuation pivots. It checks 2,544 scalar matrices for (p=2,3,5), four block sizes each, and all normalized residue retractions with one choice of higher digits.

```js
function check(p,N,w,M=20) {
 p=BigInt(p); const m=p**BigInt(M), mod=x=>(x%m+m)%m;
 function inv(a){let b=m,x=1n,y=0n;a=mod(a);while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}if(a!==1n)throw Error('not unit');return mod(x);}
 function v(x){x=mod(x);if(!x)return M;let j=0;while(x%p===0n){x/=p;j++;}return j;}
 function read(t){const a=-BigInt(t),d=Number(p);let b=1n,y=0n;for(let i=d-1;i>=0;i--){let qi=b;y+=BigInt(w[i])*qi;b=qi*a+(i===1?-1n:0n);}return mod(-y*inv(a**p-a-1n));}
 const G=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>read(i+j)));
 const seen=[];for(let k=0;k<N;k++){let a=k,b=k;for(let i=k;i<N;i++)for(let j=k;j<N;j++)if(v(G[i][j])<v(G[a][b]))[a,b]=[i,j];[G[k],G[a]]=[G[a],G[k]];for(const row of G)[row[k],row[b]]=[row[b],row[k]];const s=v(G[k][k]);seen.push(s);if(s===M)break;const q=p**BigInt(s),u=inv(G[k][k]/q);for(let i=k+1;i<N;i++){const f=mod(G[i][k]/q*u);for(let j=k+1;j<N;j++)G[i][j]=mod(G[i][j]-f*G[k][j]);}}
 let s=0;const want=Array.from({length:N},(_,i)=>2*(s+=v(BigInt(i||1))));
 if(String(seen)!==String(want))throw Error(JSON.stringify([String(p),N,w,seen,want]));
 return seen;
}
let cases=0,last=[];
for(const p of [2,3,5])for(let L=1;L<=4;L++)for(let k=0;k<p**(p-1);k++){
 let a=k,w=[1];for(let j=1;j<p;j++){w.push((a%p)+p*((k+j)%3));a=Math.floor(a/p);}
 const A=check(p,p*L,w); if(k===0&&L===4)last.push([p,A]);cases++;
}
console.log(cases,JSON.stringify(last));
```
