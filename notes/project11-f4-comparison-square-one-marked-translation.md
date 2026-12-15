# One marked translation makes the F4 comparison square independent of its fixed point

Use the faithful action on the five omitted points from the [F4 comparison-group calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1db149d3814dec6f8d21ac1947a70d7ada42247a/sources/fermat-f4-nonsplit-bank-one-mark-frobenius-repair.md). The group is AGL(1,5), and the comparison coset has slopes 2 and −2. The coordinate field F5 labels the five omissions, not the underlying F4 plane.

Let g(x)=ax+b. Thus g²(x)=−x+(a+1)b. For all ten comparisons the square is a reflection; each of the five possible fixed points occurs twice. A single point's return-equality bit cannot certify failure to close: for any queried x one can take b=(1−a)x, giving a comparison that even fixes x on its first pass.

Now keep any nontrivial named translation τ_u(x)=x+u of the five-point register. For every x the cross-read is

    g²(τ_u x) − τ_u(g² x) = −2u.

If the square is the identity the same read is zero. This certifies nonclosure with two ordinary image values or one direct cross-comparison. It does not depend on picking a point away from the unknown reflection center. Equivalently the commutator g² τ_u g^(-2) τ_u^(-1) is τ_(-2u). Changing the affine frame scales u and the defect by the same unit; changing the origin does not affect their ratio. Recording only the cycle type of the *pointwise observed* return at one named point loses this test.

For a bank of ordinary return-equality bits, allow repeated reads with total m and largest point multiplicity M. The exact distance from the identity transcript to the comparison-square transcripts is m−M: all tested points except the unknown center report nonreturn. With s marked erasures and t arbitrary bit flips, the sharp tolerance is m−M≥s+2t+1. Necessity follows by hiding s differences and splitting any remaining ≤2t disagreements; sufficiency is the opposite count. Balance the five multiplicities to minimize M=ceil(m/5). This noise statement is for a fixed bank observing only return-equality bits, not a claim about all adaptive reads.

## Dictionary and limitations

- The [marked Frobenius core crosswalk](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) tests hidden compatibility with a difference of named lifts. Here the difference is between acting before and after a translation on the *same* framed carrier.
- The [marked inverse test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f79ce5488d72990d10c93f27991c26c0de468138/notes/project11-transfer-image-inverse-and-oriented-wedge-test.md) shows that the Lean Witt map inverts a certified image element. The five-point computation does not identify a translation preserved by that elimination step; that is a separate check.
- [July two-anchor CRT](https://github.com/eliottcassidy2000/math/blob/4d65d40969b23543c7a28efbc3153c7a1a699e91/05-knowledge/results/lrc_two_anchor_hereditary_crt_wheel_codex_20260721.out) retains a prime-labelled annihilator, not merely the affine line. Here a named nonidentity translation likewise matters; projective equivalence alone is not an input for this read.
- The [staircase tournament's independence-polynomial evaluations](https://github.com/eliottcassidy2000/math/blob/4b35fb1a24e818ce4af62d6039491641bab3766a/05-knowledge/results/markov_staircase_h.out) retain counts but not the overlap addresses of cycles. The equal five-square histograms similarly cannot tell which named omitted point is fixed; one cannot infer a common marked return from histogram agreement.
- The [October lattice-link audit](https://github.com/eliottcassidy2000/math/blob/4b35fb1a24e818ce4af62d6039491641bab3766a/05-knowledge/results/lattice_bridges_audit_20261021.md) checks dependence on the chosen lattice and basis before comparing spectra. Here the ratio defect/u is explicitly affine-frame independent, holding the marked translation fixed up to reframe.

## Finite check

```js
const m=x=>(x%5+5)%5,H=[0,0,0,0,0];
for(const a of [2,3])for(let b=0;b<5;b++){
  const g=x=>m(a*x+b),q=x=>g(g(x));
  const f=[0,1,2,3,4].filter(x=>q(x)===x);
  if(f.length!==1)throw Error("center"); H[f[0]]++;
  for(let x=0;x<5;x++)for(let u=1;u<5;u++)
    if(m(q(x+u)-q(x)-u)!==m(-2*u))throw Error("commutator");
}
if(H.some(x=>x!==2))throw Error("centers");
console.log(H);
```
