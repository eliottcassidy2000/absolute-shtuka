# Keep the Sylvester column balance: a sharper Project 11 recursive Witt grid

**Proved mathematically against the source hypotheses; not a new Lean build.** This is a local grid/witness improvement, not a change to the released rational-abc theorem, the uniform prime selector, or a recovery of the unpublished absolute-shtuka definition.

## Original declaration ledger

The new reading edition is pinned at [2e68177](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/2e681772eb1dd7f7f4677847f494d7aad3fdf792). Its [recursive grid explanation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2e681772eb1dd7f7f4677847f494d7aad3fdf792/RationalAbc/RecursiveGrid.md), [resultant ratio](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2e681772eb1dd7f7f4677847f494d7aad3fdf792/RationalAbc/RecursiveGrid/ResultantRatio.lean), [rank elimination](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2e681772eb1dd7f7f4677847f494d7aad3fdf792/RationalAbc/RecursiveGrid/EliminateRank.lean), and [assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2e681772eb1dd7f7f4677847f494d7aad3fdf792/RationalAbc/RecursiveGrid/Assembly.lean) identify the proof path. Original [Q.M36501 w780040](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/Q/M36501.lean#L9) estimates ∑(s−iW) from a truncated rectangle; original [P.M81580 w154901](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M81580.lean) doubles the ratio after choosing the coprime partner; original [P.M35199 w714063](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M35199.lean#L9) iterates the resulting 8(2M+1)². The [factorial branch](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2e681772eb1dd7f7f4677847f494d7aad3fdf792/RationalAbc/PreliminaryBounds.lean) comes from the first projection of [P.M85002 v357201](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M85002.lean). Original [Q.M54146 lines 114–117](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/Q/M54146.lean#L114-L117) show the exact discarded saving: the resultant's reported upper weight is δN. All five original files were matched byte-for-byte against the [MIT released archives](https://math.mit.edu/~drew/alpoge-anon-claude/index.html), parts 10 and 11. The source proof of determinant order is retained; the refinement below changes which upper degree bound is fed into it.

## The weighted determinant is cheaper than the individual entries suggest

Write m,n for the two degrees in the top variable, W>0 for its weight, δ=m+n>0. Both input polynomials have upper weight N, and both have lower order at least s>0 after a qualifying translation. Put N≤Ms. The two degrees separately satisfy mW,nW≤N; this is already used in the reading edition's rank elimination. The coefficient of top exponent i has weight at most N−iW, also already present.

Order Sylvester columns by exponent 0,…,δ−1. A determinant term uses each column once. The shifts of the n rows from the first polynomial are 0,…,n−1, and of the m rows from the second are 0,…,m−1. Thus the sum of the selected coefficient exponents is
```
δ(δ−1)/2 − n(n−1)/2 − m(m−1)/2 = mn.
```
Every nonzero determinant term has therefore upper weight **U=δN−mnW**, not δN. Equivalently WU=N²−(N−mW)(N−nW)≤N². This is an exact row/column matching balance; terms with zero entries do not count, and sign cancellation can only improve the upper bound. It is not a positivity assumption.

The source lower order is S=∑_{i=0}^{δ−1}(s−iW)₊. If δW≤s, then 2S=δ(2s−(δ−1)W)≥δ(s+W), so U/S≤2Ms/(s+W). If δW≥s, write s=qW+r with 0≤r<W. The exact full positive staircase gives
```
2WS = s(s+W) + r(W−r).
```
(For r=0 the next term is zero; it makes no difference whether it is summed.) Since WU≤N², this case gives U/S≤2M²s/(s+W). Since nontrivial degree forces M≥1, the latter bound also covers the short case. Thus the arithmetic envelope is
```
U(s+W) ≤ 2M² s S .
```
Its uniform constant **2M²** is best from these inequalities alone: W=1 and m=n=N=Ms give equality in the strengthened inequality and approach 2M² as s→∞. This does not assert an actual resultant that attains both the worst degree and the worst order. If the old δN bound is kept, the same staircase gives 4M² rather than 2M², so the Sylvester balance itself provides another factor of two.

## Reinsert it in the rank induction

The source charges 2M for the distinct factors cut off before elimination. The coprime partner leaves order s−⌊(s−1)/2⌋, giving ratio at most 2M. Feeding that into the stronger elimination at M'=2M gives **8M²** for the next rank. The omitted-top-variable branch simply keeps the old polynomial, so it also satisfies the new bound. With positive weights, M=0 means the polynomial is a nonzero constant and cannot meet positive order; the constant witness 1 suffices. Thus the same mathematical induction gives
```
R*(0,M)=0,
R*(L+1,M)=2M+R*(L,8M²).
```
Nothing changes the order of quantifiers: one nonzero witness still works for every translation. With B*=R*(nd,M)<p it again contains only first digits and has ordinary total degree ≤B*. The derivative pullback and strict rounding remain unchanged.

A sampling consequence is available already for the recursive proof: the box can be replaced by the integer simplex ∑ω_i≤B*, ω_i≥0. The Newton basis ∏ binom(X_i,a_i), ∑a_i≤B*, has unit triangular evaluation matrix on this simplex (coordinatewise a_i≤ω_i is necessary for nonzero, and the diagonal is 1). All factorials invert because B*<p. Hence exactly binom(B*+d,d) sampled points suffice, and no smaller set detects every ordinary polynomial of total degree at most B*. This last lower bound is only for the unrestricted witness space, not the restricted arithmetic witnesses nor the separate factorial proof.

## Which numeric branch wins?

For M≥1 and d,n≥1, the original recursive bound is smaller than (n−1)!(2ndM+1)^n only at (d,n)=(1,1). The sharpened one wins at **(1,1) and (1,2)**. At (1,2) the original factorial cutoff is (4M+1)² and the improved recursive cutoff is 16M²+2M, saving 6M+1. At nd=2 with d=2,n=1 the factorial cutoff is 4M+1, still smaller.

Here is the all-rank check. Put L=nd and G_L=(L−1)!(2LM+1)^L, which dominates the corresponding factorial cutoff. Already 2M_2*=1024M⁴>G_3, with M_0*=M and M_{j+1}*=8(M_j*)². The quotient G_(L+1)/G_L is at most 3L(2(L+1)M+1) by (1+1/L)^L<3, and this is less than 8(L+1)²M for L≥3. Meanwhile M_(L−1)*≥8^(L−1)M≥(L+1)²M, so 2M_L*/(2M_(L−1)*)=8M_(L−1)* dominates the quotient. The improved recursive bound is already ≥2M_(L−1)*; the original lies above the improved one at every rank, so both lose for L≥3. The listed small cases follow by substitution. In the current preliminary pipeline M=gridOrder(k,s)>0. The full recursive grid also appears in the ambient vertex index and a logarithmic cost. Getting a changed *global* envelope would require rechecking the separate selector and local complexity hypotheses; the small branch comparison is not such a proof.

## Replay

Check 2,996,524 legal numerical resultant cases, 16,000 numerical sharpness cases and 1,400 exact cutoff comparisons. This replays the arithmetic only.

~~~js
function replay(){
let rows=0,edges=0,cutoffs=0,tight=0;
for(let M=1;M<=20;M++)for(let s=1;s<=40;s++)for(let W=1;W<=20;W++){
 const N=M*s,t=Math.floor(N/W);
 for(let a=0;a<=Math.min(t,16);a++)for(let b=0;b<=Math.min(t,16);b++){
  const d=a+b;if(!d)continue;
  const k=Math.min(d,Math.ceil(s/W)),S=k*s-W*k*(k-1)/2,U=d*N-a*b*W;
  if(S<=0||U*(s+W)>2*M*M*s*S)throw Error([M,s,W,a,b,U,S]);
  rows++;
  if(U*(s+W)===2*M*M*s*S)tight++;
 }
 const d=2*N, S=s*(s+1)/2;
 if((d*N-N*N)*(s+1)!==2*M*M*s*S)throw Error('sharpness');
 edges++;
}
function fac(n){let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a;}
function bounds(h,M){let r=0n,u=0n,x=M,y=M;for(let j=0;j<h;j++){r+=2n*x;u+=2n*y;x=8n*(2n*x+1n)**2n;y=8n*y*y;}return [r,u];}
for(let d=1;d<=12;d++)for(let n=1;d*n<=12;n++)for(let m=1;m<=40;m++){
 let M=BigInt(m),[r,u]=bounds(d*n,M),f=fac(n-1)*(2n*BigInt(d*n)*M+1n)**BigInt(n);
 if((r<f)!==(d===1&&n===1)||(u<f)!==(d===1&&n<=2))throw Error([d,n,m,r,u,f]);
 if(n===2&&d===1&&f-u!==6n*M+1n)throw Error('gap');
 cutoffs++;
}
return {rows,edges,cutoffs,tight};
}
console.log(replay());
~~~