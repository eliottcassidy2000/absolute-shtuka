# One unramified cubic can replace a whole depth-four split padding block

The [quadratic gap at derivative depth three](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b14604bf4d9c46d23fc19910129430c9414db604/sources/project11-two-opposite-outliers-padding-thresholds.md) comes from a square test. At derivative depth four, a cubic residue polynomial controls the analogous comparison. This extends the [depth-four split test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f293226fc0d89a36945c390329472daa5d1eb10/sources/project11-depth-four-split-padding-cubic-moment-and-scalar-trade.md), but does not change the full weighted-witness problem.

## The exact first-block test when three new roots fit

Let p≥5 and use one fixed residue cluster c+p u_i of size n with n≡−3 mod p⁴. If the first final degree is to be attained, add exactly three normalized roots, whose target moments are S mod p³, Q mod p², C mod p. Newton identities force the residue polynomial
```
g(T)=T³−E₁T²+E₂T−E₃ in F_p[T]
E₁=S,   E₂=(S²−Q)/2,   E₃=(C−S Q+E₂S)/3       (mod p).
```
- One full unramified cubic orbit is possible **iff g is irreducible**. Necessity follows because reduction of an unramified orbit with three distinct residues is irreducible. Conversely choose integral E₁ lifting S mod p³, E₂ lifting (E₁²−Q)/2 mod p², and E₃ giving the required residue. This one monic polynomial realizes all moments and, by irreducible separable reduction, gives an unramified cubic packet. In fact these coefficients give a polynomial irreducible over Q as well.
- Three split factors are possible iff g splits into linear factors over F_p and the tuple of its roots passes the lift test. When at least two residues differ it always lifts; for a triple residue a the extra condition is Q≡2aS−3a² mod p². If g has a separable 1+2 pattern, mixed orbit padding works, but neither three split linear factors nor a cubic orbit works at this degree.
- If one merely allows an irreducible cubic over Q whose three roots all have the same reduction at p, that is a different condition. The test above specifically asks for an unramified packet with degree-three residual Frobenius.

## An explicit separation at seven

Take n=2398=7⁴−3. In the cluster with center zero take **two copies** of normalized offsets (−1,−30,31), and 2392 zeros. Its sum is zero, its square sum is divisible by 49, and its cubic sum is 1 mod 7. The target residue cubic is therefore **T³−2**, since 3·2≡−1 mod 7. It is irreducible at seven: cubes in F₇ are 0,1,−1. For the fixed monic product in the original root coordinate, add the single cubic **T³−2·7³**; its normalized Newton moments are 0,0,6. Its three geometric roots have distinct normalized residues forming one Frobenius orbit. They are still in the same original residue cluster at center zero.

| Requirement | Added geometric roots | Final degree |
|---|---:|---:|
| One monic cubic orbit, scalar 1 | 3 | 2401 |
| Split monic factors, scalar 1 | 2404 | 4802 |
| Split monic factors, scalar 7 | 3 | 2401 |

For the middle row, the degree grid and irreducible residue cubic rule out every smaller split padding. An explicit witness uses the six negatives of the old nonzero offsets, plus zeros, through total padding 2404. With scalar 7 the required derivative precision drops to three and three zero roots suffice. Thus orbit freedom and one scalar digit each independently recover the full low-degree block. In contrast to the prior quadratic example, the first two moments even pass at the stricter precisions before padding; the obstruction is entirely cubic.

```js
const u=[-1,-30,31,-1,-30,31], p=7;
const sum=(u,j)=>u.reduce((s,x)=>s+x**j,0),mod=(x,p)=>(x%p+p)%p;
if(sum(u,1)%p**3||sum(u,2)%p**2||mod(sum(u,3),p)!==1)throw Error("old");
if(Array.from({length:p},(_,a)=>mod(a**3-2,p)).includes(0))throw Error("cubic");
const v=[...u,...u.map(x=>-x)];
if((2398+2404)%p**4||sum(v,1)%p**3||sum(v,2)%p**2||sum(v,3)%p)throw Error("split");
```

The [first-extension read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md) distinguishes the orbit from the split tuple; the [pooled wing collision](https://github.com/eliottcassidy2000/absolute-shtuka/blob/085e6fd6272052bef6bbe5592c25262ff3bb7396/sources/project11-pooled-two-binomial-wings-sharp-collision-criterion.md) shows why the packet label can be necessary to assign this correction to the right cluster. The [named frieze lift](https://github.com/eliottcassidy2000/math/blob/ca2e6d56405a1745b1f08360ffedbc07f8a0d70f/research/frieze-nonunit-pivot-precision-image-exact-filtration.md) is another instance where a residue-level fit and permission to lift individual coordinates are different facts.
