# Two quadratic packets suffice for every depth-four correction at p≥23

This prices fixed-product padding by full unramified quadratic packets with **distinct conjugate residues in the normalized cluster**. It is the three-moment extension of the [depth-three full-orbit calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80b6dbf1b1cf0c1463b11c908e842b6e8c493b86/sources/project11-full-unramified-galois-orbit-padding-depth-three.md) and complements the [sharp scalar example at seven](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6008db2cb1a4df9ccd3baa8bc93df3667b9b1085/sources/project11-quadratic-orbit-scalar-digit-full-cluster-saving.md).

**Sharp universal packet counts:** four at p=5, three at p=7,11,13,17,19, and **two for every p≥23**. These counts concern arbitrary prescribed first, second and third moments, left after fixing a residue cluster and its total final degree grid. They count packets, each of two roots.

## No lift penalty after a residue-level fit

Express a normalized packet as u±sqrt(d) with d a nonsquare modulo p. Its contributions are
```
(2u, 2(u²+d), 2(u³+3ud)).
```
Given any nonempty matching residue solution, lift u in one packet to repair the first sum modulo p³. Then lift d in that packet, without altering its residue, to repair the second sum modulo p². The third moment is only read mod p. This realizes the full derivative-depth-four target, not just the residues. For product padding in a cluster with n old roots, let b be the least nonnegative solution of n+2b≡0 mod p⁴. If its b-packet test passes, it is optimal; otherwise add p⁴ further packets, enough by the universal threshold. Zero packets pass exactly when all required moments already vanish. Excess packets beyond a universal count can be accommodated by subtracting the moments of any fixed packets first.

## Two packets reduce to a simultaneous nonsquare test

Translate by the mean S/4 to make the first target zero. The two centers are then h and −h. With centered targets Q,C and h≠0 the unique required radicands are
```
d = Q/4−h²+C/(12h),   e = Q/4−h²−C/(12h).
```
For C=0 and Q≠0, some nonzero h gives Q/4−h² nonsquare once p≥149, for instance by the quadratic character-sum bound and excluding its at most two zeros and h=0. For C=Q=0, choose h≠0 if −1 is nonsquare; otherwise choose h=0 and a pair d,−d of nonsquares.

For C≠0 set f_±(h)=−h³+(Q/4)h±C/12. Let χ be the quadratic character with χ(0)=0. The polynomials h f_+, h f_- and f_+f_- are all nonsquares up to constants: h has odd multiplicity one in the first two, and the disjoint cubic factors of the third each have odd degree. Over h≠0 the characters of d,e,de are those of the three polynomials. The [Weil character-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) bounds the three sums by 3√p,3√p,5√p on the full field. Passing to nonzero h loses at most one from the combined estimate. The expression (1−χ(d))(1−χ(e))/4 can overcount at the zeros of d or e, by at most 1/2 each at no more than six positions. The resulting lower bound on h with both nonsquare is **(p−14−11√p)/4**, strictly positive for p≥149.

From 23 through 148 the normalized Q,C table exhausts only p² targets and the direct finite replay below gives all targets for every prime. At the exceptional primes the exact universal count is one of three or four, computed by summing the packet contributions. One packet by itself never suffices: only p(p−1)/2 choices modulo p are available for p³ labels.

```js
const small=new Map([[5,4],[7,3],[11,3],[13,3],[17,3],[19,3]]);
for(let p=5;p<149;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 const m=x=>(x%p+p)%p, sq=new Set(Array.from({length:p},(_,i)=>i*i%p));
 const N=Array.from({length:p-1},(_,i)=>i+1).filter(d=>!sq.has(d)); 
 const T=new Uint8Array(p*p);
 for(let h=0;h<p;h++)for(const d of N)for(const e of N)
  T[m(4*h*h+2*(d+e))+p*m(6*h*(d-e))]=1;
 if(!small.has(p)){if(T.includes(0))throw Error("two packets at "+p);continue;}
 if(!T.includes(0))throw Error("not exceptional");
 const A=[];
 for(let u=0;u<p;u++)for(const d of N)A.push([m(2*u),m(2*(u*u+d)),m(2*(u*u*u+3*u*d))]);
 let F=new Uint8Array(p**3);F[0]=1;let b=0;
 while(F.includes(0)){
  b++;const G=new Uint8Array(F.length);
  for(let z=0;z<F.length;z++)if(F[z]){
   const x=z%p,y=(z/p|0)%p,w=z/(p*p)|0;
   for(const [j,k,l] of A)G[m(x+j)+p*m(y+k)+p*p*m(w+l)]=1;
  }
  F=G;
 }
 if(b!==small.get(p))throw Error("sharp small count");
}
```

Compare the [depth-four split correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f293226fc0d89a36945c390329472daa5d1eb10/sources/project11-depth-four-split-padding-cubic-moment-and-scalar-trade.md), which requires an additional lift check at a constant residue tuple; the [single cubic option](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94ffe41c291186dc22d37c985524ddf2c7534a49/sources/project11-depth-four-cubic-orbit-versus-split-padding.md), which restores a degree block for a different target; and [Paley shared-edge winding](https://github.com/eliottcassidy2000/math/blob/35004d59718cf3c9f336648fe70f492e00a5cfb1/research/paley-seven-sparse-shared-edge-winding-bank-sharp-frontier.md), another example where using the actual local structure matters more than counting the slots. This is not the terminal weighted witness.
