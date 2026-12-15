# A two-minor-index test for Project 11’s actual output, including torsion

This follows [Euler's observer denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc17d8586341b020e0b0aeb2bda0b8c34992f142/notes/project11-observable-kernel-precision.md) and [the fixed-depth output comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ce8e77ae4801bbe5487238eb4da1b39ce96e582/notes/weil-project11-sharp-marked-output-witt-lookahead.md). A common integral marked presentation is assumed, not supplied. Let Δ_j be the gcd of all j-by-j minors and Δ_0=1.

## Finite Witt precision: don't saturate away the true outputs

Let A:M→N and B:M→V be integral matrices on free modules, with N of rank a and V of rank b. Fix a prime p, requested output precision h and equation precision n. An approximate solution is an x with Ax divisible by p^n. Its output Bx mod p^h is to agree with **some exact kernel output**, not necessarily vanish and not merely agree in a free quotient. Form
```
P_n = [ A | p^n I_a ]
G_(n,h) = [ A | p^n I_a | 0       ]
          [ B | 0       | p^h I_b ]
I(n,h) = Δ_(a+b)(G_(n,h)) / Δ_a(P_n).
```
This integer equals the index in V of B({x: Ax ∈ p^n N}) + p^h V. Proof: the column lattice of G projects to the column lattice of P_n in N. Its intersection with 0×V consists exactly of those Bx+p^h y for which Ax+p^n z=0; no Smith bases or lifts of individual witnesses enter. In the quotient of N⊕V by that column lattice, the projection exact sequence multiplies the two indices. The gcds of the full-row minors give exactly the two indices. Thus the number of possible approximate outputs mod p^h is p^(hb)/I(n,h).

Let r=rank_Q A and choose any nonzero r-minor D (for r=0 take D=1). Set T=v_p(D). At n=h+T this set of outputs equals the exact kernel output set mod p^h. Indeed T bounds each finite Smith exponent of A; every nonkernel coefficient of an approximate solution is then divisible by p^h. Conversely every exact solution is approximate. At a smaller n the exact outputs are automatically included. Therefore **matching the actual kernel output at depth h holds exactly when I(n,h)=I(h+T,h)**. Binary search on n∈[h,h+T] gives the least nonnegative extra precision, without choosing a p-adic basis or assuming constant rank. Unless a problem explicitly wants a free saturated quotient, do not replace B(ker A) by its saturation.

Example: A=(2⁷,0), B=(2²,2⁴), h=3. For n=3,…,9 the indices are 4,4,4,4,4,8,8. Thus precisely five extra digits are necessary, matching the earlier Smith calculation. For B=(0,p) and A=(1,0), the actual output is pZ_p; passing to the saturated quotient loses that torsion information, while I(n,h) retains it.

## When the observer annihilates the rational kernel

Let C vanish on ker_Q A. In the common rational row span put L=row(A) and L'=L+row(C). The uniform visible denominator is exp(L'/L) because multiplying C by d makes its rows integral combinations of A precisely when d annihilates the quotient. For one evaluation row c that quotient is cyclic, so the sharp denominator is the especially small certificate
```
d(c)= Δ_r(A) / Δ_r([A ; c]).
```
For multiple rows take the lcm of the single-row quotients. Equivalently divide Δ_r(A) by the gcd of all rank-r minors of [A;C] in which **at most one row comes from C**. Using all stacked minors in one ratio gives the *order* of L'/L, not its exponent. In the example A=diag(4,32), C=diag(2,8) this group is C₂×C₄: the all-minor ratio is 8, whereas the required denominator is 4.

One can recover every visible local elementary divisor as well. The logarithmic order of p^j(L'/L) is
```
e_j = v_p Δ_r(A) − v_p Δ_r([A ; p^j C]).
```
If the visible exponents are u_i, this is Σ_i max(u_i−j,0), so its successive drops count the u_i exceeding j. An equivalent finite lower envelope for the second valuation is min_l(μ_l+lj), where μ_l is the smallest valuation of an r-minor using exactly l C-rows. The marks affect these mixed minors even when the separate Smith lists of A and C are unchanged.

**Small simultaneous scalar witness.** At k selected primes exceeding k, one common integer combination of the C rows with nonnegative coefficient sum ≤k witnesses all the per-prime worst visible losses. At a prime with loss δ>0 take a direction in A's Smith basis attaining δ and some output component having its minimum valuation b. Divide the resulting column of C by p^b and reduce: it is a nonzero linear test on row-combination coefficients. Keep one index per test, process in a fixed order, and at an index where s of the tests see their last kept nonzero entry select a coefficient in {0,…,s}; each finishing test forbids at most one value. Total spend is at most k. No other Smith direction can increase the loss under an integral row combination. This compresses a **worst-loss witness**, not the full output or the relative memberships. It is legal only if such a row combination is permitted.

## Source boundary
[Original Project 11 null stage and terminal evaluation](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L101) require vanishing of the *marked evaluation* on the assembled null space. In the proposed block equalizer, keep each factor's witness coefficient block separate and take B to be evaluation on the shared fresh output (or include the old term when testing the full output). A [finite CRT-padded first-stage menu](https://github.com/eliottcassidy2000/translations/blob/2e50a55acdac03bde7301f99008c1f5214942382/sources/project11-first-fresh-finite-prime-common-monomial-menu.md) is a separate exact finite result; the determinant ratio does not bound the coefficients of that lift or supply the uniform source presentation.

The replay compares the dual augmented-row criterion with 960 modular finite cases, and the primal block-index count with 50 direct enumerations.
```js

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const det=m=>m.length===1?m[0][0]:m[0].reduce((s,x,j)=>s+(-1)**j*x*det(m.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
function subsets(n,k){let S=[];function f(j,L){if(!k||L.length===k){S.push(L);return;}for(let i=j;i<n;i++)f(i+1,[...L,i]);}f(0,[]);return S;}
function divisor(m,r){if(!r)return 1;let z=0;for(const I of subsets(m.length,r))for(const J of subsets(m[0].length,r))z=gcd(z,det(I.map(i=>J.map(j=>m[i][j]))));return z;}
const vp=(v,p)=>{if(!v)return Infinity;let d=0;while(v%p===0){d++;v/=p;}return d;};
function test(A,C,p,h,delta) {
 const n=A[0].length, q=p**(h+delta), u=p**delta, eye=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?q:0));
 const core=[...A,...eye], q1=divisor(core,n),q2=divisor([...core,...C.map(x=>x.map(y=>u*y))],n);
 for(let v=0;v<q**n;v++){
   let w=v;const a=Array.from({length:n},()=>{const t=w%q;w=(w-t)/q;return t;});
   const prod=(r)=>r.reduce((s,x,j)=>s+x*a[j],0);
   if(A.every(r=>prod(r)%q===0)&&C.some(r=>prod(r)%(p**h)!==0))return q1!==q2;
 }
 return q1===q2;
}
let seed=173, U=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>19)%13-6;};
let cases=0;for(const p of [2,3])for(let i=0;i<80;i++){
 const A=Array.from({length:i%2+1},()=>[U(),U()]),C=[[U(),U()],[U(),U()]];
 for(let h=1;h<=2;h++)for(let d=0;d<=2;d++){if(!test(A,C,p,h,d))throw Error(JSON.stringify({A,C,p,h,d}));cases++;}
}
const a=[[4,0],[0,32]], c=[[2,0],[0,8]];
const ex=[0,1,2,3,4].map(h=>vp(divisor(a,2),2)-vp(divisor([...a,...c.map(r=>r.map(w=>w*2**h))],2),2));
if(String(ex)!=="3,1,0,0,0")throw Error("profile");

function blockIndex(A,B,p,h,d) {
 const s=A.length,t=B.length,N=p**(h+d),H=p**h;
 const I=(m,i,q)=>Array.from({length:m},(_,j)=>i===j?q:0);
 const graph=[...A.map((a,i)=>[...a,...I(s,i,N),...I(t,-1,H)]),...B.map((b,j)=>[...b,...I(s,-1,N),...I(t,j,H)])];
 const proj=A.map((a,i)=>[...a,...I(s,i,N)]);
 return divisor(graph,s+t)/divisor(proj,s);
}
let primal=0;
for(let j=0;j<50;j++){
 const p=j%2+2,h=1+j%2,d=j%3,A=Array.from({length:j%2+1},()=>[U(),U()]), B=[[U(),U()],[U(),U()]];
 const n=p**(h+d),M=p**h,Q=new Set();
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(A.every(([a,b])=>(a*x+b*y)%n===0))
  Q.add(B.map(([a,b])=>((a*x+b*y)%M+M)%M).join(","));
 if(blockIndex(A,B,p,h,d)!==M**B.length/Q.size)throw Error("primal");
 primal++;
}
const primalEx=[0,1,2,3,4,5,6].map(d=>blockIndex([[128,0]],[[4,16]],2,3,d));
if(String(primalEx)!=="4,4,4,4,4,8,8")throw Error(JSON.stringify(primalEx));

```
