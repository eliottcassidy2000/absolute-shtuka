# One half-step mark cuts the dyadic rounding Gram exactly

The [aligned dyadic ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d77950af519cca9061e856de5c002e9e27ab6139/sources/project-zeros-dyadic-rounding-gram-exact-inverse-and-stability.md) has a vanishing lower spectral bound. A chart may not be free to move its phase marks. But if a half-step alternative is admissible at some named grids, the [same-source covariance law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md) gives an exact repair. A single half-step mark splits the Gram into orthogonal blocks **in the adjacent-difference basis** (not necessarily probabilistically independent), with no spreading cost to other rows.

Use widths δ_i=2^(i−1)h, a shared uniform scalar shift, and for each grid prescribe offset c_i=0 or δ_i/2. Keep the rounding errors normalized to variance one. Write α_i=−1/2 for the unshifted mark and α_i=1 for the half-step mark. For i<j, c_j is a whole number of δ_i strides. Thus the pair covariance is C_ij=α_i·2^(i−j): the sign of every comparison is controlled by the finer row alone. The diagonal is 1. This creates a weighted ordered edge dictionary; it does not identify antisymmetric tournament adjacency with covariance.

## Exact blocks and cost

Let B take one adjacent difference: (B e)_1=e_1 and (B e)_j=e_j−e_(j−1)/2 for j>1. By direct covariance subtraction, G=BCBᵀ is tridiagonal. Its first diagonal is 1. At later position j the diagonal is 3/2 if row j−1 was unshifted and 3/4 if row j−1 had the half-step. The (j−1,j) coefficient is −3/4 in the first case and zero in the second. Indeed Cov(e_i,e_j−e_(j−1)/2)=0 for i<j−1, and the nearest coefficient before differencing the earlier row is (α_(j−1)−1)/2. Hence every half-step creates an exact cut. No mark at the very last row affects the Gram.

Divide each block by 3/4. A noninitial block of length m has diagonal (1,2,…,2) and off-diagonals −1; its first boundary is unpinned and its last is pinned. Its exact eigenvalues are 2−2 cos((2k−1)π/(2m+1)), k=1,…,m, from the recurrence with ghost conditions x₀=x₁ and x_(m+1)=0. For m=1 this gives the single entry 1. The initial block has diagonal (4/3,2,…,2), adding a first-end pin of 1/3. Every block has minimum comparable to m⁻²: the unpinned-first eigenvalue bounds it below, and a fully pinned Dirichlet trial mode bounds it above. Since ||B||≤3/2 and ||B⁻¹||≤2, this proves that the original Gram is uniformly conditioned iff the lengths of all uncut blocks are uniformly bounded. For a prescribed maximal block length m on an n-row ladder, the sharp number of half-step choices needed to enforce that particular block-length bound is ceil(n/m)−1: each choice creates one cut and equal-size or nearly equal-size consecutive blocks attain it.

The determinant has a stricter information limit. If the initial block has length r, then det C=(3/4)^n(r+3)/3. The noninitial block continuants after scaling are identically 1, and the initial block continuants are (m+3)/3; det B=1. Thus **a single first-row half-step makes det C=(3/4)^n even if all later blocks include one unstable run of length n−1**. In contrast, half-stepping every nonterminal row gives the same determinant and uniform conditioning. The same determinant cannot tell which chart was repaired.

The same-source comparison in [M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54) allows the scalar comparison, but provides no permission to move a fixed arithmetic phase. The theorem is an exact test of half-step choices **if** a candidate common chart permits them. It is not a reconstruction of the cross-prime chart itself.

## Exact check of the block form

This replays all relevant half-step masks through eight rows, checking all 13,053 entries of 4BCBᵀ after a common integer scaling.

```js
let checks=0;
for(let n=1;n<=8;n++)for(let mask=0;mask<1<<(n-1);mask++){
 const P=1n<<BigInt(n+2), on=i=>(mask>>i)&1;
 const C=(i,j)=>{
  if(i===j)return P;
  if(i>j)return C(j,i);
  return on(i)?P>>BigInt(j-i):-(P>>BigInt(j-i+1));
 };
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const c=4n*C(i,j)-(i?2n*C(i-1,j):0n)-(j?2n*C(i,j-1):0n)+(i&&j?C(i-1,j-1):0n);
  let want=0n;if(i===j)want=i?(on(i-1)?3n:6n)*P:4n*P;
  else if(Math.abs(i-j)===1&&!on(Math.min(i,j)))want=-3n*P;
  if(c!==want)throw Error([mask,i,j]); checks++;
 }
}
if(checks!==13053)throw Error(checks);
```
