# Split wild determinant collisions: sixteen roots are necessary and sufficient at five

[Euler's four-root minimum at p=3](https://github.com/eliottcassidy2000/absolute-shtuka/blob/617737a693446fed7845ab647c76a380dd04fd27/sources/project11-wild-determinant-collision-split-minimal.md) does not scale by simply adding one root at the next prime. At p=5, root depth e=1 and determinant precision 5⁶, the all-zero transcript can hide a different scalar with fully split integral roots, but the exact minimum is **16 nonzero roots**, counting multiplicities. Fix nominal degree D divisible by 5⁶, padding by zero roots; take three shores, whose powered base residues are all available. The proof gives a general prime-dependent lower bound in this split sector.

## General lower bound: confluent tags, not just distinct residues

Let p be odd, e≥1, a=ep+1 and assume all powered base residues are available (for instance gcd(h,p−1)=1). Write roots p^e u_i, u_i∈Z. With F(z)=∏(1−p^e u_i z), assume every base-ring query agrees with 1 mod p^a, yet the required scalar differs. Teichmüller representatives are all available as powered addresses, and satisfy z^p=z. As F modulo p^a has degree at most p, divide by z^p−z and apply unit Vandermonde to the remainder. It follows that
```
 F−1 ≡ c(z^p−z) mod p^a,  v_p(c)=ep.
```
The valuation is exact since otherwise the toll is unchanged. Writing E_j for elementary symmetric functions of u_i, this forces E_j≡0 modulo p² for j=1,…,p−1: for j≥2 the valuation bound is e(p−j)+1, and for j=1 it is e(p−1). Newton identities give the same p² vanishing for all the first p−1 normalized power sums. Modulo p the nonzero residue multiplicities are therefore multiples of p, by the size-(p−1) unit Vandermonde with rows j=1,…,p−1. Write them as p m_u for u=1,…,p−1. Because E_p is a unit, multiplying the normalized factors mod p also gives Σ m_u u≠0 mod p.

On residue u put S_u=Σ_i (u_i−u)/p mod p. Then for 2≤j≤p−1 the p² moment equations read
```
 Σ_(u≠0) [m_u u^j + j S_u u^(j−1)] = 0 mod p.
```
The zero residue cannot contribute at j≥2. If only L nonzero residues occur and 2L≤p−2, take these equations for j=2,…,2L+1. They say the functional
```
 P ↦ Σ_u [(m_u u²+2 S_u u) P(u) + S_u u² P'(u)]
```
vanishes on degrees ≤2L−1. At distinct residues polynomial Hermite interpolation prescribes values and first derivatives independently (CRT for the pairwise coprime squares of the linear ideals). Therefore S_u=m_u=0 mod p, contradicting the unit top coefficient. Any actual split hard pair against the zero transcript thus has at least **p(p−1)/2 nonzero roots**. This is a lower bound, not claimed sharp at every p.

## Prime five: exact lower ledger and an integral witness

At p=5 and with at most fifteen nonzero roots, there are at most three nonzero normalized residue classes. If there are at most two, the constraints j=2,3,4 above already have no solution with Σ m_u≤3 and Σ m_u u nonzero. This includes the case with extra normalized-zero roots. If there are three, all m_u=1 and the fifteen roots use up the entire budget, so the normalized-zero residue has no roots. The additional j=1 moment equation has no solution with j=2,3,4. Both tests are exhaustive over at most four residue classes and 5 possible values of each S_u; replay below.

Sixteen roots work. In normalized coordinates use
```
 (1880, 591, 1,1,1,1, 2,2,2,2,2, 3,3,3,3,3).
```
Then F for the actual roots five times these numbers satisfies
```
 F(z) ≡ 1 + 5⁵ (z−z⁵) mod 5⁶.
```
At non-Teichmüller base lifts z⁵−z remains divisible by 5, so these also cannot distinguish the determinants. The linear coefficient is exactly a valuation-five obstruction, charging scalar 5 instead of 1. To construct the packet, start with five copies each of 1,2,3 and one zero. At each lifting digit change just one representative in each of the four classes 0,1,2,3. For the still-active moments j=1,…,4 the corresponding rows j u^{j−1} have full row rank: this is ordinary Vandermonde, with all j units. Lift to s₁≡−625 mod 3125 and s_j≡0 mod 5^(6−j) for 2≤j≤4, where s_j are normalized power sums. The mod-5 normalized E₅ is 1 and is unaffected by the lifts. The displayed witness is one solution of these digit equations.

The archive draws are [the all-depth invisible slot](https://github.com/eliottcassidy2000/absolute-shtuka/blob/464e31e19545f669790b351a244edbd445f40451/sources/project11-clustered-probes-wild-cutoff-and-all-depths.md) for the nonsplit control, [the minimal-support Frobenius packets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e3f776b10d85b3dddab975671b164becff35013/sources/project11-primitive-cluster-minimal-support-galois-packet.md) for ordinary Vandermonde, and [the marked Ferrers loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01d43a795ca1eaa3658d339625b8e3702f57ae5a/sources/project11-homogeneous-guard-exact-ferrers-loss.md) for charging the first surviving digit. This is the ordinary fixed-product short overlap, not the full auxiliary witness.

```js
for(let mask=1;mask<16;mask++){
 let U=[1,2,3,4].filter(u=>mask>>(u-1)&1);
 if(U.length>3)continue;
 let M=[],S=[];
 function rec(i,remaining){
  if(i===U.length){
   if(!U.reduce((a,u,k)=>a+M[k]*u,0)||U.reduce((a,u,k)=>a+M[k]*u,0)%5===0)return;
   const j0=U.length===3?1:2;
   for(let j=j0;j<=4;j++)
    if(U.reduce((a,u,k)=>a+M[k]*u**j+j*S[k]*u**(j-1),0)%5)return;
   throw Error([U,M,S]);
  }
  for(let m=1;m<=remaining;m++)for(let s=0;s<5;s++){
   M[i]=m;S[i]=s;rec(i+1,remaining-m);
  }
 }
 rec(0,3);
}
const u=[1880n,591n,1n,1n,1n,1n,2n,2n,2n,2n,2n,3n,3n,3n,3n,3n];
let c=[1n];
for(const x of u){c.push(0n);for(let j=c.length-1;j;j--)c[j]-=5n*x*c[j-1];}
for(let j=0;j<c.length;j++){
 const wanted=j===0?1n:j===1?3125n:j===5?-3125n:0n;
 if((c[j]-wanted)%15625n)throw Error([j,c[j]]);
}
```
