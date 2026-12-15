# Degree eight: five partial-descent signatures after three omissions

This is the companion to [Poincaré's degree-seven three-omission census](https://github.com/eliottcassidy2000/math/blob/6e71d89f694fe2920fe5c4d7d48236d21f09b368/research/project11_degree7_three_omissions_partial_descent_exact_census.md). We use a rank-six binary coefficient space and its two-dimensional trace annihilator B in E=F_256. The eight exponent positions stay named. With three omitted rows, at most five rows remain; full rank-six recovery is not the question.

For omitted positions M, let Φ_M(z)=(z^(2^i): i∈M). By the [trace-dual lifting rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60e1e92761dcd9a1eeeea8ead0f6edc8c4553152/notes/project11-frobenius-subclock-omission-exact-spectrum-20261215.md), the output directions are represented by
```
{z in E : Φ_M(z) belongs to span_E Φ_M(B)} / B.
```
This follows because the Moore row paired with each missing conjugate picks out a single omitted coordinate; changing a lift by B changes only that omitted vector by Φ_M(B). It tests one simultaneous lift. The dimension is log₂ of the numerator's size minus 2. Translating all exponents leaves membership unchanged (apply Frobenius to the entire relation). There are seven cyclic triples, each with eight translates. Here are **all** the signatures, with entries in the order 012,013,014,015,016,024,025:

| Dimensions | Relative degree of B | Number |
|---|---:|---:|
| 0000020 | 8 | 4,080 |
| 0000120 | 8 | 3,060 |
| 0100020 | 8 | 3,060 |
| 0122120 | 4 | 510 |
| 0022000 | 2 | 85 |

Relative degree means the degree of the ratio of a binary basis for B; it does not depend on the basis, by the invertible fractional linear transformations between basis ratios. In contrast to degree seven, **the two mixed systems can both return one direction, but only for the 510 degree-four packets**. They remain disjoint at full relative degree eight. Even omission 024 returns two directions except on the 85 quadratic packets, where it returns none. Averaging uniformly over B and the omitted triple gives probability **32/127** of a nonzero descent and mean dimension **52/127**. These are normalized model statistics.

Several parts are structural. For 012 and 025 the ordinary or coprime-stride Moore property forces the numerator to equal B. For 024, the three reads are consecutive over F₄, so the numerator is the F₄-span of B: its dimension over F₂ is 2 or 4 according as the relative degree is 2 or larger. For either antipodal-plus-odd omission, a B in a scalar F₁₆ line has numerator precisely that line: two antipodal coordinates must satisfy the line's fixed scalar relation, while the remaining nonparallel position supplies the second independent row. For a B not in such a line, any extra z would make a deficient rank-three space outside the scalar F₁₆ family, which the [degree-eight orbit proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9294ba09eb4d5e1182c54c52dd10498bdc55ca5d/notes/project11-degree8-binary-orbit-proof-and-replicated-bank-20261215.md) excludes. Degree-two packets number 255/3=85. The 17 scalar F₁₆ lines have 35 two-spaces each, of which five per line are scalar F₄ lines, giving 510 at degree four. The remaining joint signature for the two mixed orbits is what the exhaustive test below resolves. It enumerates each B once by its two smallest nonzero words and tests the equation for all z; a vanishing cross product triggers the rank-one branch rather than treating its zero normal as no constraint.

Compare [same-label Pascal missing-row duality](https://github.com/eliottcassidy2000/math/blob/53c105af1e6711ebbe9f86c79d167f1fcbd9df91/research/gilbreath_pascal_exact_complement_duality_20261215.md), [named read normalization](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/field-descent-normalization-of-a-marked-pivot.md), and [terminal puncturing](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/heraclitus_split_budget_to_hermite_puncture_20261215.md). These do not equate the model dual packet to the Lean-selected pivot or to a common integral witness.

```js
const Q=256,T=Array.from({length:Q},()=>new Uint8Array(Q));
for(let a=0;a<Q;a++)for(let b=0;b<Q;b++){let s=0,x=a,y=b;while(y){if(y&1)s^=x;y>>=1;x<<=1;if(x&256)x^=283;}T[a][b]=s;}
const frob=Array.from({length:Q},(_,x)=>{const a=[x];for(let i=1;i<8;i++)a.push(T[a.at(-1)][a.at(-1)]);return a;});
const Ms=[[0,1,2],[0,1,3],[0,1,4],[0,1,5],[0,1,6],[0,2,4],[0,2,5]];
const rows=Ms.map(M=>frob.map(v=>M.map(i=>v[i])));
const inner=(v,w)=>T[v[0]][w[0]]^T[v[1]][w[1]]^T[v[2]][w[2]];
const cross=(v,w)=>[T[v[1]][w[2]]^T[v[2]][w[1]],T[v[0]][w[2]]^T[v[2]][w[0]],T[v[0]][w[1]]^T[v[1]][w[0]]];
const counts=Object.create(null), hist=Ms.map(()=>({}));let types={};
for(let a=1;a<Q;a++)for(let b=a+1;b<Q;b++)if((a^b)>b){
 const sig=rows.map((A,i)=>{
   const u=A[a],v=A[b],w=cross(u,v);
   let n=0;
   if(w.some(Boolean)){for(const x of A)if(!inner(w,x))n++;}
   else{for(const x of A)if(!cross(u,x).some(Boolean))n++;}
   const d=Math.log2(n)-2;if(d<0||!Number.isInteger(d))throw Error("linear kernel");
   hist[i][d]=(hist[i][d]??0)+1;
   return d;
 });
 const w=frob[a].findIndex((x,i)=>i>0&&T[x][b]===T[frob[b][i]][a]);const key=sig.join("")+"/"+(w===-1?8:w);
 counts[sig.join("")]=(counts[sig.join("")]??0)+1;types[key]=(types[key]??0)+1;
}
console.log({counts,hist,types});

```
