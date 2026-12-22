# A heptagonal Green matrix compresses three-clock torsion addition chains

2026-12-22. Improves the leading coefficient in the root-cost upper bound of [Riemann's logarithmic optimality theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8356eb46c866d42e2488f517d635f4a92baf9ee7/research/riemann-project03-three-clock-torsion-capacity-log-optimal.md) and complements [Lagrange's finite 45-root example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/716619b4af13a3dbfdbb9deb4085c6206b910009/research/lagrange-project03-small-tame-three-clock-residue-torsion-addition-chain.md). The construction is uniform in the target integer H and uses the grounded three-shore relation circuit from [our CRT tame torsion theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5d760bcd3c61b8a8d5765c0672dadfc5c5bd634/research/weil-project03-three-saturated-clocks-tame-torsion-compiler.md). It yields a new asymptotic upper bound on physical roots, not an optimal constant claim.

For sufficiently large H, any ε>0, the number of relations/physical roots needed for a single terminal cap Ht=0 is at most

    (6/log₂ λ + ε) log₂ H + O_ε(1),
    λ = 1/[2−2cos(π/7)] = 5.0489173395...,
    6/log₂ λ = 2.5685216750....

In particular for H=p^b this is (2.56853+ε)b log₂ p+O_ε(1), below three roots per binary digit. For a fixed list b_i, disjoint circuits give this coefficient times (Σ b_i) log₂ p. Physical coset label availability remains a prerequisite (Linnik gives infinitely many primes with enough labels as before). This is an upper bound; the determinant lower bound 2/log₂3 ≈1.26186 per bit still leaves a gap.

## 1. Six-gate growth cycle

The only allowed relation is one variable per shore X,Y,Z, with ground 0 allowed; a new variable is the negative sum of the other two. All actual variables are fresh, even when a register name is updated. Old variables remain defined, never overwritten. Store positive and negative registers on each shore. Begin a radix block with X=Y=t_0 and Z=−t_0, and regard other register slots as ground zero.

The following seven assignments initialize the growth sector from t_0 (magnitudes displayed; sign determined by slot):
```
Z- ← X+ + Y+       : 2
X+ ← Y- + Z-       : 2
Y- ← X+ + Z+       : 2
X+ ← Y- + Z-       : 4
Z- ← X+ + Y+       : 5
Y+ ← X- + Z-       : 5
Z- ← X+ + Y+       : 9
```
Here e.g. Z- means a new register whose actual value is minus the sum of two positive inputs. The unused Z+ and X- are always the blind zero label in this macro.

At this point the magnitudes (a,b,c)=(X+,Y+,Y-)=(4,5,2) times t_0 and Z-=a+b. Repeat the following six assignments:
```
X+ ← Y- + Z-
Y- ← X+ + Z+
X+ ← Y- + Z-
Z- ← X+ + Y+
Y+ ← X- + Z-
Z- ← X+ + Y+
```
The recurrence is exactly

    (a',b',c')^T = M(a,b,c)^T,
    M=[[2,2,1],[2,3,1],[1,1,1]].

After k repetitions, the negative Z output has magnitude B_k=a_k+b_k, where the coefficients start at (4,5,2). Thus B_0,... are 9,45,227,1146,5786,29213,147494,744685,3759853. Each block uses 7+6k addition relations to multiply the input by the integer B_k.

## 2. The heptagonal eigenvalue is a grounded path Green function

Direct multiply shows M^{-1}=[[2,-1,-1],[-1,1,0],[-1,0,2]], which after swapping the first two coordinates is the tridiagonal path matrix

    L=[[1,-1,0],[-1,2,-1],[0,-1,2]].

It has free left boundary x_0=x_1 and grounded right boundary x_4=0. The three modes x_i=cos((i−1/2)θ) obey θ=(2j−1)π/7 for j=1,2,3. The smallest eigenvalue is 2−2cos(π/7), giving the stated Perron eigenvalue for M. Equivalently its characteristic polynomial is λ³−6λ²+5λ−1. Since M is strictly positive and the starting and output vectors are positive, B_k grows as a positive constant times λ^k. No optimal switching-spectrum assertion is required.

## 3. Radix digits and the exact integral cap

For any fixed k, precompute signed copies of every scalar j·t on each shore for 1≤j<B_k; this costs O(B_k), a constant independent of H. For example, from positive (j−1) on X and positive 1 on Y define −j on Z, then make all other signed copies using one blind reference. Each introduces one relation and one fresh variable; all are exact unit definitions of the original free seed t.

Read the base-B_k expansion of H from left to right. Initialize the three accumulator signs for the leading digit from its precomputed copies. To append a digit r after a multiply macro, use the negative Z output −B_k t_0 and the stored negative digit −rt on X. One relation defines the new positive Y as B_k t_0+rt. Two blind-reference copies create its negative Z and positive X. Thus a full radix digit costs exactly 10+6k fresh relations, even when r=0 (use ground). The accumulator always resumes the original three-slot pattern; other slots of the macro remain ground. At the end a one-variable cap imposes Ht=0.

This is a square relation matrix of size equal to the variables: every definition eliminated its new variable with unit pivot, then only the terminal cap remains. The actual integer Smith factors are all 1 except H; in the tame CRT bank they become the claimed cyclic torsion when H=p^b. Separate caps need separate seed/digit banks if their target generators are independent.

For fixed k the cost is at most (10+6k)·log_{B_k} H+O(B_k+1). Let k first be sufficiently large depending on ε, then H grow. Since log₂ B_k=k log₂ λ+O(1), this proves the leading coefficient. For a finite explicit comparison k=4 yields base 5786, 34 relations per macro+digit, and 34/log₂5786≈2.72036; the one-time digit table overhead is significant at small H, so do not compare this asymptotic design to Lagrange's small-prime optimum without paying the table cost.

## Replay of structural identities

```js
let a=4n,b=5n,c=2n;
const expected=[9n,45n,227n,1146n,5786n,29213n,147494n,744685n,3759853n];
for(let k=0;k<expected.length;k++){
 if(a+b!==expected[k])throw Error("radix");
 let X=a,Y=b,Yminus=c,Z=a+b;
 X=Yminus+Z;Yminus=X;X=Yminus+Z;Z=X+Y;Y=Z;Z=X+Y;
 [a,b,c]=[2n*a+2n*b+c,2n*a+3n*b+c,a+b+c];
 if(X!==a||Y!==b||Yminus!==c||Z!==a+b)throw Error("gate update");
}
const M=[[2,2,1],[2,3,1],[1,1,1]],Minv=[[2,-1,-1],[-1,1,0],[-1,0,2]];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i].reduce((s,v,k)=>s+v*Minv[k][j],0)!==Number(i===j))throw Error("inverse");
```

## Three independent archived mechanisms

* [December single-collision spectral cut floor](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/05-knowledge/results/hadamard_single_collision_frontier_cut_norm_20261211.md) uses a free/grounded path with spectral parameter 2−2cos(π/p). Here the exact inverse of the three-register addition transfer is that path with p=7, an unexpected literal equality rather than an analogy.
* [July regular-heptagon tournament and runner roots](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/07-reflections/the-heptagon-tournament-6-units-plus-antipode-are-roots-of-z7-minus1-a-self-complementary-D7-tournament-Cayley-dual-to-the-runners-opus-20260701.md) records the sevenfold angles and antipodal 14-cell representation. The Green eigenangles in this addition cycle are precisely the three positive half-angle modes of that root register; the torsion compiler does not assert a tournament Hamilton-count identification.
* [August THM-3382 Fibonacci-ray dual index](https://github.com/eliottcassidy2000/math/blob/bcaa26a7bd5c8149b540f9ca824905b44741000b/01-canon/theorems/THM-3382-fibonacci-ray-dual-index-harmonic-bifurcation-and-ternary-heap-addresses.md) separates chronological steps from exponentially growing arithmetic addresses. The six-gate block clock and radix size B_k must likewise be priced separately.

Limits: improvement for grounded three-partite local incidence compilers; not global shtuka, no universal lower constant sharpened, and no assertion that this macro minimizes roots at any fixed p.
