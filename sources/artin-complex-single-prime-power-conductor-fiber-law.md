# Every complex fiber of one missing prime-power conductor

The [single coatom composition law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70874190c1c1b46aa5370f6771da7c7324515c5e/sources/heraclitus_artin_complex_coatom_all_ranks_one_direction_fibers.md) extends to a single lost conductor p^h, for **any** p^h dividing m, not only h=1. Fix positive rank N. Set L=m/p^h, J=p^(h−1), and write
```
K = floor(N/L) = J q + r,    0 ≤ r < J.
```
The largest ordinary ambiguity fiber has size
```
 binom(q+p−1,p−1)^(J−r)  *  binom(q+p,p−1)^r .
```
For exact order m the same maximum applies if h≥2. If h=1, subtract one precisely when L divides N, as in the coatom law. At order dividing 18 with only conductor 9 erased, rank 10 has largest fiber size 108: the three row budgets are 1,2,2 and the same maximum is attained with exact order 18. This is a local spectral count.

## Canonical invariant and individual fiber size

Let c(x) be the multiplicity of ζ_m^x. A permissible integer change has all its Fourier support at conductor p^h. Hence it is periodic modulo p^h, and the sum over each residue class modulo p^(h−1), taken within one p^h-period, is zero. Conversely these two conditions give precisely that support. The conductor distinction is important: freeing all frequencies divisible by m/p^h would forget the row sums.

Index a residue modulo p^h by j+tJ, where 0≤j<J and 0≤t<p. There are L eigenvalue labels above each such residue. In each lift stack subtract the minimum t_{j,t} of its multiplicities. Let z be the invariant residual multiplicity profile, which has a zero in every stack. The other invariant is s_j=Σ_t t_{j,t}. Conversely z and the named row sums identify the retained report fiber. Its cardinality is exactly
```
 product_j binom(s_j+p−1,p−1),   N = |z| + L Σ_j s_j.
```
This is a product of independent compositions, not a single composition into p^h bins. Using any positive residual mass beyond N mod L reduces the available budget. The remainder N mod L can be realized by a single spike if positive (then L≥2). For fixed total budget, the ratio of consecutive binomial factors is (s+p)/(s+1), decreasing in s. Transfer one packet from a larger row to a row at least two below it; the product increases. Balancing gives the formula.

## Exact order, fiber by fiber

A primitive eigenvalue in the invariant residual makes the entire fiber exact. Otherwise a positive minimum in a stack contributes full prime-power order at every prime other than p: among its L labels there is a choice coprime to any prescribed other prime, by CRT. At p it contributes full p-part exactly when p∤(j+tJ).

For h≥2, p divides J, so this depends only on j. When the residual does not already supply the full p-part, a unit row of positive budget supplies it to every candidate. For the maximum, whenever K>0 put a positive balanced budget in a unit row. If K=0 choose a primitive residual spike at positive rank.

Here is the fully general residual test, including the case of no positive minima: if Σ s_j=0, the singleton spectrum z is exact iff its eigenvalue orders have lcm m. If Σ s_j>0 and h≥2, all candidates are exact iff z already supplies the full p-part or some unit row has positive budget; otherwise none are. If Σ s_j>0 and h=1, all candidates are exact when z supplies the full p-part, and otherwise exactly one composition is nonexact (all mass in the residue-0 stack).

For the h=1 maximum with zero remainder, ordinary maximal fibers have z=0 and lose that one candidate. Spending at least one packet on a residual reduces the binomial by at least one already, so cannot improve it. A nonzero remainder may instead be placed on a primitive label.

## Intermediate coefficient fields: weighted row compositions

Combine this with the [intermediate-field coatom model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/777d3e47b61f87ec87ddc514de754e1496b9ff0f/sources/artin-intermediate-field-coatom-erasure-exact-threshold.md). Let H be the image of the Galois group over the coefficient field in (Z/m)^×. For a fixed H-invariant residual and row-budget profile, choose one representative j of each H-orbit on rows modulo J. Its stabilizer permutes the p child residues j+tJ modulo p^h. If their orbit sizes are b₁,…,b_k, the individual fiber-size factor for that row orbit is
```
 [u^s_j] product_i (1−u^(b_i))^(-1).
```
Multiply over representative rows, not over every row. The global rank budget weights s_j by the size of its row orbit and by L. Indeed minima and residuals are equivariant, and an invariant minimum is constant on each stabilizer orbit. Every choice for a representative extends uniquely to its translates. Conversely an invariant residual and compatible row minima produce an H-invariant spectrum. Galois links between distinct CRT axes require no independence assumption: they enter through the actual group acting on a lift stack and its children. This supplies the exact individual fiber count; unlike the complex case, balancing ordinary row totals need not maximize the coefficient.

For example, at m=18 with conductor 9 lost and the zero residual, the rational H has a singleton row 0 and one orbit of rows {1,2}. The child weights in row 0 are 1 and 2; in a representative unit row there is just one weight 3. At rank 10 the row budget equation is s₀+2s₁=5, so s₁=0 and the zero-residual fiber has just three rational factors, versus up to 108 complex factors with the same erased orbit. The two displayed counts compare the rational zero-residual maximum and the complex maximum, not an assertion about all rational residual profiles.

## Exact finite replay

```js
function choose(n,k){
 let b=1;for(let i=1;i<=k;i++)b=b*(n-k+i)/i;return Math.round(b);
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function check(m,p,h,N){
 const P=p**h,J=P/p,L=m/P,c=Array(m).fill(0), G=new Map();
 function visit(i,k){
  if(i+1<m){for(let j=0;j<=k;j++){c[i]=j;visit(i+1,k-j);}return;}
  c[i]=k;
  const mn=Array(P).fill(Infinity);
  for(let j=0;j<m;j++)mn[j%P]=Math.min(mn[j%P],c[j]);
  const z=c.map((n,j)=>n-mn[j%P]),s=Array(J).fill(0);
  mn.forEach((n,j)=>s[j%J]+=n);
  let g=m;for(let j=0;j<m;j++)if(c[j])g=gcd(g,j);
  const key=z.join(",")+"/"+s.join(","), old=G.get(key)??[0,0,s];
  old[0]++;old[1]+=Number(g===1);G.set(key,old);
 }
 visit(0,N);
 let M=0,E=0;
 for(const [k,e,s] of G.values()){
  if(k!==s.reduce((n,u)=>n*choose(u+p-1,p-1),1))throw Error("individual fiber");
  M=Math.max(M,k);E=Math.max(E,e);
 }
 const K=Math.floor(N/L),q=Math.floor(K/J),r=K%J;
 const want=choose(q+p-1,p-1)**(J-r)*choose(q+p,p-1)**r;
 if(M!==want||E!==want-Number(h===1&&N%L===0))throw Error([m,p,h,N,M,E,want]);
}
for(const [m,p,h] of [[4,2,1],[4,2,2],[8,2,2],[8,2,3],[9,3,1],[9,3,2],[12,2,2],[12,3,1],[18,3,2]])
 for(let N=1;N<=6;N++)check(m,p,h,N);
```
