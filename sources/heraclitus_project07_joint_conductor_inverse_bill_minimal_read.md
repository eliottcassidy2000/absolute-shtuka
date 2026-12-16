# Project 07: the least order depth that reads the conjugate inverse bill

This synchronizes two readings of the **same** translating point: [Kaczynski's rational conductor tax](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b329d7e462a764e4510a2828813271f7d4c455b/sources/project07-conductor-tax-conditioned-on-ramified-pole.md) and the [conjugate-frame inverse Smith bill](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e244d3401ac5826615a62613543f0998c11a4b8a/sources/project07-conjugation-restricts-combined-smith-spectrum.md), with [Euler's norm conditioning on all six ramified dyadic fields](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ef8e113997e2d304b0db0dd7eb31d7dfe78de73e/sources/project07-all-ramified-dyadic-norm-smith-laws.md). The new result is an exact pointwise conversion and the **least conductor depth needed to read it**, not a new minimax choice of rational order or separate marginal distributions.

## One inverse, two bills

Let E/F be a ramified quadratic local field, v_E=2 v_F on F, and a an integral primitive slope. Set S=v_E(a−tau(a)). Write the chosen shift beta=x_0+y_0 a, with x_0,y_0 in F, and let R_a=max(0,−v_F(x_0),−v_F(y_0)), the rational translation pole in the *slope order*. Then the extension-chart inverse pole is exactly
\[
 J=\max(S,2R_a).
\]
In degree at most N both bills are multiplied by N. In particular the slope and rational shift debts do not add in this inverse, even in wild ramification.

Indeed the two shifted forms are A(x,y) + (beta,tau(beta)) with A the unshifted rational-to-conjugate slope matrix. Their inverse after homogenization is block upper triangular with entries from A^{-1} and the translating vector −A^{-1}(beta,tau(beta))=−(x_0,−y_0). The first block has exact pole S (a unit numerator divided by the slope difference), and the second has pole depth 2R_a over E. Taking a pure Nth power of an inverse coordinate with a deepest pole attains the homogeneous-degree bound. The argument preserves the same marked point beta and does not use independence. It is a full-operator assertion, not a marked-polynomial denominator estimate. The original inverse affine substitution is [M00797 lines 13–37](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-07/src/P/M00797.lean#L13-L37).

## Minimal conductor read

Let pi_E be a uniformizer and rho=v_E(tau(pi_E)−pi_E). Write a=a0+a1 pi_E and C=v_F(a1), so S=rho+2C. On an even exact pole shell d=2m, write beta=pi_F^{-m}(u+z pi_E), u a unit, z integral, and put b=v_F(z). The tax observed at an auxiliary order of conductor depth c is T_c=(c−b)_+. In particular R_a=m+T_C. Thus
\[
J=\max(\rho+2C,\ d+2(C-b)_+).
\]
The least nonnegative c for which the read T_c determines J on the entire shell is
\[
\boxed{c_*=\min\!\left(C,\max\!\left(0,\left\lceil(d-\rho)/2\right\rceil\right)\right).}
\]
For b<c_* the bill strictly decreases with b and exceeds the final plateau max(S,d). For b>=c_* it is constant. A conductor-c read distinguishes b<c and reports one value zero on the remaining tail. Therefore c_* suffices, and if c<c_* the two realizable choices b=c and b=c_* have equal read and different inverse bill. On an odd exact pole shell the tax at the slope order is forced to be C, as in Kaczynski's note, and no read is necessary.

**Norm fibers.** If conditioning restricts the valuation support to a set B of allowed b, the same argument gives the exact least read: zero if J is constant on B, otherwise one plus the largest b in B for which J is larger than its minimum on B. This case admits a finite maximum because all large b give the plateau. Higher norm digits do not improve this read when the conditional valuation support is already stable.

## Example and replay

In Q₂(sqrt(2)), take pole depth 8 and slope order conductor depth 3, so rho=3 and S=9. The two bills, written (rational slope-order translation, conjugate inverse), are (4,9),(5,10),(6,12),(7,14). The least auxiliary conductor read is 3 on the whole shell. Condition on normalized norm 7 mod 8: the pair is (7,14) and no tax read is required. Norm 1 mod 8 gives (6,12),(5,10),(4,9) with probabilities 1/2,1/4,1/4, and the least auxiliary conductor read is still 3. This is the source-compatible slope collision depth, not the incompatible even example collision depth in the initial single-field note.

The loop below checks 324 field/pole/slope combinations and 5,184 norm fibers mod 64 (663,552 norm assignments). It verifies the pointwise conversion against the separate Smith formula, and checks minimal conductor reads against all collisions in each finite fiber. These finite checks illustrate the general proofs; they are not needed for the infinite local statements.
```js
function v(z){if(!z)return Infinity;let j=0;while(!(z&1)){z>>=1;j++;}return j;}
function read(data,c){
 const out=new Map;
 for(const [z,J] of data){
  const key=Math.max(0,c-v(z));
  if(out.has(key)&&out.get(key)!==J)return false;
  out.set(key,J);
 }
 return true;
}
let shells=0,fibres=0,rows=0;
for(const rad of [2,6,10,14,3,7])for(let d=2;d<=18;d+=2)for(let C=0;C<=5;C++){
 const r=rad%2?2:3,S=r+2*C,H=Math.min(C,Math.max(0,Math.ceil((d-r)/2)));
 const dist=new Map, full=new Map;
 for(let z=0;z<64;z++){
  const R=d/2+Math.max(0,C-v(z)),J=S+d-Math.min(S,d,r+2*v(z));
  if(J!==Math.max(S,2*R))throw Error("joint identity");
  full.set(z,J);
  for(let u=1;u<64;u+=2){
   const A=(( (rad%2?(u+z)**2:u*u)-rad*z*z)%64+64)%64;
   if(!dist.has(A))dist.set(A,new Map);
   dist.get(A).set(z,J);rows++;
  }
 }
 for(let c=0;c<=5;c++)if(read(full,c)!==(c>=H))throw Error("full threshold");
 for(const bank of dist.values()){
  let need=0,minJ=Math.min(...bank.values());
  for(const [z,J] of bank)if(J>minJ)need=Math.max(need,1+v(z));
  for(let c=0;c<=5;c++)if(read(bank,c)!==(c>=need))throw Error("norm threshold");
  fibres++;
 }
 shells++;
}
if(shells!==324||fibres!==5184||rows!==663552)throw Error("case count");
```
