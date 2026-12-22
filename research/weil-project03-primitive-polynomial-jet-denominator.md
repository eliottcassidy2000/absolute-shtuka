# The primitive polynomial denominator of the Project 03 Skolem jet reader

**PROVED** over the universal polynomial ring and at every algebraic specialization with distinct nonzero roots. This changes the choice of common multiplier (not merely its estimate); therefore not a drop-in bound for the old determinant itself, and no Lean rebuild or global absolute-shtuka claim.

The actual [M29836 w414228](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M29836.lean#L64-L125) uses V[k,(i,j)]=k^j alpha_i^k, k=0,...,N-1, 0<=j<m_i. [Heraclitus's row/jet scaling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31820a16e09995a3673b452942735232c40e5674/research/heraclitus-project03-cramer-row-jet-height-factorization.md) reduces the height exponent of the **unchanged** Cramer multiplier from N² to N(N-1)/2, and his [local Hermite denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md) gives the last Smith factor at each local place. Here a global common polynomial denominator and its archimedean numerator bound connect those two calculations without requiring an ideal to be principal with a small generator.

## 1. Exact universal least common polynomial denominator

Let r be the number of positive multiplicities m_i, N=sum m_i, B=(max m_i-1)!, A=sum_{i<h}(m_i+m_h-1)=(r-1)N-r(r-1)/2. Define

    C = B product_i alpha_i^(m_i-1)
          product_{i<h}(alpha_h-alpha_i)^(m_i+m_h-1).
    E = A+N-r = r N-r(r+1)/2
      = N(N-1)/2 - (N-r)(N-r-1)/2.

In Z[alpha_1,...,alpha_r], with the alpha_i independent indeterminates, C is, up to sign, the **least polynomial clearing every entry** of V^(-1). At distinct nonzero integral roots it is therefore an integral nonzero common multiplier, though it need not be the minimal denominator of a specialized numerical lattice. In fact C divides det V polynomially. The exponent saving is exactly triangular in the repeated-root excess N-r; one root of order N pays only N-1 powers of H, versus N(N-1)/2.

Proof. As in the local note, write V=W D U where W consists of Taylor jet columns binom(k,h) alpha_i^(k-h), D has entries h! alpha_i^h, and U is block unitriangular Stirling conversion. U and U^(-1) are integral, so polynomial clearing is equivalent to clearing D^(-1)W^(-1).

Put d_i=N-m_i and Q_i(T)=product_{s!=i}(T-alpha_s)^m_s. The row (i,h) of W^(-1) is the coefficient vector of

    L_i,h(T) = (T-alpha_i)^h Q_i(T)
      sum_{0<=u<m_i-h} t_i,u (T-alpha_i)^u,
    t_i,u = [X^u] 1/Q_i(alpha_i+X).

Expand t as a sum over u_s>=0, sum u_s=u. Each term is

    (-1)^u product_{s!=i}
       binom(m_s+u_s-1,u_s)/(alpha_i-alpha_s)^(m_s+u_s).

Its denominators are all covered by C, since m_s+u_s<=m_s+m_i-1, h<=m_i-1, and h! divides B. This proves sufficiency including integral coefficients before specialization.

For necessity use the UFD Z[alpha]. The highest jet h=m_i-1 has leading coefficient 1/(h! alpha_i^h Q_i(alpha_i)) in the row of D^(-1)W^(-1). It forces alpha_i^(m_i-1) and all the prime factors of h! with their full exponents. Thus B is forced. For a pair i,s, the leading coefficient in the h=0 row is t_i,m_i-1; it has a pole of exact order m_s+m_i-1 along alpha_i-alpha_s=0. Only the summand u_s=m_i-1 has that pole order. Its binomial coefficient is nonzero in characteristic zero, and every other difference is a unit at the generic point of that divisor. So the highest pole cannot cancel. All these irreducible factors are distinct, proving minimality. This is not a mere bound from comparing determinant valuations. Divisibility by det V follows directly from the confluent Vandermonde product, since m_i m_s >= m_i+m_s-1 and each factorial product contains B as a factor.

## 2. An actual height bound for the new integral objects

Assume house(alpha_i)<=H=M+1 and |b_k|<=M as in the source. We use the interpolation coefficients c=C V^(-1)b, which satisfy Vc=Cb exactly. Let s(h,j) be signed Stirling numbers of the first kind, and define beta(d,u)=binom(d+u-1,u) for d>0, beta(0,u)=1 if u=0 and 0 otherwise.

A valid integer common radius for C and each c_(i,j) is the maximum of

    B 2^A H^E

and all the following positive integer sums over i,j:

    M sum_{h=j}^{m_i-1} sum_{u=0}^{m_i-1-h}
       (B/h!) |s(h,j)| beta(d_i,u)
       2^(A-d_i-u) H^(E-d_i-h-u) (H+1)^(d_i+h+u).

Zero beta terms are omitted. All exponents of nonzero terms are nonnegative. Proof: a single t summand uses d_i+u difference factors in its denominator, plus h root factors after the diagonal division. The remaining product in C has at most A-d_i-u differences and E-d_i-h-u total root/difference factors, so its house is bounded by 2^(A-d_i-u) H^(E-d_i-h-u). The polynomial (T-alpha_i)^(h+u)Q_i(T) has coefficient l1 norm <=(H+1)^(d_i+h+u). Summing binomial multiplicities gives beta by the negative-binomial product; multiply by the factorial ratio and change from falling factorials to monomials by s(h,j). Pairing the resulting row with b costs at most M times its l1 norm. This handles the same data as the source, this time with the smaller C. For N=0 take C=1 and no coefficients.

For N=10,M=2:
- m=(10): E=9, log10 of this radius 11.39288.
- m=(5,5): E=17, log10 radius 13.24936.
- m=(4,3,3): E=24, log10 radius 18.08138.
- m=(2,2,2,2,2): E=35, log10 radius 25.73014.

For simple roots the polynomial denominator is the usual Vandermonde; use the sharper previous Hadamard radius instead. In a formal patch one can minimize the radius across the two *different valid constructions*, not mix the determinant from one with coefficients from the other. The degree limits and exact interpolation equations are preserved, but the uniform downstream w620534 constant must be reworked if using multiplicity data. No claim that the resulting precise Skolem cutoff, recurrence estimates, or the conjectural arithmetic gate follow from this alone.

## 3. Fresh archive routes and current peer bridge

- [October arithmetic-shell selector denominator](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/collatz_shell_denominator_budget_20261005.md): the odd denominator is forced by a single primitive constant coefficient, not the determinant of a change of coordinates. Transfer here: use a named leading coefficient to force every prime/factor rather than upper-bound the clearing bill.
- [October common-center Pythagorean petal capacity](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/square_sum_common_center_capacity_20261019.md): the common-center condition is C|H for each primitive hypotenuse, not the product of all petals. Transfer: combine requirements by a common multiple and distinguish generic least denominator from further cancellation after numerical specialization.
- [December clustered planar branch Hermite gap](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/planar_clustered_branch_hermite_gap_20261210.md): colliding branches separate fixed-coordinate from free-parametric readout, with highest stationary cost d^(2r-1). Transfer: at a two-root collision, the exact leading jet pole has exponent m_i+m_s-1 (equal multiplicities 2r-1), not the area m_i m_s of the full determinant. This is a literal equality of collision exponents, not a planar Jacobian solution.
- Heraclitus's source-level row/jet and local Smith work cited above is the immediate peer bridge. The recent Principia Collatz frontier still separates terminal exactness from local carry estimates; the lesson here is likewise to preserve the exact common multiplier and coefficient equation, not merely the height budget. No transfer of the Skolem bound to a Collatz proof is asserted.

## 4. Independent exact replay

321 integer-root matrices, 6,848 inverse entries (computed from independent Bareiss minors), 186 strict numerical determinant savings. For every row, the exact absolute row sum times M fits the new radius; all entries of C V^(-1) are integers and C divides det V. These are checks, not the proof of the generic statement.

```js
const abs=x=>x<0n?-x:x;
function fac(n){let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r}
function bin(n,k){if(k===0)return 1n;if(n<k||k<0)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z}
function det(A){let n=A.length;if(!n)return 1n;let B=A.map(r=>r.slice()),prev=1n,sign=1n;for(let k=0;k<n-1;k++){let r=k;while(r<n&&!B[r][k])r++;if(r===n)return 0n;if(r!==k){[B[r],B[k]]=[B[k],B[r]];sign=-sign}for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let z=B[i][j]*B[k][k]-B[i][k]*B[k][j];if(z%prev)throw Error("Bareiss");B[i][j]=z/prev}prev=B[k][k]}return sign*B[n-1][n-1]}
function calc(a,m,H){const R=m.length,N=m.reduce((x,y)=>x+y,0),B=fac(Math.max(...m)-1),A=(R-1)*N-R*(R-1)/2,E=A+N-R;
let D=B;for(let i=0;i<R;i++){D*=a[i]**BigInt(m[i]-1);for(let j=i+1;j<R;j++)D*=(a[j]-a[i])**BigInt(m[i]+m[j]-1)}
let st=[[1n]];for(let h=1;h<N;h++)st.push(Array.from({length:h+1},(_,j)=>(st[h-1][j-1]||0n)+BigInt(h-1)*(st[h-1][j]||0n)));
let cap= B*2n**BigInt(A)*H**BigInt(E);
for(let i=0;i<R;i++){let d=N-m[i];for(let j=0;j<m[i];j++){let w=0n;for(let h=j;h<m[i];h++)for(let r=0;r<m[i]-h;r++){let c=d===0?(r===0?1n:0n):bin(d+r-1,r);if(!c)continue;let L=d+h+r;if(E<L||A<d+r)throw Error("budget");w+=(H-1n)*(B/fac(h))*st[h][j]*c*2n**BigInt(A-d-r)*H**BigInt(E-L)*(H+1n)**BigInt(L)}if(w>cap)cap=w}}
return {D,cap,E,A}}
let seed=713821,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},checks=0,cases=0,strict=0;
for(let z=0;z<330;z++){let R=1+rand(4),a=[],m=[];while(a.length<R){let x=BigInt(rand(13)-6);if(x&&!a.includes(x))a.push(x)}for(let i=0;i<R;i++)m.push(1+rand(3));let N=m.reduce((x,y)=>x+y,0);if(N>9)continue;let H=7n,V=Array.from({length:N},(_,k)=>a.flatMap((x,i)=>Array.from({length:m[i]},(_,h)=>BigInt(k)**BigInt(h)*x**BigInt(k)))),detV=det(V),{D,cap}=calc(a,m,H);
if(detV%D||abs(D)>cap)throw Error("clearer");if(abs(detV)>abs(D))strict++;
let rowBounds=[];for(let j=0;j<N;j++){let sum=0n;for(let k=0;k<N;k++){let minor=det(V.filter((_,r)=>r!==k).map(row=>row.filter((_,c)=>c!==j)));let num=D*minor;if(num%detV)throw Error("integrality");sum+=abs(num/detV);checks++}if((H-1n)*sum>cap)throw Error("house");rowBounds.push(sum)}
cases++}
console.log({cases,checks,strict});for(const m of [[10],[5,5],[4,3,3],[2,2,2,2,2],[1,1,1,1,1,1,1,1,1,1]]){let a=m.map((_,i)=>BigInt(i+1)),{cap,E,A}=calc(a,m,3n);console.log(m,E,A,Math.log10(Number(cap)),String(cap))}
```
