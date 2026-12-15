# Exact gluing loss of locally integral marked branch samples

**Result on the scalar branch chart.** All \(k\)-vertex faces of an equidistant \(n\)-branch cluster can pass their integral interpolation tests while the full packet needs \((n-k)e\) further powers of the uniformizer. The whole obstruction module is a staircase, not just its maximum. For two overlapping packets there is a separate named congruence test that also works with unequal contacts and jets.

## Equidistant scalar branches

Let \(R\) be a DVR, with parameter \(\pi\), fraction field \(K\), and \(q=\pi^e\), \(e>0\). Let the marked nodes be \(x_i=b+qa_i\), with all differences \(a_i-a_j\) units. Fix \(w\in R^n\) and let \(C(S)=\sum_{j=0}^{n-1} c_j S^j\) interpolate it on the normalized nodes \(a_i\). Its coefficients lie in \(R\) by unit Vandermonde. Interpolation on a face \(J\) amounts to taking the remainder \(C_J\) modulo the product of its linear factors and checking that \([S^j]C_J\in q^j R\) for every \(j\). Translation by \(b\) does not affect integrality. Thus the full global test requires \(c_j\in q^j R\).

For \(1\le k\le n\), every \(k\)-face is integral **if and only if** \(c_j\in q^{\min(j,k-1)}R\) for every \(j\). Sufficiency follows by monic reduction of each term: high terms have coefficients divisible by \(q^{k-1}\), and lower terms pass unchanged. For necessity, pick \(k-1\) fixed marked nodes. Work modulo \(q^{k-1}\). Each of the \(k\)-faces obtained by adjoining one other node has degree at most \(k-2\) modulo this ideal. These polynomials are equal: they agree on the anchor and its Vandermonde is still invertible in the quotient. Hence the common polynomial interpolates all \(n\) values modulo \(q^{k-1}\), forcing all full coefficients with \(j\ge k-1\) to vanish there. Comparing any one face then gives the lower coefficient requirements. The case \(k=1\) is immediate.

The quotient of the face-valid lattice by the globally integral lattice is therefore
\[
\bigoplus_{j=k}^{n-1} R/(\pi^{(j-k+1)e}).
\]
The class \(C=q^{k-1}S^{n-1}\) attains the resulting worst loss \((n-k)e\) when \(k<n\). These are exact obstructions for arbitrary named targets, not a claim that every class is the derivative of a given branch family. For \(k=n-1\) this recovers the size of the actual bad class in the earlier [tetrahedral graph-jet example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/62313fcaf8a27f234df927daec2e426e7f16abac/sources/project11-roth-branch-jet-four-face-obstruction.md).

The fixed anchor gives a bank of \(n-k+1\) face tests. It is minimal for \(k\ge2\) among fixed banks recognizing the same lattice. Indeed, restrict to scaled inputs \(w=q^{k-2}v\). Modulo \(\pi\), one face has only one potentially nonautomatic condition: the top coefficient must vanish (actual higher precision may require more than vanishing modulo \(\pi\)). To make this dimension argument at exact precision, choose representatives over \(R/(q)\); the scaled vector passes the face exactly iff its top coefficient is zero modulo \(q\). Fewer than \(n-k+1\) such functionals do not span the necessary space modulo \(\pi\), since all-face validity there is the degree-\(\le k-2\) subspace. A mod-\(\pi\) counterexample lifts to a mod-\(q\) counterexample by multiplying a lift by \(\pi^{e-1}\). This proves minimality for actual integral tests.

## Two faces, including unequal contact and Hermite data

Let \(M,G,H\) be monic in \(R[X]\), with \(G,H\) coprime over \(K\). Two packets specify integral remainders \(P_A\bmod MG\) and \(P_B\bmod MH\), agreeing modulo \(M\). Put \(D=(P_B-P_A)/M\), an integral polynomial by monic division. A common integral interpolant exists exactly if
\[
D\in (G,H)\subseteq R[X].
\]
Indeed a common polynomial would be \(P_A+MGU=P_B+MHV\); the same identity proves sufficiency. The class of \(D\) in \(R[X]/(G,H)\) is intrinsic to the named data. Multiplying the packet by \(\pi^L\) clears precisely when it kills this class. Every class arises from integral compatible packets: start with \(P_A=0,P_B=MD\) and reduce modulo \(MH\). For two ordinary facets omitting distinct nodes \(i,j\), the exact worst loss is \(v(x_i-x_j)\). The entire all-facet-valid quotient has loss at most the *smallest* pairwise contact \(m\), by selecting that pair of omitted nodes. It attains \(m\): the polynomial \(\pi^{-m}\prod_{j\ne i}(X-x_j)\) is zero on the facet omitting \(i\); on a facet omitting \(k\ne i\) its remainder is \(\pi^{-m}(x_i-x_k)\prod_{j\notin\{i,k\}}(X-x_j)\). This is integral on each facet, even at unequal contacts. In fact the top coefficient modulo \(R\) injects the whole facet-valid quotient in \(\pi^{-m}R/R\) (subtract the remainder on the facet omitting \(i\)), and the sharp example shows surjectivity.

For two exclusive jets \(G=(X-a)^r,H=(X-b)^s\), let \(h=v(a-b)\). The sharp uniform loss is
\[
C=\max_{0\le j<r}\left((s+j)h-v\binom{s+j-1}{j}\right)
\]
with zero binomial coefficient assigned infinite valuation in the base ring. This is the exponent needed to clear the coefficients of the inverse of \(H\) in \(K[X]/G\), by the negative-binomial expansion at \(a\). Clearing the inverse is equivalent to killing the class of 1, which kills the whole quotient, and the class of 1 occurs for a named packet. For two double jets this gives \(3h\) when 2 is a unit, \(2h\) in characteristic two, and \(\max(2h,3h-v(2))\) in mixed characteristic two.

## Archive connections and scope

The earlier [clustered planar Hermite gap](https://github.com/eliottcassidy2000/math/commit/d58467f2bcfc1cf7c73f65c4e9a1c656b7c6facf) compares free and fixed parameterizations; this result computes the exact compatibility of already specified local packets instead. The [weighted Smith cycle](https://github.com/eliottcassidy2000/translations/commit/b32c3130a557327dc6950857843240f93c95b3c0) minimizes unmarked proper minors via alternating deletions; the quotient above receives a *named* contrast. For two scalar facets, if \(c\) is the highest divided difference, then \(D=\pm(x_i-x_j)c\); replacing the top Vandermonde column by the target computes \(c\) by a determinant ratio. For jets the corresponding test is remainder membership, not a single determinant. The [nonlinear residue-tree translation](https://github.com/eliottcassidy2000/translations/commit/8ac0a8b51336c525fdd596037e49448a262e3132) organizes the same collision depth but does not contain the contrast. The [Newton repair problem card](https://github.com/eliottcassidy2000/each-problem/commit/234a381f09e00ca19f33a073957805771062b023) similarly keeps the exact repair fiber; its finite exchange argument does not transfer to these lattices.

A bounded Roth row bank might realize only part of the quotient or admit a different presentation. This note neither prices those actual selected terminal rows nor reconstructs any absolute shtuka.

## Reproduction

This JavaScript checks the face characterization by direct monic remainder on 2,760 packets and the Hermite exponent by independent exact triangular solves on 300 cases over \(\mathbb Z_p\).

```js
"use strict";
function rem(f, roots) {
  let g=[1n];
  for(const a of roots){const h=Array(g.length+1).fill(0n);g.forEach((x,i)=>{h[i]-=a*x;h[i+1]+=x;});g=h;}
  const r=f.slice(), n=roots.length;
  for(let i=r.length-1;i>=n;i--){const c=r[i];for(let j=0;j<=n;j++)r[i-n+j]-=c*g[j];}
  return r.slice(0,n);
}
function sets(n,k,lo=0) {
  if(!k)return [[]]; let out=[];
  for(let i=lo;i<=n-k;i++)for(const s of sets(n,k-1,i+1))out.push([i,...s]);
  return out;
}
let checks=0, passes=0;
for(const p of [3n,5n,7n])for(let n=2;n<=Number(p);n++)for(let k=1;k<=n;k++)for(const h of [1,2]){
  const q=p**BigInt(h), a=Array.from({length:n},(_,i)=>BigInt(i)*(1n+p));
  const faces=sets(n,k), good=(c,j)=>c%q**BigInt(j)===0n;
  for(let seed=0;seed<30;seed++){
    // Mostly legal packets with a tested one-digit perturbation; includes illegal and sharp cases.
    const f=a.map((_,j)=>BigInt(seed+1+j*7)*q**BigInt(Math.min(j,k-1)));
    if(seed%2 && n>1)f[(seed+k)%n]+=q**BigInt(seed%Math.max(1,n-1));
    const direct=faces.every(s=>rem(f,s.map(i=>a[i])).every(good));
    const theorem=f.every((c,j)=>good(c,Math.min(j,k-1)));
    if(direct!==theorem)throw Error([p,n,k,h,seed]);
    checks++; passes+=Number(theorem);
  }
}
// Compare the predicted sharp Hermite exponent with direct polynomial remainder.
function v(x,p){if(x===0n)return Infinity;let s=0;while(x%p===0n){s++;x/=p;}return s;}
function bin(n,k){let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n+1-j)/BigInt(j);return b;}
let hermite=0;
for(const p of [2n,3n,5n,7n])for(let h=1;h<=3;h++)for(let r=1;r<=5;r++)for(let s=1;s<=5;s++){
  const delta=p**BigInt(h);
  const g=Array.from({length:s+1},(_,j)=>bin(s,j)*delta**BigInt(s-j));
  const pred=Math.max(...Array.from({length:r},(_,j)=>(s+j)*h-v(bin(s+j-1,j),p)));
  // Independently solve g U = p^((r+s-1)h) modulo T^r by triangular elimination.
  const big=(r+s-1)*h, A=[];
  for(let j=0;j<r;j++){
    let x=j===0?p**BigInt(big):0n;
    for(let i=1;i<=Math.min(j,s);i++)x-=g[i]*A[j-i];
    if(x%g[0]!==0n)throw Error("noninteger check setup");
    A.push(x/g[0]);
  }
  if(big-Math.min(...A.map(x=>v(x,p)))!==pred)throw Error([p,r,s,h]);
  hermite++;
}
console.log({checks,passes,hermite});
```
