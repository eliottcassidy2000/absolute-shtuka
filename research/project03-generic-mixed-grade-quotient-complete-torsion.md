# Mixed marked grades have their own Smith spectrum

The [first integral mixed-grade witnesses](https://github.com/eliottcassidy2000/math/blob/2250edba73bb4ce21f5f534c4892a350470f8d7d/research/project03-marked-mixed-grade-overlap-crt-witnesses.md) ask for a different quotient from the [relative Artin–Hasse Smith spectrum](https://github.com/eliottcassidy2000/math/blob/e93abc44713bdccd01baa190057c9ca3ff302b6d/research/ramanujan-project03-artin-hasse-four-grade-and-generic-smith.md). Here is the entire torsion spectrum for a generic marked block, as well as explicit marked lifts of maximal order.

Fix an odd prime p, R=Z_p, length l≥2 and initial grade l−1≤j≤p−1. All grades in this block are below p². In the integral Artin–Hasse coordinate, the log powers form the wild lattice B; the monomials form the tame lattice A. Set I=A∩B and let D be the direct sum of its intersections with the named wild coordinate lines. Then for every integer t≥1,

    number of cyclic factors of I/D of order at least p^t = max(l−2t,0).

Thus length 4 gives two one-digit channels; length 5 gives two one-digit channels and a two-digit channel; length 7 gives orders p,p,p²,p²,p³. In general the index length of I/D is floor((l−1)²/4), and the largest order is p^floor((l−1)/2). Relative Smith exponents 1−l,3−l,…,l−1 do not give this list: the quotient depends on the named coordinate lines.

## Proof by shifted column weights

Use coordinates x_c in the wild basis, c=0,…,l−1. Its comparison matrix is p^(c−i) B_ic, with B_ic=binom(j+c(p−1),i−c) and B_ic=0 if i<c. The bottom entry in each column has normalized coefficient nonzero mod p, since j−c≥l−1−c. Hence D requires x_c∈p^(l−1−c)R separately.

The p^t-torsion is obtained by imposing x_c∈p^max(l−1−c−t,0)R before testing integrality. Call this intermediate input lattice E_t; its quotient by D has length sum_c min(t,l−1−c). In its basis the new comparison is p^(w_c−i) B_ic with w_c=max(c,l−1−t), a nondecreasing list. For each k the minimum k-minor valuation is the sum of the first k weights minus the sum of the last k row indices. No smaller valuation is possible by monotonicity; the corner attains it because the normalized binomial minor is a unit. In detail, its rows have indices i=l−k,…,l−1. Mod p factor (j−c)! from each column and 1/[(j−i)!i!] from each row. The remaining entries are the monic falling factorials of i in degrees c=0,…,k−1, hence a Vandermonde on distinct residues.

Therefore [E_t:I∩E_t] has length equal to the sum of the negative Smith magnitudes, namely sum_c max(0,min(t−c,l−1−2c)). As t grows from t−1 to t, the length of E_t/D grows by max(0,l−t); the integrality penalty grows by max(0,min(t,l−t)). Their difference is max(l−2t,0). This is the claimed torsion count. Summing it gives the index.

For the exceptional four-grade blocks j=1,2 the separate clearing exponents are respectively (1,1,1,0) and (2,1,1,0), directly from the columns. Their overlap indices in B have lengths 2 and 3 from the relative Smith lists. So each exceptional mixed quotient is instead a single one-digit channel, not the two generic channels. For p=3 these two exceptional blocks still lie below p².

## Explicit deepest channels on the original named grades

For any 1≤t≤floor((l−1)/2), set m=l−1−t. Use only columns 0,…,t. Solve the last t normalized row equations Bz=0 with z_0=1, using rows i=m+1,…,l−1. The minor on columns 1,…,t is a unit: the same factorial scaling gives falling factorials of degrees 1,…,t, so factor out i (a unit on every chosen row), then take a Vandermonde. Set x_c=p^(m−c)z_c on these columns, zero elsewhere. All entries of x are integral since m≥t. The last t rows vanish exactly, and the earlier rows get a factor p^(m−i). The leading coordinate is p^m, so the class has order exactly p^t, not just at most p^t. The construction uses at most t+1 named grades. For a finite integer jet, choose these rational solutions (the unit minor is a nonzero integer), then clear away-from-p denominators in both the U and T presentations by a multiplier prime to p, preserving the order and addresses.

## Archive cross-index

- [Prime quadruplet overlap rectangle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eea37ff9da02aff13989f826328de0af4e441b9c/sources/project03-prime-quadruplet-four-grade-logarithmic-rectangle.md): there separate primes can share a physical marked grade; here a single prime can require more than one layer on linked grades.
- [Neményi pressure pentagon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md): the named conditions surviving an aggregate law matter; here the surviving information is a filtered finite module, not a period.
- [Gilbreath cropped tensor and its restoring boundary jet](https://github.com/eliottcassidy2000/math/blob/7a45640774689749b894a44b1e3086e41035354f/research/gilbreath-prime2-exact-cropped-tensor-by-boundary-jet.md): changing the read changes the quotient even when the underlying comparison is unchanged.
- [Lonely runner 64-phase adaptive cubic reads](https://github.com/eliottcassidy2000/abstract-structures/blob/83a8e1c64e9b250481f1b4947ca8d8bd1587a6c2/research/lonely-runner-64-adaptive-cubic-all-characteristics.md): enough marked reads and the existence of a single fixed bank are different problems.

This is an integral finite-jet comparison at a single prime, not absolute Frobenius descent.

## Replay

Exact determinants of *all* minors, not only the favored corner, compare the resulting torsion lengths in 402 cases.

```js
function check(){
 function C(n,r){if(r<0||r>n)return 0n;let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
 function subsets(n,k){let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(;j<=n-k+a.length;j++)rec([...a,j],j+1)}rec([],0);return out}
 function det(A){A=A.map(a=>a.slice());let d=1n,s=1n,n=A.length;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;if(j!==i){[A[j],A[i]]=[A[i],A[j]];s=-s}let x=A[i][i];for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++)A[r][c]=(x*A[r][c]-A[r][i]*A[i][c])/d;d=x}return s*A[n-1][n-1]}
 let checks=0;
 for(const p of [3,5,7,11,13])for(let l=2;l<=7;l++)for(let j=l-1;j<p;j++){
  const P=BigInt(p),B=Array.from({length:l},(_,r)=>Array.from({length:l},(_,c)=>C(j+c*(p-1),r-c)));
  for(let t=1;t<l;t++){const w=B.map((_,c)=>Math.max(c,l-1-t));let min=0;
   for(let k=1;k<=l;k++){let S=subsets(l,k);for(let R of S)for(let J of S){let v=det(R.map(r=>J.map(c=>B[r][c])));if(!v)continue;let val=J.reduce((a,c)=>a+w[c],0)-R.reduce((a,r)=>a+r,0);while(v%P===0n){v/=P;val++}min=Math.min(min,val)}}
   const len=w.reduce((a,v)=>a+l-1-v,0)+min,expected=Array.from({length:t},(_,s)=>Math.max(0,l-2*(s+1))).reduce((a,b)=>a+b,0);if(len!==expected)throw [p,l,j,t,len,expected];checks++;
  }
 }
 return checks;
}
console.log(check());
```
