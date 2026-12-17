# Exact eventual lattice switches between adjacent worst primes at depth three

The [all-prime phase diagram](https://github.com/eliottcassidy2000/absolute-shtuka/blob/645d52eefaf3e99c6e2c47df6db7504942c76a68/sources/effective-ridout-witt-all-prime-phase-diagram.md) gives the limiting degree/cutoff slope. The prime-2 switch is already known exactly. Here is the integer cutoff for the next two switches, for every sufficiently large cutoff v, including all residue classes of v:

| Smaller prime | Larger prime | First degree where smaller prime wins locally |
|---|---|---|
| 3 | 5 | floor(46v/15 + 25979/17825) + 1 |
| 5 | 7 | floor(94v/35 + 2716671/3396925) + 1 |

“Locally” refers to a fixed neighborhood of the indicated slope, not the full range of degrees. The competing pair excludes every other prime throughout a small enough neighborhood for all sufficiently large v, by the uniform first-order expansion in the phase diagram. These integer formulas are eventual, not a claim about the smallest v where they hold. For example, at v=100 they place the switches at e=309 and e=270, respectively.

## Proof and exact replay

For primes p<q define C=A_p R_q−A_q R_p. The summand from the [quartic count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d70c913d70633fa43937e64ba5c6a780af15dd4d/sources/effective-ridout-depth-three-reciprocal-prime-chambers.md) is used below after multiplication by 12. Both totals are polynomials in e,v of total degree at most 5. Their leading homogeneous terms are independent of the prime after dividing by p⁴, so C has total degree at most 9. Put e=Ev/V+δ at the leading switch. The v⁹ coefficient vanishes there. The v⁸ coefficient is affine in δ: it consists of the directional derivative of the degree-nine part and the restriction of the degree-eight part. Consequently two evaluations of the eighth forward difference along v=Vm give the root of that coefficient exactly; the common factor 8!V⁸ cancels. There is no approximation in the root calculation.

The roots for (2,3), (3,5), (5,7) are respectively 21/8, 25979/17825, 2716671/3396925. None belongs to the allowed lattice δ∈(1/V)ℤ, so there is no ambiguous integer degree even at second order. The slope of C in δ at leading order is negative, as also checked in the replay. Uniform first-order errors show that outside a bounded δ strip the sign is given by δ itself within the fixed slope neighborhood. Inside that strip there are only finitely many possible δ, and the nonzero second-order terms give the sign eventually, on each residue class of v. This proves the floor formulas. For (2,3) the same formula recovers the previously proved eventual residue-class shifts; the exact treatment of small v belongs to the existing prime-2 proof.

```js
function counts(e,v,p){
  e=BigInt(e); p=BigInt(p); let A=0n,R=0n,z=p*p;
  for(let t=1n;t<=e+1n;t++){
    let n=e+1n-t;
    let u=t*(12n+6n*e*p+2n*n*(3n*t+2n)*z
         +3n*n*(e+1n)*z*p+n*(3n*t*n-1n)*z*z);
    A+=u; if(t<=v) R+=u;
  }
  return [A,R];
}
function delta8(p,q,V,E,d){
  let a=Array.from({length:11},(_,m)=>{
    let [A,R]=counts(E*m+d,V*m,p), [B,S]=counts(E*m+d,V*m,q);
    return A*S-B*R;
  });
  for(let i=0;i<8;i++)a=a.slice(1).map((x,j)=>x-a[j]);
  if(a.some(x=>x!==a[0]))throw Error("degree > 8 on switch line");
  return a[0];
}
for(let [p,q,V,E,r,s] of [
  [2,3,3,11,21n,8n],[3,5,15,46,25979n,17825n],
  [5,7,35,94,2716671n,3396925n]]){
  let a=delta8(p,q,V,E,0), b=delta8(p,q,V,E,1)-a;
  if(b>=0n || -a*s!==b*r || r*BigInt(V)%s===0n)throw Error("switch");
}
```

This is a result about the auxiliary-form dimension gate. It is not the geometric comparison or an absolute shtuka construction.
