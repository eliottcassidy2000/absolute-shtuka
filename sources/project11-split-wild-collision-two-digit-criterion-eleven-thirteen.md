# A two-digit criterion for fully split wild determinant collisions

At the first wild cutoff a=ep+1, [the five-root-depth comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b6857b627764e6896a8b5053028db99b5be4d7f/sources/project11-fully-split-wild-determinant-minimum-at-five.md) and [Euler's exact result at 7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da665daf3ae436dc3fa42ca4d1b038403e93c3e0/sources/project11-fully-split-wild-determinant-minimum-at-seven.md) use the second normalized digit for a lower bound. **For every p≥5 and e≥1, that second-digit test is also sufficient.** Later digits can all be repaired by changing named split roots, and the minimum against the all-zero transcript is independent of e. In particular the next two exact sizes are **89 at 11, and 118 at 13**.

Use the same sector: nominal degree D divisible by p^(ep+1), all roots in p^e Z, all base powered residues available. Root count means nonzero roots with multiplicity. Let U be the occupied nonzero normalized residues, with counts p m_u, m_u positive integers. In the following equations use F_p and set g=Σ m_u u. Choose S_u freely and impose
```
 g ≠ 0,
 Σ_(u∈U) [m_u u^j + j S_u u^(j−1)] = 0,   j=2,…,p−1.
```
For each solution put S₀=−Σ_(u∈U)(m_u u + S_u). The exact minimum count is the least
```
 p Σ_(u∈U) m_u  +  1_(S₀≠0)
```
over these finite-dimensional tests. It suffices to search Σm_u≤p−2 when finding the minimum. The usual lower bound on |U| is (p−1)/2 by confluent Vandermonde. The upper bound p(p−2)+1 follows by taking any p−2 nonzero residues once in the inventory m, since the missing residue makes g nonzero and the square system j=2,…,p−1 is unit Vandermonde after factoring the columns by u and the rows by j.

## Why later digits add no root slots

Write u_i for the normalized roots and s_j=Σ u_i^j. By the original two-digit argument, the determinant must be 1+c(z^p−z) mod p^(ep+1), with c a unit times p^(ep). The coefficient of z^p has leading normalized value −g. Equivalently the target congruences on the first p−1 normalized power sums are
```
 s₁ ≡ −g p^(e(p−1)) mod p^(e(p−1)+1),
 s_j ≡ 0 mod p^(e(p−j)+1),   j=2,…,p−1 .
```
The equivalence follows through Newton at j<p (all these j are units); products of earlier coefficients respect the stricter valuation required at smaller j. With the displayed test, these moments can already be fixed mod p². If S₀≠0 use one residue-zero root with first displacement S₀, otherwise no residue-zero root is necessary. A proposed solution with any number of residue-zero roots still contributes only its sum to the j=1 read at this stage, so the same computation proves the exact lower bound.

For the next digit work in each cluster with u_i=u+pδ_i+p²η_i. Choose Σδ_i≡S_u; also fix the first two displacements at 0 and 1, to create a named unequal pair for later. The square sum Q_u=Σδ_i² can be chosen arbitrarily modulo p while maintaining the sum. In fact there are at least three remaining slots, and for three variables with fixed sum the square sum is a constant translate of a nondegenerate binary quadratic form (p≥5). This represents every field value, by the split-product description or surjectivity of the norm F_(p²)→F_p. With canonical lifts of S_u the mod-p³ power-sum residual is adjustable by the columns
```
 j u^(j−1) times X_u   and   binom(j,2) u^(j−2) times Q_u,
```
where X_u is the free sum of second digits, including the carry from the chosen actual sum of first digits. The optional zero-root contribution is already known and goes on the right-hand side. The second derivative column at j=1 is interpreted as zero. These columns span every set of active rows at the third digit: a left relation gives a polynomial P in the span z,…,z^(p−1) with P'(u)=P''(u)=0 on U, so P' would have 2|U|≥p−1 roots with multiplicity but degree ≤p−2. Thus P=0.

At each later stage k≥3, one may change a named root by p^k x to supply a first derivative column. To supply the second derivative column on the same cluster, add p^(k−1)y to one member of its named pair and subtract it from the other. The pair has difference with valuation exactly one, and its first two residue digits never change in these steps. Taylor expansion shows that the paired perturbation is zero modulo p^k and gives a nonzero unit multiple of j(j−1)u^(j−2) at digit p^k. The quadratic Taylor terms start at p^(2k−2), strictly beyond the adjusted digit. The same rank proof works at every stage, even when e>1 leaves several rows active at once. This finishes with actual integer roots, not merely coefficients or formal p-adic branches. The padded zeros don't change the determinant, and enough slots exist because D≥p^(ep+1).

## Exact finite replay at 5, 7, 11, 13

Below, the first count allows S₀; the second forces S₀=0. The first nonzero inventory row at each prime, with all smaller rows zero, is
```
 p    Σm_u   allowing S₀   forcing S₀=0    minimum
 5      3          4              0            16
 7      4          6              0            29
11      8         20              0            89
13      9         12              0           118
```
For 11, one inventory is U=(2,4,5,6,7,8,9,10) with all m=1. At 13 one is U=(4,5,7,8,9,10,11) with multiplicities m=(1,1,1,1,1,3,1). Both become actual split examples by the proof. The replay counts inventories, not different shift vectors. It checks solvability by orthogonality to the left kernel: for rows j=j₀,…,p−1, a left relation corresponds to a polynomial whose derivative is divisible by z^(j₀−1)A(z), A(z)=∏_(u∈U)(z−u). Integrating the allowable monomial multiples of that product gives the exact tests.

Three archive mechanisms combined here: ordinary versus confluent Vandermonde in the [prime-five lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b6857b627764e6896a8b5053028db99b5be4d7f/sources/project11-fully-split-wild-determinant-minimum-at-five.md), one spare slot in the [prime-seven split witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da665daf3ae436dc3fa42ca4d1b038403e93c3e0/sources/project11-fully-split-wild-determinant-minimum-at-seven.md), and named-root lifting in the [forced Frobenius completion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4787d3c1c3c8be6dca46832501df6cf51634dc60/sources/project11-arbitrary-frobenius-types-fixed-split-prefix-padding.md). The theorem is for the constant numerical transcript at the first wild cutoff, not arbitrary pairs or the terminal auxiliary witness.

```js
function tally(p,max){
 const M=x=>((x%p)+p)%p,I=[0];for(let j=1;j<p;j++){let n=1;while((j*n)%p!==1)n++;I[j]=n;}
 const T=Array.from({length:max+1},()=>[0,0]);
 for(let mask=1;mask<2**(p-1);mask++){
  const U=Array.from({length:p-1},(_,i)=>i+1).filter((u,i)=>mask>>i&1),L=U.length;
  if(L>max)continue;
  let A=[1];for(const u of U){A.push(0);for(let j=A.length-1;j>=0;j--)A[j]=M((A[j-1]??0)-u*A[j]);}
  const powers=U.map(u=>{let t=[1];for(let j=1;j<p;j++)t.push(t[j-1]*u%p);return t;});
  const rows=j0=>Array.from({length:Math.max(0,p-j0-L)},(_,h)=>powers.map(z=>M(A.reduce((a,v,i)=>a+v*I[i+j0+h]*z[i+j0+h],0))));
  const H=rows(2),K=rows(1);
  const ok=(R,m)=>R.every(row=>M(row.reduce((a,v,i)=>a+v*m[i],0))===0);
  let m=[];
  function put(i,left,size){
   if(i===L){
    if(M(U.reduce((a,u,j)=>a+u*m[j],0))===0 || !ok(H,m))return;
    T[size][0]++;if(ok(K,m))T[size][1]++;return;
   }
   for(let a=1;a<=left-(L-i-1);a++){m[i]=a;put(i+1,left-a,size+a);}
  }
  put(0,max,0);
 }
 return T;
}

for(const [p,n,N] of [[5,3,4],[7,4,6],[11,8,20],[13,9,12]]){
 const T=tally(p,n);
 if(T[n][0]!==N || T[n][1] || T.slice(0,n).some(r=>r[0]||r[1]))throw Error([p,T]);
}
```
