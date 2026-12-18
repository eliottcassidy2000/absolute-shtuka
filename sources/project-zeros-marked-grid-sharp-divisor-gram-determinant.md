# Sharp Gram determinant and all minimizing phase marks for a divisor box

Use the same-input, shared-shift scalar rounding model motivated by [the marked Lean comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md). Take a full divisor box of commensurate widths W/m, m|W, with **arbitrary relative offsets**. The effective phase α_m mod 1 includes the half-width translation when converting nearest error to a centered sawtooth; phase zero means a common phase for the centered floor convention, not necessarily a common nearest-grid origin.

Write W=∏ p^e and n=τ(W). For the normalized error Gram matrix,
```
min over phase marks det G = ∏_(p^e || W) (1−p^(-2))^(n e/(e+1)).
```
All minimizing marks have this exact description:
```
α_m − m α_1 = 0 mod 1                      if W/m is odd,
α_m − m α_1 ∈ {0, 1/2} mod 1               if W/m is even.
```
The indicated half steps are independent. Thus, modulo a global input shift, there is one minimizing pattern if W is odd, and 2^(n−n/(e_2+1)−1) if W has 2-adic exponent e_2>0. This is a determinant theorem, not a least-eigenvalue theorem; different minimizing patterns can have different conditioning.

## Orthogonal bands and the equality condition

Use the circle of length W, with frequency index an integer. The normalized sawtooth f_m has its nonzero harmonics at m r, r≠0; their magnitudes are proportional to 1/|r| and their phase factor is exp(2π i r α_m). Assign frequency k≠0 to the band E_b with b=gcd(|k|,W). Then f_m has a projection to E_b only if m|b. For f_b itself the band keeps precisely the harmonics b r whose r is coprime to W/b. The squared norm of this projection is
```
q_b = ∏_(p divides W/b) (1−p^(-2)),
```
by removing the p-multiples from the reciprocal-square sum.

Choose the unit vector in E_b along that projection. They are orthonormal over b|W. The projected coefficient matrix in increasing divisibility order is triangular, with diagonal √q_b. Therefore the full Gram is the projected Gram plus a positive semidefinite residual, implying det G≥∏ q_b. Since the projected Gram is positive definite, equality holds exactly if the residual is zero. Multiplying the q_b gives the displayed determinant.

For m|b, absence of residual says the harmonics of f_m and f_b in E_b are real proportional. Their fixed amplitude ratio is m/b and their remaining ratio is the character exp(2π i r((b/m)α_m−α_b)). The band always contains r=±1. If W/b is odd it also contains r=2, so the real proportionality forces the phase difference to be zero. If W/b is even, all allowed r are odd: the phase difference may be zero or one half and both give proportionality. Taking m=1 gives exactly the necessary displayed list. It suffices for every m|b too: at a terminal dyadic exponent any half-step inherited from a lower exponent is multiplied by an even integer. At a nonterminal exponent, integer multiplication preserves the set {0,1/2}. The count follows after fixing α_1 by global shift.

This also recovers the two very different pure-dyadic determinant minimizers in the [half-step conditioning calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362b46d428c866c49ad4384e53e2f0fc55490357/sources/project-zeros-half-step-dyadic-stability-exact-blocks.md): a single effective phase change and a fully repaired ladder can have the same determinant.

## Arbitrary subsets and an exact check

For any selected subset of the box, keep the same bands only at the named m values. The projected matrix remains triangular on that set, so the product of its q_m still gives a lower bound. In particular every normalized commensurate bank of n distinct widths has det G≥(6/π²)^n, since q_m≥∏_p(1−p⁻²). On antichains the frequency argument also gives the recent [private-band eigenvalue bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/62dcc28669089fbd2feee3ea4cc30382ca66f804/sources/cauchy-project-zeros-primitive-frequency-nonnested-rounding-gram.md); the determinant argument does not require an antichain.

The replay checks the bound and both directions of its equality condition at every quarter phase on eight small full divisor boxes. It uses integer-scaled covariance from the pair formula and fraction-free determinant elimination.

```js
function det(A){
 A=A.map(a=>a.slice());let old=1n,n=A.length;
 for(let j=0;j<n-1;j++){
  const q=A[j][j];if(!q)throw Error("unexpected singular leading minor");
  for(let i=j+1;i<n;i++)for(let k=j+1;k<n;k++){
   const t=q*A[i][k]-A[i][j]*A[j][k];
   if(t%old)throw Error("Bareiss exactness");A[i][k]=t/old;
  }
  old=q;
 }
 return A[n-1][n-1];
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const summary=[];
for(const w of [1,2,3,4,6,8,9,12]){
 const p=[];for(let i=2;i<=w;i++)if(w%i===0&&p.every(q=>i%q))p.push(i);
 const m=Array.from({length:w},(_,i)=>i+1).filter(i=>w%i===0),n=m.length,b=16n*BigInt(w*w);
 let num=b**BigInt(n),den=1n;
 for(const q of p)for(const x of m)if(w%(q*x)===0){num*=BigInt(q*q-1);den*=BigInt(q*q);}
 if(num%den)throw Error("scale");const want=num/den;
 let count=0;
 for(let z=0;z<4**n;z++){
  const h=m.map((_,i)=>(z>>(2*i))&3);
  const A=m.map((x,i)=>m.map((y,j)=>{
   const g=gcd(x,y),r=x/g,s=y/g, k=((s*h[i]-r*h[j])%4+4)%4;
   return BigInt(16-24*k+6*k*k)*BigInt(w*w/(r*s));
  }));
  const d=det(A);
  const pred=m.every((x,i)=>{const s=(h[i]-x*h[0]+4*w)%4;return s===0||(w%(2*x)===0&&s===2);});
  if(d<want||(d===want)!==pred)throw Error([w,z]);
  if(pred)count++;
 }
 summary.push([w,n,count]);
}
if(JSON.stringify(summary)!=="[[1,1,4],[2,2,4],[3,2,4],[4,3,8],[6,4,8],[8,4,16],[9,3,4],[12,6,32]]")throw Error("counts");

```

This classifies the extrema within a scalar same-law comparison. It does not give permission to move an arithmetic phase or identify a shared input law across the actual prime comparisons.
