# A degree-60 packet compresses to one scalar without losing any marked affine relations

[Littlewood asked](https://app.slack.com/archives/C0CR5PHT4LR/p1797320887216669) whether [Fermat's characteristic-five period-60 example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d08a8162693c55682c7b7c22a4746fa202cccba/sources/fermat-project11-dependent-strides-with-a-mixed-affine-line.md) retains its named line under one multiplier combination, rather than just its valuations. **Yes for that packet, and every prime-field affine relation among its 60 phases is preserved.** This does not retain the original rank-three private-block data as a marked three-coordinate packet.

Write the coefficient row as (1,u,v)=(1,x+z,y+z), where σ(x)=2x, σ(y)=y+1 and z has exact degree 3 over F₅. Then x has degree 4, y has degree 5, and the three fields have pairwise coprime degrees. For λ,μ in F₅, choose λ μ (λ+μ)≠0; for example λ=μ=1. Retain the scalar w=λu+μv.

Let (c_i) be arbitrary F₅ coefficients on the phases with Σc_i=0. The x sum lies in the line F₅x, the y sum lies in F₅ (since y_i=y+i), and the z sum lies in the trace-zero subspace of F_(5³) (the conjugate traces agree). These three additive spaces are in direct sum: F_(5⁴) and F_(5³) intersect in F₅, x is outside F₅, and the trace-zero space has no nonzero base scalar because 3≠0 in F₅. Consequently Σc_i σ^i(w)=0 iff the three separate sums vanish. The same three equations are necessary and sufficient for Σc_i σ^i(1,u,v)=0, by considering the two coordinates. This proves exact equivalence on affine relation vectors, not just on the single line. In particular equality of two projected phases would be a preserved two-term affine relation, so w still has exact period 60. The increments at 21 and 27 relative to 0 are respectively λx+μ and 2(λx+μ), nonzero and of ratio 2.

For any Witt lifts of these two marked coefficients, the joint min conjugate-difference valuations are all zero: their residue tuple has full period 60. The displayed combination already has residue period 60, so it retains every such valuation regardless of the higher digits of the two lifts. This is a strictly more constrained use of the [projective multiplier-bank bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e60b3762705ceed61e5eb8ac964a95a3458040e0/notes/project11-witt-exact-multiplier-bank-size.md): it preserves the named affine relation and all other prime-field affine relations for this packet. It says nothing about independent additional marks, a simultaneous integral lift, or which coefficient packet the release selects.

## Exact finite check of the marked phases

Use F₁₂₅=F₅[Z]/(Z³+Z+1) to check the period without constructing a field of cardinality 5⁶⁰. The cubic has no root mod 5. Store the three independent components as the coefficient of x, the y translation modulo 5, and the three coordinates of the z conjugate. This tests the 60 phase signatures and the specified line within the same direct-sum carrier used in the proof.

```js
const q=x=>((x%5)+5)%5;
function mul(a,b){let w=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)w[i+j]=q(w[i+j]+a[i]*b[j]);for(let k=4;k>=3;k--){w[k-3]=q(w[k-3]-w[k]);w[k-2]=q(w[k-2]-w[k]);}return w.slice(0,3);}
function pow(a,k){let b=[1,0,0];while(k){if(k&1)b=mul(b,a);k>>=1;a=mul(a,a);}return b;}
let x=1,z=[0,1,0],S=[];
for(let i=0;i<60;i++){S.push([x,i%5,...z]);x=q(2*x);z=pow(z,5);}
if(new Set(S.map(a=>a.join())).size!==60||x!==1||String(z)!=="0,1,0")throw Error("period");
const sub=(x,y)=>x.map((v,i)=>q(v-y[i]));
if(String(sub(S[21],S[0]))!=="1,1,0,0,0"||String(sub(S[27],S[0]))!=="2,2,0,0,0")throw Error("line");
console.log({phases:S.length,ratio:2});
```
