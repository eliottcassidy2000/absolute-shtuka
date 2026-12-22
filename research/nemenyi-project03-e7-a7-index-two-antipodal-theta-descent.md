# E7 original-bundle generation by A7 antipodal torsion pairing

2026-12-22. Extends the E6 terminal-core reduction and Riemann's and Hardy's characteristic-free E6 interpolation/descent. This is a geometric result about the classical line-bundle model, not the recovery of absolute shtuka.

**Theorem.** Over an algebraically closed field of arbitrary characteristic, let L be symmetric ample and projectively normal on A. The polarization bundle M_E7(L) on A^7 associated to the E7 Cartan matrix is globally generated on the *original* L. The index-two A7 sublattice provides a different geometric construction from the index-three A2³ construction of E6. No hypothesis that L is a power or that its basepoint-freeness threshold is below 1/2 is needed for the E7 proof.

We also obtain a direct **E8 geometric repair whenever beta(L)<1/2**, using its index-three A8 sublattice. We state that separately, without asserting that projective normality is necessary or sufficient for the stronger threshold condition.

## Literal A7 inclusion and kernel

Label E7 with the six-chain 0−1−2−3−4−5 and extra edge 2−6. Let B have first six columns e0,...,e5 and final column (1,2,3,2,1,0,2). Then det B=2 and B^T Q_E7 B is exactly the A7 Cartan matrix (chain order). The induced isogeny f:A^7→A^7 has kernel A[2] embedded by coordinates (t,0,t,0,t,0,t). This follows directly from B's triangular form; it holds as a group scheme in characteristic 2.

Write the eight chain edge maps as
```
u_0=x_0,
u_i=x_i−x_(i−1), 1<=i<=6,
u_7=−x_6.
```
They sum to zero, and their outer products have Gram A7. The cube identity for symmetric L gives f^*M_E7(L)=tensor_i u_i^*L. On any scheme fiber of f choose a geometric point as origin and parametrize it by the kernel t∈A[2]. Each u_i restricts to c_i+t or c_i−t, and these two expressions agree as group-scheme morphisms on A[2].

## Antipodal pairing of translates

For every alpha in Pic^0(A), twist all eight factors by the same alpha before pullback; their tensor product on A^7 remains unchanged since sum u_i=0 and Pic^0 obeys the theorem of the square. On the kernel fiber, every factor is the restriction of a translate of L with twist eta_i+alpha. Because t=−t on A[2] scheme-theoretically, and L is symmetric, we may independently rewrite the very same restriction as the translate L with twist −eta_i−alpha by pulling its sections back under the sign inversion on the parameter A.

Pair the eight factors into four pairs. In each choose opposite signs in these rewritings. Their extensions to A now have the form L⊗P_(eta+alpha) and L⊗P_(zeta−alpha). For each pair there exists alpha with 2alpha=zeta−eta (surjectivity of multiplication by 2 on Pic^0 over an algebraically closed field), so the two bundles are equal translates of L. Projective normality is invariant under translation (the polarization map of ample L is surjective onto Pic^0), hence multiplication of sections of the two bundles is surjective at this alpha. Surjectivity is open as alpha varies (all these ample bundles have higher cohomology zero and constant h^0). The four pair conditions therefore hold simultaneously on a nonempty open of the irreducible Pic^0. Crucial detail: they need not be equal translates simultaneously; there is merely a common generic parameter where all four multiplication maps are surjective.

Each pair now gives all sections of an L²-translate when restricted to A[2]. Since L is globally generated, beta(L)<1; scaling gives beta(2L)<1/2. [Caucci, Lemma 3.3 and Proposition 3.5](https://arxiv.org/html/1902.07774v2) imply successive twisted multiplication maps with L² and positive powers of L² are surjective (the evaluation kernel tensored with each positive power is IT(0); twist by any Pic^0 line). Thus the four pairs produce restrictions of the entire H^0(A,L⁸⊗eta) on the kernel. This evaluates surjectively on the full A[2] scheme: apply the same Lemma 3.3 to beta(L)<2 with a/b=4/2, giving I_(A[2])⊗L⁸ IT(0), including Pic^0 twists. Everything here is valid in arbitrary characteristic.

Every restricted product is the restriction of an actual global section of f^* M_E7: the individual translated L sections pull back along u_i, and the common original twists cancel globally. The independent sign rewritings were used ONLY on A[2] to prove the restricted sections span; they do not assert equality of the globally twisted factors off the fiber. This distinction is essential.

## Descent without averaging

For any isogeny between abelian varieties the relative dualizing sheaf omega_(Y/X) is trivial (both canonical bundles trivial). Finite-flat duality identifies f_*omega_(Y/X) with (f_*O_Y)^vee. A generator of the dualizing sheaf gives a global functional lambda:f_*O_Y→O_X nonzero on each scheme fiber; see [Stacks, dualizing-base change](https://stacks.math.columbia.edu/tag/0BVF). The functional is a nowhere-vanishing local generator as an O_Y module, and stays nonzero under base change. No division by the degree and no separability assumption.

At an arbitrary point x of A^7 the full fiber interpolation established above lets us choose a global section of f^*M whose fiber value pairs nontrivially with lambda. Apply the projection formula and id_M⊗lambda to that section. The resulting actual section of M is nonzero at x. This proves E7 global generation including characteristic 2.

Together with the independently established E6 repair, every E6/E7 terminal core of [our four strict-seven obstructions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d6ae610fba8afcf0827a38d4604b821c317d900/research/nemenyi-project03-seven-gram-holes-terminal-e6-e7-root-core-classification.md) is geometrically harmless for this class of L. It also repairs any larger-arity lattice that genuinely factors into integer line pulls plus either core; no claim that every larger-arity lattice has this decomposition.

## E8 at the stronger beta threshold

Label E8 as chain 0,...,6 plus edge 2−7. The index-three A8 inclusion has columns e0,...,e6 and final column (-2,-4,-6,-5,-4,-3,-2,-3); its determinant is -3 and the pulled-back Gram is A8. The kernel is A[3] with coordinate pattern (2,1,0,2,1,0,2,1)t. The nine consecutive edge maps (including the two endpoints) all restrict on the kernel to the same -t, up to translation. If beta(L)<1/2, Proposition 3.5 already gives multiplication surjectivity for arbitrary successive L-translates (take p=0, every positive power as the other factor). Hence products span H^0(L⁹⊗eta), which evaluates on A[3] by beta(L)<1; finite-flat dualizing descent, exactly as above, proves M_E8(L) globally generated for that stronger class in every characteristic. Unlike the E7 two-torsion antipodal argument, this does not remove the threshold condition for E8.

## Integer inclusion replay

```js
for(let n of [7,8]){
 const last=n===7?[1,2,3,2,1,0,2]:[-2,-4,-6,-5,-4,-3,-2,-3];
 const Q=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2:
  ((i<n-1&&j<n-1&&Math.abs(i-j)===1)||(i===2&&j===n-1)||(j===2&&i===n-1))?-1:0));
 const B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j===n-1?last[i]:Number(i===j)));
 const R=B.map((_,i)=>B.map((_,j)=>Q.reduce((s,row,k)=>s+B[k][i]*row.reduce((t,v,l)=>t+v*B[l][j],0),0)));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(R[i][j]!== (i===j?2:Math.abs(i-j)===1?-1:0))throw Error("Cartan");
 let k=n===7?[1,0,1,0,1,0,1]:[2,1,0,2,1,0,2,1],p=Math.abs(last.at(-1));
 if(B.some(r=>r.reduce((s,a,i)=>s+a*k[i],0)%p!==0))throw Error("kernel");
 let forms=[k[0],...k.slice(1).map((v,i)=>v-k[i]),-k.at(-1)];
 if(forms.some(v=>((v-forms[0])%p+p)%p))throw Error("fiber forms");
 console.log({n,index:p,forms:forms.map(v=>(v%p+p)%p)});
}
// E7 all eight forms=1 mod2; E8 all nine forms=2 mod3.
```

## Three historic mechanisms

* [October Fricke descent and bad-prime root-height subsystems](https://github.com/eliottcassidy2000/math/commit/b69487a7c0db1a94a3c27c0c6b636ce959df3ba9) records E7/A7 at 2 and E8/A8 at 3 (along with the Cunningham and Collatz ladders). Here actual index-two and index-three root bases give the torsion interpolation problem, rather than a root-height count alone.
* [June clock/shell two-tower witness group](https://github.com/eliottcassidy2000/math/commit/dba3832fdd0e5e610d2c07223fc33f53f4510ec3) keeps the two torsion faces distinct. The E7 trick uses a special property of the 2-torsion face: sign inversion is literally the identity on that scheme, letting pair twists move oppositely before restricting.
* [June Euler-phi Burnside core-kernel theta quadratic](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b) records a positive quadratic exponent with marked factor coupling. In the present proof all eight chain pulls have one common globally neutral twist, but the fiber relation turns it into four genuinely independent open conditions, not a naive factorization of the original sections.

Next: remove the stronger beta threshold from E8, perhaps by a larger root sublattice with several independently movable Pic^0 parameters (A2^4 is one candidate) or by a different torsion-evaluation compiler. No claim of general absolute-shtuka construction.
