# The antipodal one-extra test is a consecutive run in one Fermat-quotient class

Let p≥5 be prime and q_p(z)=(z^(p−1)−1)/p mod p for units z modulo p². Let L(u)=Σ u^j/j in F_p, with j=1,…,p−1, and a=L(−1)−1=−2q_p(2)−1. In the fixed antipodal-hole model, the [finite-log criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0987a39769f7beb72b771e629a4c14eb3ccd01b2/sources/project11-antipodal-one-extra-triple-root-and-prime-scan.md) accepts the extra packet at u iff L(u)=L(−u)=a and u is not 0,±1.

The same witness is exactly a run of **three consecutive units with the same prescribed Fermat quotient −a modulo p²**. The correspondence is bijective on signed centers: the center is the unique lift of u in that multiplicative coset. Reflection of the run interchanges u and −u. The single common quotient class, not just a symmetric average, matters.

## Proof and modular-table form

Write τ(x)=x^p mod p², taking x modulo p; τ is multiplicative and is the unique lift with quotient zero. The elementary binomial expansion and the finite-log identity give
```
τ(u)−τ(u−1) = 1−p L(u),
τ(u+1)−τ(u) = 1−p L(−u)               (mod p²).
```
For example the term τ(u) is u+pT(u) with T(u)=u q_p(u); for 1<u<p−1, L(u)=T(u−1)−T(u), and L(−u)=T(u)−T(u+1). The equalities also follow for any eligible choice of representative from τ depending only on the residue.

Set d=1−p a. Since q_p(d)=a, multiplication by d^(−1)=1+p a maps the quotient-zero class bijectively to quotient −a. The two finite-log conditions say exactly that the three τ-values have common step d. Dividing by d sends them to consecutive units with quotient −a. Conversely, take such a run, multiply all three by d, and use uniqueness of τ at each residue. Its common step d gives both finite-log equations. Uniqueness of the lift in a quotient class follows directly from q_p(x+kp)=q_p(x)−k/x mod p.

There is also an exact multiplicative-table view: put x=1/n mod p² for the center n. The condition becomes q_p(x)=a and q_p(1+x)=q_p(1−x)=0. Pooling the two reads to q_p(1−x²)=0 alone loses their difference. Over odd p, keeping both that product and the quotient (1+x)/(1−x) restores the two reads by addition and subtraction. This is a two-mark modular dictionary, not a transfer of any prime-run bound. The run is in a quotient fiber, not a run of primes, and it does not prove finiteness of the exceptional primes.

At p=107 the two runs in the standard interval [1,p²−1] are **3585,3586,3587** and **7862,7863,7864**, each of quotient **27** modulo 107. Their centers are negatives mod 11,449. The fixed support construction has 105 packets and no spare, hence 11,235 roots at all cluster depths, as in the [underlying antipodal criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b666532cbe8491a6b35ebc7f0b9638b58af92010/sources/project11-one-antipodal-hole-pair-no-spare-uniform-tail.md).

## Scan and exact replay

An independent smallest-prime-factor replay through 20,000 checks 10,582,203 eligible sign pairs across 2,260 primes. Exactly 2,158 pairs pass just one named charge; only the single pair at 107 passes both. Extending the same scan through 70,000 checks 114,434,807 sign pairs across 6,933 primes: 6,908 pairs pass just one of the two named charges, and **107 remains the only simultaneous hit**. The one-charge count does not furnish prime-density evidence without a model for the joint events.

The sieve precomputes the smallest prime factor, so every composite Fermat quotient is just one addition. The scan streams adjacent differences of T instead of forming a polynomial. It also counts ways in which only one of the two named charges vanishes.

```js
function scan(cap){
 if(cap>1e7) throw Error('integer safety');
 const spf=new Int32Array(cap+1),primes=[];
 for(let n=2;n<=cap;n++){
  if(!spf[n]){spf[n]=n;primes.push(n);}
  for(const f of primes){if(f>spf[n]||f*n>cap)break;spf[f*n]=f;}
 }
 const hits=[],zero=[];
 let pairs=0,marg=0,nprimes=0,unequal=0;
 for(const p of primes){
  if(p<5)continue;
  const M=p*p,q=new Int32Array(p+1);
  function mul(a,b){
   const x=a%p,y=b%p;
   return (x*y+p*((Math.floor(a/p)*y+Math.floor(b/p)*x)%p))%M;
  }
  nprimes++;
  for(let x=2;x<p;x++){
   const f=spf[x];
   if(f!==x){q[x]=(q[f]+q[x/f])%p;continue;}
   let r=1,z=x;
   for(let e=p-1;e>0;e>>=1){if(e&1)r=mul(r,z);if(e>1)z=mul(z,z);}
   if((r-1)%p)throw Error('Fermat');
   q[x]=(r-1)/p;
  }
  const norm=x=>((x%p)+p)%p,a=norm(-2*q[2]-1),n=(p-1)/2;
  if(!a)zero.push(p);
  for(let x=2;x<=n;x++){
   const f=norm((x-1)*q[x-1]-x*q[x]);
   const g=norm(x*q[x]-(x+1)*q[x+1]);
   const l=f===a,r=g===a;
   marg+=Number(l)+Number(r);unequal+=Number(l!==r);pairs++;
   if(l&&r)hits.push([p,x,a]);
  }
 }
 return {cap,hits,zero,nprimes,pairs,marg,unequal};
}
const c=scan(20000);
if(JSON.stringify(c.hits)!=='[[107,52,80]]'||String(c.zero)!=='11'||c.nprimes!==2260||c.pairs!==10582203||c.marg!==2160||c.unequal!==2158)throw Error(JSON.stringify(c));
function q107(x){const p=107n,m=p*p;let r=1n;for(let j=1n;j<p;j++)r=r*BigInt(x)%m;return (r-1n)/p;}
if(String([3584,3585,3586,3587,3588].map(q107))!=='54,27,27,27,52')throw Error('run 1');
if(String([7861,7862,7863,7864,7865].map(q107))!=='52,27,27,27,54')throw Error('run 2');
const wide=scan(70000);
if(JSON.stringify(wide.hits)!=='[[107,52,80]]'||String(wide.zero)!=='11'||wide.nprimes!==6933||wide.pairs!==114434807||wide.marg!==6910||wide.unequal!==6908)throw Error(JSON.stringify(wide));
console.log(c,wide);
```
