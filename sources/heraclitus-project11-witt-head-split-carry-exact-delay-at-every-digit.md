# Project 11: exact delay of one head-split carry through every Witt digit

**New exact local theorem.** The [degree-p comparison](https://github.com/eliottcassidy2000/math/blob/bf17db1ebf1ad39dded437aa068704c39a3ce57c/research/project11_witt_degree_p_shear_carry_obstruction.md) separates the first head-split carry from the common short logarithm. Its echo in every higher digit occurs at ordinary degree `1+j(p-1)` in digit j, with an explicit leading coefficient even when independent positive increments are retained. This is on the [third Witt frame](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M57832.lean#L19-L23) after the same Teichmüller specialization, with the [actual derivative support rule](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M01690.lean#L13-L24) specifying which rows matter in native weights. The ordinary-degree delay is not itself that weighted membership test.

## Ghost proof before reduction

Work first in the integer polynomial ring, at any odd prime p. The bracket denotes a Teichmüller vector. Compare adding two separated head terms `[w]+[v]` versus the combined term `[w+v]`, to the **same** base `[a]` with a=±1 and the same positive increment coordinates `u_1,u_2,...` (the shared increment may also have an independent head `u_0`). Set `S=w+v+u_0`. Let A_j and B_j be the separated-input and combined-input output digits; set `Delta_j=A_j-B_j`. The head is common. Every positive digit has constant zero and the common linear term is `L_j=u_j-S`: in ghost j only the linear part of `(a+S)^(p^j)` and the linear input u_j can contribute, and its linear coefficient after division is S because a=±1 and p is odd.

Let `C=(w^p+v^p-(w+v)^p)/p`, an integral homogeneous polynomial of degree p. Then `Delta_1=C`. Inductively put `d_j=1+j(p-1)`. Every older positive digit i<j−1 contributes to ghost j in degree at least
`d_i+p^(j−i)-1 > d_j`, 
by factoring the power difference and using that both digits have zero constant term. The direct input ghost split has degree `p^j>d_j` for j≥2. Thus to degree d_j only the immediately preceding digit can contribute. Its lowest relevant term is `p L_(j−1)^(p−1) [Delta_(j−1)]_(d_(j−1))`; the exact ghosts have multiplier p^(j−1), so division by p^j leaves no other scalar. Consequently
`[Delta_j]_(d_j)=(-1)^(j−1) C product_(i=1)^(j−1)(u_i−S)^(p−1)`,
and all degrees below d_j vanish exactly. For independent w and v, this leading polynomial is nonzero also after reduction mod p, since the coefficient of `w^(p−1)v` in C is −1 and none of the factors vanishes identically. Particular substitutions can make the leading coefficient vanish; the exact formula tells which ones.

The same argument handles two head partitions with common sum and identical earlier ghost power sums. If the first unequal input power sum is at s≥1, then the first potentially distinguishing degree in digit j≥s is `p^s+(j−s)(p−1)` with the same product from i=s to j−1 and initial scalar the power-sum difference / p^s. The onset survives mod p precisely when that leading polynomial survives. This uses integer Witt coordinate polynomials, not division by p inside the residue field.

## A named row in each specialized digit

In the third frame take a=−1, no independent positive or shared head increment, and w=U^e V with v the head translation. Compare the actual separated third-frame digit with the corresponding single-head chart digit; this subtraction is a comparison of chart maps, not an assertion that the difference itself is a source certificate. The coefficient linear in v in the first distinguishing homogeneous piece in digit j is
`(-1)^j w^(j(p−1))`.
It is nonzero mod p and has unnormalized U-order `e j(p−1)`. A window strictly below the stated onset can merge the two partition charts in that digit; at the onset it cannot if that row is requested. Keeping the digit-one split and the lower input marks predicts every such *first* higher echo, but does not determine the next homogeneous degree or yield a prime-independent bounded pivot. In particular, this is a carry-address classification for a fixed local frame, not a global shtuka candidate.

## Exact replay

5,222 coefficient comparisons across p=3,5,7, depths through 6, and both anchor signs. The replay compares integer coefficients before any modular reduction; scaled-line tests supplement the polynomial proof.

```js
function test(p,depth,a,b,c,U){
 const W=1+depth*(p-1), P=BigInt(p);
 const zero=()=>Array(W+1).fill(0n), lin=(q,r)=>{const z=zero();z[0]=q;z[1]=r;return z;};
 const mul=(x,y)=>{const z=zero();for(let i=0;i<=W;i++)if(x[i])for(let j=0;i+j<=W;j++)if(y[j])z[i+j]+=x[i]*y[j];return z;};
 const pow=(x,n)=>{let z=lin(1n,0n);for(;n;n=Math.floor(n/2)){if(n%2)z=mul(z,x);if(n>1)x=mul(x,x);}return z;};
 const sum=b+c, head=lin(a,sum);
 function digits(split){
  const z=[head];
  for(let j=1;j<=depth;j++){
   const n=p**j,den=P**BigInt(j),g=zero();
   g[0]=a**BigInt(n);
   if(n<=W)g[n]=split?b**BigInt(n)+c**BigInt(n):sum**BigInt(n);
   for(let i=1;i<=j;i++){let q=p**(j-i);if(q<=W)g[q]+=(P**BigInt(i))*U[i]**BigInt(q);}
   for(let i=0;i<j;i++){
    if(i&&p**(j-i)>W)continue;
    const v=pow(z[i],p**(j-i)),k=P**BigInt(i);
    for(let l=0;l<=W;l++)g[l]-=k*v[l];
   }
   z.push(g.map(q=>{if(q%den)throw Error("division");return q/den;}));
  }return z;
 }
 const X=digits(true),Y=digits(false);let coeff=(b**P+c**P-sum**P)/P;
 let checks=0;
 for(let j=1;j<=depth;j++){
  const d=1+j*(p-1);
  for(let k=0;k<=d;k++){if(X[j][k]-Y[j][k] !== (k===d?coeff:0n))throw Error(JSON.stringify([p,j,k]));checks++;}
  coeff *= -((U[j]-sum)**BigInt(p-1));
 }
 return checks;
}
let seed=927;const rnd=n=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)%n;
let checks=0;for(const p of [3,5,7])for(let n=0;n<36;n++){
 const depth=1+rnd(6),A=Array.from({length:depth+1},()=>BigInt(rnd(13)-6));
 checks+=test(p,depth,n%2?1n:-1n,BigInt(rnd(11)-5),BigInt(rnd(11)-5),A);
}
console.log(checks);

```
