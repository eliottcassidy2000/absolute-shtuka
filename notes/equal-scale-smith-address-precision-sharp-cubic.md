# Equal-scale Smith comparison: a general precision bound and sharp cubic charts

The [two-by-two signed sum rule](https://github.com/eliottcassidy2000/math/blob/1c3f65914b53f41e1bfd58e506c1098f8580d215/research/littlewood-shtuka-sharp-four-mark-integral-gluing-precision.md) and the [truncated matrix Smith fiber](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f49f655e82ede8207b17a0e8bde533a086ebbb98/notes/truncated-gluing-matrix-exact-smith-fiber.md) have different read models. Here the data are **addresses**, not directly observed multiplication-matrix entries.

For two degree-$r$ split monic charts in one $p^k$ disk, with every pair of marked addresses at valuation exactly $k\ge1$, **$(1+\lfloor r^2/4\rfloor)k$ address digits suffice** to recover the entire Smith type of the integral multiplication comparison. For $r=3$, **$3k$ is sharp** at every $p\ge7$. In particular the three-by-three problem can cost an entire extra $k$ digits compared with the two-by-two problem on the same scale.

## Exterior-power address bound

Translate by a chosen address and put $t=p^k$. Write $P(x)=t^r P_0(x/t)$ and $Q(x)=t^r Q_0(x/t)$. Let $U$ be multiplication by $Q_0$ in the monomial basis of $\mathbb Z_p[z]/(P_0)$. The normalized left and right roots are disjoint mod $p$, so $U$ is invertible over $\mathbb Z_p$. In the monomial basis for $P$, the multiplication matrix is
```
M[i,j] = t^(r+j-i) U[i,j],    0 ≤ i,j < r .
```
For $s$-element row/column sets $I,J$, the minor has weight $w(I,J)=rs+\sum J-\sum I\ge s^2$ times $k$, plus the valuation of the corresponding minor of $U$. The matrix of these normalized minors is $\bigwedge^s U$ and is invertible modulo $p$. Its determinant has at least one permutation product of units. Along that permutation the sum of the row weights and the sum of the column weights cancel, so at least one of its unit minors has $w\le rs$. Therefore the least valuation of an $s$-minor of $M$ is $\le rsk$.

Knowing all normalized addresses modulo $p^{s(r-s)k}$ gives $U$ and all its minors to that same precision: monic reduction uses no denominators. The error in every weighted minor is then at least $(s^2+s(r-s))k=rsk$. This is enough, including equality: if no valuation below $rsk$ is visible, the invertibility bound already forces exactly $rsk$. Maximizing $s(r-s)$ and adding the initial $k$ digits for rescaling proves the address bound. The determinant valuation is $r^2k$.

## Sharp cubic family on one monochromatic six-mark board

In normalized coordinates use the left roots $(1,2,-3)$ and right roots $(-1+\epsilon,-2,3)$, with $\epsilon=p^d$ for any $d\ge1$, or zero for $d=\infty$. Scale all six by $t$. For $p\ge7$ their six reductions are distinct, so all **15** named valuations are $k$ and the determinant always has valuation $9k$. The polynomials satisfy
```
P_0=z^3-7z+6,
Q_0-P_0 = -12 - ε(z+2)(z-3) = C+Bz+Az²,
A=-ε, B=ε, C=-12+6ε.
```
Diagonal entries of $U$ are units and off-diagonal entries are divisible by $\epsilon$. The lowest-weight entry (row 2, column 0) has weight 1 and normalized value $-\epsilon$. Thus the first determinantal valuation is $\min(k+d,3k)$. For order 2 the lowest-weight minor has rows $(1,2)$ and columns $(0,1)$, weight 4, and normalized value
$B^2-A(C+7A)=-12\epsilon$. Every nonprincipal minor is divisible by $\epsilon$, and all principal minors are units of weight 6. Hence the second determinantal valuation is $\min(4k+d,6k)$. Subtracting from the determinant gives
```
s = min(d,2k)
Smith = (k+s, 3k, 5k-s).
```
At any address precision $k+1\le N\le3k$, boards with $d=N-k$ and $d=\infty$ have the same addresses modulo $p^N$, and the largest factors differ by $3k-N$ digits. This ambiguity is exact within this family: its entire Smith type is controlled by $d$ capped at $2k$. At $p=7,k=2,d=1$ the exponents are $(3,6,9)$ rather than $(6,6,6)$; at $d=3$ they are $(5,6,7)$, still different despite agreement through five digits.

This example is an integral interpolation seam. It does not construct cross-place descent or determine which particular value data glue from the Smith type alone.

## Independent integer replay
```js
const I=[0,1,2],pairs=[[0,1],[0,2],[1,2]];
function v(x,p){if(x===0n)return Infinity;let j=0;while(x%p===0n){x/=p;j++;}return j;}
function smith(p,k,d){
  const t=p**BigInt(k),e=d===Infinity?0n:p**BigInt(d),A=-e,B=e,C=-12n+6n*e;
  const U=[[C,-6n*A,-6n*B],[B,C+7n*A,7n*B-6n*A],[A,B,C+7n*A]];
  const M=U.map((row,i)=>row.map((u,j)=>u*t**BigInt(3+j-i)));
  const det2=(i,j,u,w)=>M[i][u]*M[j][w]-M[i][w]*M[j][u];
  const x=Math.min(...M.flat().map(z=>v(z,p)));
  const y=Math.min(...pairs.flatMap(([i,j])=>pairs.map(([u,w])=>v(det2(i,j,u,w),p))));
  const z=v(I.reduce((s,j)=>s+(j===1?-1n:1n)*M[0][j]*det2(1,2,...I.filter(i=>i!==j)),0n),p);
  return [x,y-x,z-y];
}
for(const p of [7n,11n,17n,31n])for(let k=1;k<=9;k++)
 for(const d of [...Array.from({length:2*k+2},(_,j)=>j+1),Infinity]){
   const s=Math.min(d,2*k),w=[k+s,3*k,5*k-s];
   if(String(smith(p,k,d))!==String(w))throw Error([p,k,d,w]);
 }
```

**Sharper higher-degree bound.** A [subsequent comparison of normalized matrix lattices](https://github.com/eliottcassidy2000/math/blob/8de72036deb99a92ae388d9577bedf8f3193b9e5/research/littlewood-shtuka-sharp-linear-equal-scale-root-precision.md) improves the general address cutoff to $\min(r,s)k$ for chart sizes $r,s$. The cubic cutoff above is unchanged; the exterior-power calculation still identifies the individual minor that changes in the sharp cubic family.
