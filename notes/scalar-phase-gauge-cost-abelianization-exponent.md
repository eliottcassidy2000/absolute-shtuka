# Scalar phase-gauge precision is priced by the abelianization exponent

This concerns **two supplied exact scalar 2-cocycles** and the change of scalar frame between them, not existence or uniqueness of the matrices in the [ramified projective lifting theorem](projective-ramified-seam-lift-and-sharp-conjugacy-radius.md). The latter can lose digits valued by the full group order; the scalar question is strictly smaller.

Let L/K be a cyclic local chart of residue characteristic p, with valuation v=v_L and coefficient generator σ, and H a finite group, not necessarily abelian. Suppose α and α′ are exact normalized scalar 2-cocycles with trivial H-action on scalars and with the same exact Frobenius comparison characters or cochains: their σ-ratios are equal at every pair. Suppose α′/α≡1 modulo π^n. Set
```
b = v(p)/(p−1),     I_n = K ∩ π^n O_L,
n_K = min{v(x) : 0≠x∈I_n}.
A = v(exp(H/[H,H])).
```
If n_K−A>b, there is a unique scalar gauge in the injectivity disk of the logarithm changing α into α′, and it costs **at most A digits** from n_K. More precisely the gauge at g retains at least n_K−v(ord(g mod [H,H])) digits. In particular a perfect group pays no digits for a nearby scalar phase-table change, even when its group order is divisible by p. This is a scalar result, not a claim of lossless projective matrix conjugacy for perfect groups.

## Proof and exact no-loss obstruction

The ratio β=α′/α is σ-fixed, so log β=B is an exact additive normalized 2-cocycle taking values in I_n. Work first over the field K, where division loses no information. Averaging the additive cocycle identity gives the unique normalized primitive
```
C(g)=|H|⁻¹ Σ_h B(g,h),    B(g,h)=C(g)+C(h)−C(gh).
```
Uniqueness holds because an additive homomorphism from a finite group to the characteristic-zero field is zero. The key step is to take the class **after** solving: modulo I_n the equality makes [C]:H→K/I_n a homomorphism. It factors through H/[H,H], hence ord(g mod [H,H])·C(g)∈I_n for each g. The group order was a proof of invertibility over the field, not the precision price. All C(g) lie inside the exponential disk under the displayed hypothesis. Then u_g=exp C(g) is fixed by σ, has the stated precision, and changes α to α′ by the factor u_g u_h/u_(gh).

The exact obstruction to retaining depth n is the additive character [C]. Every homomorphism H/[H,H]→K/I_n occurs: choose arbitrary normalized lifts C(g), take their additive coboundary in I_n, and exponentiate there. Thus depth-n scalar phase differences modulo depth-n scalar gauges are classified by Hom(H/[H,H],K/I_n). In normalized notation this statement is relative to a fixed exact starting cocycle and a fixed Frobenius comparison. It does not compare arbitrary rounded multiplication tables.

## Sharpness and a check

Let p^a>1 be the p-part of exp(H/[H,H]). Choose a quotient onto C_(p^a), an element whose image there is 1, and x∈I_n with v(x)=n_K. For an element of residue i in that quotient, take C(g)=i x/p^a using the least nonnegative representative. Its coboundary is x times the ordinary carry. At the marked element with residue 1 the cost is exactly v(p^a), as uniqueness inside the log disk rules out a closer gauge. In the reverse direction at a perfect H, the character [C] necessarily vanishes. These examples are exact even after enlarging n.

A small finite replay uses scaled integer numerators in place of field division. The sign quotient of S₃ gives the same carry as C₂, while averaging all six values still yields one half; at p=3 (where 6 but not 2 loses a digit) no loss follows.

```js
const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const parity=p=>p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>y<x).length,0)%2;
const mul=(p,q)=>q.map(i=>p[i]);
for(const g of P){
 const i=parity(g);
 let total=0;
 for(const h of P){
  const j=parity(h), k=parity(mul(g,h));
  const carry=(i+j-k)/2;
  if(carry!==Math.floor((i+j)/2))throw Error("carry");
  total+=carry;
 }
 if(total!==3*i)throw Error("average numerator");
}
for(const m of [2,3,4,8,9])
 for(let i=0;i<m;i++){
  let s=0;for(let j=0;j<m;j++)s+=Math.floor((i+j)/m);
  if(s!==i)throw Error("cyclic average");
 }
```

This identifies exactly what the scalar comparison forgets at finite precision: an abelian quotient of the prescribed table, even when that table is noncommutative. It does not infer the table from the released rank or paired-label reads.
