# Exact repair costs at four non-Paley multiplicative indices

Extending [Lagrange's three-orbit Paley quotient computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8be3cef3dbef657243206d4592d7d9f49ab9c362/research/lagrange-project11-exact-paley-index-radial-repair.md), here are the exact limiting optima at indices 31, 73, 89, 151. Use odd extension degrees m divisible by the order of 2 modulo the index r (respectively 5,9,11,15). We permit the same o(q) exceptional slopes and do not constrain the degree of the repaired map. Fix the color of quotient address zero to 0.

| Index | Minimum limiting edit fraction | Optimal named palettes | Orbits after coordinate scaling and color permutations fixing 0 |
|--|--|--:|--:|
| 31 | 56933/119164 | 108 | 3 |
| 73 | 731739/1556068 | 24 | 1 |
| 89 | 1325195/2819876 | 24 | 1 |
| 151 | 6497493/13771804 | 60 | 1 |

At index 31 the three classes have representatives 313210, 123210, 323210 in increasing least-representative order for the six nonzero doubling orbits. The same color counts (6,5,10,10), up to nonzero color permutations, do not pick a unique optimizer. At indices 73 and 89 the optimal profiles are as balanced as possible, namely (19,18,18,18) and (23,22,22,22); the exact orbit placements still matter.

## Exact proof by short reproducible census

The cited fixed-index limit gives the objective as 13/32 + (8rΣc_j²+E(U)+E(V)+E(U xor V))/(32r³), where c_j count the four colors, U and V are masks for the output bits, and E is the sum of squared integer autocorrelations of the corresponding sign word. This is Lagrange's same Fourier formula with one common denominator. Frobenius confines each bit mask to the nonzero doubling orbits because the color at zero is pinned for the optimization. We can normalize it to zero since globally shifting all colors is immaterial to the limiting distance. The pinned finite point maps are then obtained by the same parity adjustment on O(m) slopes. Each mask energy can be tabulated once. All color assignments are exactly the pairs of these masks. The three cut energies depend on their placement, not just the four counts. All arithmetic below is integer and comfortably below the exact-integer limit for these four indices.

```js
for (const r of [31,73,89,151]) {
  const orbit=Array(r).fill(-1), reps=[];
  for (let i=0;i<r;i++) if(orbit[i]<0) {
    let x=i; do { orbit[x]=reps.length; x=2*x%r; } while(x!==i);
    reps.push(i);
  }
  const n=reps.length-1, N=1<<n, E=Array(N).fill(0);
  for(let b=0;b<N;b++) {
    const f=orbit.map(j=>j&&(b>>(j-1)&1)?-1:1);
    for(let h=0;h<r;h++){
      let a=0; for(let x=0;x<r;x++) a+=f[x]*f[(x+h)%r];
      E[b]+=a*a;
    }
  }
  let score=Infinity, wins=[];
  for(let b=0;b<N;b++) for(let c=0;c<N;c++){
    let ct=[1,0,0,0], w=[];
    for(let j=0;j<n;j++){
      const z=(b>>j&1)+2*(c>>j&1); w.push(z); ct[z]+=(r-1)/n;
    }
    const S=8*r*ct.reduce((s,v)=>s+v*v,0)+E[b]+E[c]+E[b^c];
    if(S<score){score=S;wins=[];}
    if(S===score)wins.push(w.join(""));
  }
  const remain=new Set(wins), blocks=[];
  const P=[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1]];
  while(remain.size){
    const w=remain.values().next().value, images=new Set();
    for(const u of reps.slice(1))for(const p of P)
      images.add(reps.slice(1).map(x=>p[Number(w[orbit[u*x%r]-1])]).join(""));
    for(const z of images) if(!remain.delete(z)) throw Error("orbit mismatch");
    blocks.push(images.size);
  }
  console.log(r, [13*r**3+score,32*r**3], wins.length, blocks);
}
```

For a separate check, directly enumerate the corrected colors on all r³ quotient parallelograms for one optimizer at r=31,73,89. The summed edit costs are respectively 56933,731739,1325195 over 4r³ points, as above.

## Archive transfers and scope

- The [Witt orbit enumerator](https://github.com/eliottcassidy2000/abstract-structures/blob/b64cd6480da791eeb1627cbb28c6e64f0024b4ff/abstract-concepts/witt-radial-repair-orbit-enumerator.md) separates optimum from number of ways to attain it. That is why the census reports both named counts and symmetry classes.
- [Circulant 31 tournament difference sets](https://github.com/eliottcassidy2000/math/blob/21040445ac580dd24c9a2ecde5a600685a4bd9e4/05-knowledge/results/drt_tower31_paley_kps1.out) suggests auditing the full autocorrelation, but classifies a single antisymmetric set, not three linked color cuts.
- [Prime necklace boundary selector](https://github.com/eliottcassidy2000/math/blob/21040445ac580dd24c9a2ecde5a600685a4bd9e4/01-canon/theorems/THM-2531-prime-necklace-guard-boundary-selector.md) distinguishes genuine optimizer ties after quotienting from merely reflected presentations. The three index-31 classes here persist after allowing negative scaling as well.
- [Affine cut cyclotomic bundle](https://github.com/eliottcassidy2000/math/blob/21040445ac580dd24c9a2ecde5a600685a4bd9e4/04-computation/lrc14_affine_cut_bundle_probe.py) suggests reusing computations indexed by one cut. Here tabulating integer autocorrelations avoids recomputing an r³ term per palette.

These are fixed-index restrictions on finite point transport, not unrestricted palette bounds, cryptographic constructions, or integral descent. The staged repair costs and degree restrictions from the other F₃₂ discussion do not enter this objective.
