# Minimum-state all-cut clocks: cyclic rigidity, exact horizon and local report bank

The all-cut positive clock model is a probability law on finitely many states a=(a_1,...,a_r), each a_i>=0 and sum a_i=T. It requires E exp(i sum_{i in S} a_i)=0 for every nonempty proper subset S. Complementary subsets give conjugate reports times exp(iT). This is distinct from the named harmonic hexagon (mixed frequency differences); it responds to the [four-port all-cut block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de35c770bae027ea20d025da91bbaf22d91f0cbe/sources/artin-tetrahedral-all-cut-9364-9366.md) and [the exact three-tone rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/c14b7e23ce506280117bdd4e6ef7abaa3b358e22/abstract-concepts/artin-seven-atom-linear-rigidity-and-report-budget.md). It does not locate an Artin divisor or prove existence of a global shtuka.

## State threshold and all equality laws

Write z_i=exp(i a_i). For every permutation of the ports, the r prefix characters 1,z_(i1),z_(i1)z_(i2),...,product up to r-1 are orthonormal: any quotient of two distinct prefixes is a proper cut or its conjugate. Thus support size >=r, regardless of horizon.

If there are exactly r states, the square weighted character matrix is unitary, so its row norms give every weight 1/r. Swap the first two ports of any permutation. The two prefix bases share r-1 vectors; the two differing singletons must be proportional. Since every pair of ports can be first, z_i=c_i z for constants c_i of unit modulus and one common variable z on the states. E z^k=0 for 1<=k<r from the cuts of size k. Newton identities (or the rank of the Fourier Vandermonde) show the r phase values are the r roots of one unit scalar, with no repetitions. Absorb that rotation into the c_i. Up to state relabeling, every exact r-state phase law is thus

    z_i(j)=c_i * exp(2π i j/r),  j=0,...,r-1,  w_j=1/r.

Conversely these laws cancel all proper cuts, and the simplex condition is a separate lift: the product of all z_i is independent of j and must equal exp(iT).

The physical time bound is exact. In each port the least nonnegative lifts of its r equally spaced phase values sum to r b_i + π(r-1), where 0<=b_i<2π/r. Hence any such clock has mean T>=π(r-1)+sum b_i >=π(r-1). Equality forces b_i=0 and no extra wraps. All ports have phase residues (j+s_i) mod r, with integer shifts s_i. Constant total sum from one j to the next forces exactly one wrap at every step, hence the shifts s_i are all different. Conversely choose s_i=i-1. Each state allocates the same multiset {0,2π/r,...,2π(r-1)/r}. Every subset S has multiplier the geometric sum at exponent |S|, which vanishes. There are precisely (r-1)! such shortest clocks on named ports, modulo permutation of the states (a global cyclic shift of j does not change the law).

For a tick grid θ=2π/M, existence of an exact r-state law at any horizon requires r|M, by taking adjacent phase ratios in one port. That divisibility suffices at the minimum horizon. In particular half-turn grid clocks with r>2 cannot be minimum-state clocks; uniform parity at the grid's all-cut threshold instead uses 2^(r-1) physical states. The continuous optimum at r=4 is below 3π, so it must have >4 states. This is a support/time tradeoff, not an unrestricted horizon proof.

## Sharp local budget on the r-state stratum

Fix the physical total phase modulo 2π and work near any exact r-state phase law. Write small real perturbations x_(ij) of angle on port i at state j and u_j of its weight. Fix the translation gauge Σ_j x_(ij)=0 for every port. The common product and mass constraints give Σ_i x_(ij)=0 for every state and Σ_j u_j=0. This is r(r-1) real parameters: (r-1)^2 for the angle matrix and r-1 weights. Let ζ=exp(2πi/r). After dividing a cut moment by its constant factor c_S, its differential is

    d m_S = U_k + (i/r) Σ_(i in S) X_(i,k),
    k=|S|,  U_k=Σ_j u_j ζ^(kj), X_(i,k)=Σ_j x_(ij) ζ^(kj).

The conjugacy of the real transforms couples k to r-k; proper cuts come in those same complementary pairs.

For 1<=k<r/2, there are exactly r complex variables (one weight and r port modes with their sum zero). At least r named size-k reports are necessary for linear noise control. They suffice: choose a fixed k-set S0, then r-1 swaps along a spanning tree of the complete bipartite graph S0 vs its complement. Each new row is S0-i+j. Its difference from the base row is e_j-e_i. These r-1 tree differences span the sum-zero subspace; the base row handles U_k. No numerical coincidence or random basis required.

For r even, middle size k=r/2 is self-conjugate. The Fourier variables are real. The real part of *every* report is the same U_k, and the imaginary part is one sum of X modes. Thus r-1 independent cut pairs are necessary and sufficient: the projected fixed-cardinality rows span the r-1 dimensional sum-zero subspace, so choose a basis among the same tree-swap rows. Opposite cuts have opposite projections and cannot both be in this basis.

Combining independent Fourier blocks yields the exact minimal local complex-report count

    odd r:  r(r-1)/2
    even r: r²/2 - 1.

This counts physical cut pairs up to complementation, not both conjugate readings. Examples r=3,4,5,6,7,8,9,10,11,12 give 3,7,10,17,21,31,36,49,55,71 versus full banks 3,7,15,31,63,127,255,511,1023,2047. Four-port case needs all seven cut pairs; at eight only 31 of 127. The lower bound is on *linear* local stability: a smaller bank has a nonzero vector in the differential kernel, so perturbation t yields O(t²) residual while the gauge-fixed change is order t. This does not assert exact nonlinear global nonidentifiability from every smaller bank.

Since each chosen block has full column rank, the inverse-function theorem applied to independent real rows gives local Lipschitz inversion. On the compact torus of phases and probability weights, any sequence of at-most-r-state clocks with *all* report magnitudes going to zero limits to an exact r-state law, by the prefix orthogonality bound. Thus no vanishing weights or repeated atoms escape the classification; uniform translates of the local charts yield O_r(η) coordinate/weight stability for full-bank leakage η. The fixed product can vary with T; align it by a constant port translation and use the same charts. Choose nearby exact real lifts; since all observed physical sums were T, their exact sums remain T (choose nearest lifts and use the same product, then differences are multiples of 2π smaller than 2π). If any is slightly negative, translate all states in that port by the same O_r(η), keeping every exact cut zero. The new exact law has horizon T+O_r(η). Therefore

    T >= π(r-1) - O_r(η)

for at-most-r-state clocks. Linear exponent is sharp by shrinking every phase of the shortest r-state clock by the same factor, which lowers its window by ε and changes every cut by O(ε). This argument is not a stability assertion for arbitrary support.

## Additional finite tradeoff below state threshold

For n<r states, the Gram matrix G of the r chain characters has trace r and rank<=n, so tr(G²)>=r²/n. The largest all-cut leakage is at least sqrt((r-n)/(n(r-1))). At n=r-1, deleting one cyclic rotation and assigning uniform mass to the rest attains exactly 1/(r-1) on every proper cut, still at horizon π(r-1). Thus increasing to r states is a genuine exact-cancellation threshold. More generally a cyclic difference set D of n residues in Z/r gives equality wherever such a difference set exists. The magnitude of the sum over D for any nontrivial character squares to n−λ with λ=n(n−1)/(r−1), and the corresponding normalization is the same Welch bound. This is an explicit sufficient construction, not a claim that every pair r,n admits a difference set.

## Replay

1,024 rank checks on tree-swap rows through r=64, including 32 independent middle-mode projection rank checks, were run over F_1000003 (full modular rank certifies the rational rank). 8,166 proper cuts for r=2..12 were checked by exact cyclic residue multiplicities; no floating-point zero test necessary.

```js
function rows(r,k){
 const a=Array.from({length:r},(_,j)=>+(j<k)),R=[a];
 for(let j=k;j<r;j++){let b=a.slice();b[0]=0;b[j]=1;R.push(b)}
 for(let i=1;i<k;i++){let b=a.slice();b[i]=0;b[k]=1;R.push(b)}
 return R;
}
const P=1000003,mod=x=>((x%P)+P)%P,pow=(a,n)=>{let v=1;while(n){if(n%2)v=v*a%P;a=a*a%P;n=Math.floor(n/2)}return v};
function rank(m){let a=m.map(r=>r.map(mod)),h=0;for(let j=0;j<a[0].length;j++){let i=a.findIndex((r,k)=>k>=h&&r[j]);if(i<0)continue;[a[h],a[i]]=[a[i],a[h]];let inv=pow(a[h][j],P-2);for(let t=j;t<a[h].length;t++)a[h][t]=a[h][t]*inv%P;for(let i=h+1;i<a.length;i++)if(a[i][j]){let q=a[i][j];for(let t=j;t<a[i].length;t++)a[i][t]=mod(a[i][t]-q*a[h][t])}h++;if(h===a.length)break}return h}
for(let r=2;r<=64;r++)for(let k=1;2*k<=r;k++){
 const R=rows(r,k);if(rank(R)!==r)throw Error('rank');
 if(2*k===r&&rank(R.map(x=>x.slice(0,-1).map(z=>z-x.at(-1))))!==r-1)throw Error('mid');
}
let reads=0;
for(let r=2;r<=12;r++)for(let m=1;m<(1<<r)-1;m++){
 let a=Array(r).fill(0);for(let j=0;j<r;j++){let s=0;for(let i=0;i<r;i++)if(m>>i&1)s+=(i+j)%r;a[s%r]++}
 let k=m.toString(2).split("1").length-1,g=(a,b)=>b?g(b,a%b):a,q=g(k,r),c=a.filter(x=>x);
 if(c.length!==r/q||c.some(x=>x!==q))throw Error('orbit');reads++;
}
console.log(reads)
```

Three archive lenses: [weighted danger-cover nerve](https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad) suggests marking the cut rather than summing all holes; [Möbius ladder fractional relay](https://github.com/eliottcassidy2000/math/commit/74a08c35629cd0bbc1ea54097a5b982e185514cf) separates a local cut witness from full alphabet size; [rank-one and rank-two Coxeter-Catalan counts](https://github.com/eliottcassidy2000/math/commit/3de2d987a1977a862a403b9a1b102c1dbee3acd3) suggest indexing the full physical menu by rank before comparing growth. These are prompts, not deductions of the clock theorem.