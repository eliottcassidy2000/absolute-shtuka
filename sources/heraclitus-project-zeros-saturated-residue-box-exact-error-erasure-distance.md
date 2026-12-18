# Saturated scalar residue boxes: exact distance against lies and erasures

The positive source interface is the set of residue nodes and one shared representative per node in [original M12603, w512847](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12603.lean#L19-L25). [M48617, w024930](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M48617.lean#L124-L151) needs the agreement condition on the labelled inputs; w595728 obtains distinct residues and w161903 only identifies sets. In the pinned [parallel reading edition, three_sample_row_interpolation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/fdcd369af82144e9543786706ea52100278ceea6/Edition/P/PrimeCoordinates/G/GeodesicMixRowInterpolation.lean), the marked target is still 6 and the same data-supplier hDataZ is used for both sides. The result here is a robust scalar-observation extension of the [clean p-ordering analysis](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md) and [finite Newton mark theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0d8ecaf2512bdf10e3ff1680e1618d8a2283ae68), not a consequence stated by those Lean declarations.

## Saturated-box theorem

Fix a prime p, powers n_i=p^{r_i}, degrees <n_i in each coordinate, and integer sample tuples (a list; tuples need not form a Cartesian grid). Put B=sum_i v_p((n_i−1)!), and let μ be the least sample multiplicity among all residue boxes modulo the coordinate moduli n_i, including empty boxes. At precision p^{h+B}, the least Hamming distance between transcripts of polynomials whose coefficient lists differ modulo p^h is **exactly μ**, for every h≥1. Thus t arbitrary wrong read symbols and e declared erasures can be corrected uniformly for the coefficients modulo p^h exactly when every box contains at least 2t+e+1 samples. The smallest number is (2t+e+1) product_i n_i. This concerns whole scalar symbols, not individual bits or oracle-server reliability.

Proof of the lower bound. Write the difference polynomial as p^c F, with c<h and F primitive. It is enough to show each complete transversal has a nonzero F-value mod p^{B+1}; there are μ disjoint transversals. Use the falling factorial polynomials N_a(x)=product_{j<a}(x−j); in several coordinates their products form a monic unit-triangular basis, so some basis coefficient of F is a unit. Each column is divisible by p^{e_a}, e_a=sum_i v_p(a_i!). After dividing each column by its own p-power, the evaluation on any complete transversal is triangular with unit diagonal modulo p, in a coordinatewise linear extension. For a sample in residue b mod n_i the number of factors in N_a divisible by p^k is at least floor(a/p^k); if b<a, level r_i supplies one extra factor since a<n_i and the factor x−b is present. If b=a, the distances x−j for j<a have exactly v_p(a−j), so the diagonal valuation is the factorial valuation. In several coordinates these tests multiply. If every output were divisible by p^{B+1}, inverse of the normalized matrix over Z_p would force every coefficient times p^{e_a} divisible by p^{B+1}, impossible for the unit coefficient.

For equality pick a least-populated box b. In coordinate i form Q_i(x_i)=product_{0≤j<n_i, j≠b_i}(x_i−j). In its marked residue, the valuation is exactly v_p((n_i−1)!), by the residue-distance multiset. In every other residue, the matching root gives at least r_i, replacing an omitted distance of valuation at most r_i−1. Thus it contributes at least one extra factor of p. The polynomial p^{h−1} product_i Q_i differs from zero modulo p^h and its output is supported **exactly** on the chosen box at precision p^{h+B}. (For n_i=1 the empty product imposes no restriction.) Two candidate transcripts can be made identical after the allowed erasures and errors precisely when their difference has support of size at most 2t+e. One lower digit of precision cannot work generally even with infinite samples, by the same product. The argument proves unique recovery; exhaustive finite decoding would work, but no efficient decoder is claimed.

## Shared list across primes

At several distinct primes p, allow separate box powers, h_p, and budgets t_p,e_p for an integer scalar coefficient array bounded by the corresponding coordinate degree boxes (or decode the rectangular local polynomial at each prime independently). For the local box problems the sharp common list length is the maximum of the individual minimum lengths. At each p, assign the first requisite number of positions to repeated copies of its complete box, then freely fill leftover positions. Combine the residue grid addresses coordinatewise by CRT. Add distinct multiples of the CRT modulus if separate physical sites are needed. This asserts sharpness for independent local rectangular data, including a common integer coefficient array when all local degree boxes have the same numeric coordinate lengths, and sufficiency when a common array lies in the intersection of smaller degree spaces. It does not assert sharpness for smaller common polynomial families; local degree caps cannot be silently changed when counting information. In the independent case a local counterexample can be hidden from all other primes by placing zero data there; a CRT coefficient lift provides that separation when padded local coefficient arrays are allowed. None of this supplies shared Frobenius transport, a height bound for an arithmetic image, or a replacement for the marked representative choice in the proof archive.

## Replay

Exact integer evaluation verifies 426,085 primitive differences on twenty jittered banks with variable occupancies across four one- or two-variable boxes.

```js
const mod=(x,m)=>(x%m+m)%m;
const tuples=L=>L.reduce((A,n)=>A.flatMap(a=>Array.from({length:n},(_,j)=>[...a,j])),[[]]);
function vpFact(n,p){let a=0;for(let x=n;x>=p;){x=Math.floor(x/p);a+=x;}return a;}
let banks=0, checked=0;
for(const [p,n] of [[2,[4]],[2,[2,2]],[2,[4,2]],[3,[3,3]]]) {
 const A=tuples(n),B=n.reduce((s,x)=>s+vpFact(x-1,p),0),M=p**(B+1);
 for(let trial=0;trial<5;trial++){
  const occ=A.map((_,j)=>trial===0&&j===0?0:trial%2===0?1+(j*3+trial)%3:2+(j+trial)%2);
  const X=A.flatMap((a,j)=>Array.from({length:occ[j]},(_,k)=>a.map((x,i)=>x+n[i]*(j*(i+1)+k-trial))));
  const E=X.map(x=>A.map(a=>mod(a.reduce((u,e,i)=>u*x[i]**e,1),M)));
  let min=Infinity;
  for(let t=0;t<M**A.length;t++){
   let q=t,prim=false;const c=A.map(()=>{const x=q%M;q=Math.floor(q/M);prim||=x%p!==0;return x;});
   if(!prim)continue;
   let d=0;for(const row of E)if(mod(row.reduce((s,x,i)=>s+x*c[i],0),M))d++;
   min=Math.min(min,d);checked++;
  }
  if(min!==Math.min(...occ))throw [p,n,trial,min,occ];
  banks++;
 }
}
console.log({banks,checked});
```
