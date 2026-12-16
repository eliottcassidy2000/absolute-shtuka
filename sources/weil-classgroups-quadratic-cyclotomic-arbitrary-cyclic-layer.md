# The full quadratic cyclotomic interface at arbitrary cyclic-layer degree

Let K have characteristic zero, F=K(μ_n) be quadratic with nontrivial action τ:ζ_n↦ζ_n^a, and let L/F be cyclic of degree d≥2 dividing n, with L=F(θ), θ^d=u in F*. Count K*/K*^n classes whose chosen n-th root generates this **embedded** L over K. The [degree-two norm gate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4f8302b7ed5a9e6bf0c59e886887775c8c389fef) is the special case d=2. The [general composite-intersection formula](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5db81e78606edaac140fd165ed9f4e5e9c9ad91b) reduces to the following explicit count in this quadratic chart.

Define A=ker(1+τ) on μ_n, B=(τ−1)μ_n, T=A∩μ_(n/d). Set D=|A|=gcd(n,a+1), c=|B|=n/gcd(n,a−1), and h=D/c. For ρ∈T, choose t_ρ such that τ(t_ρ)/t_ρ=ρ (Hilbert 90), and read its class in F*/(K* F*^d). This map has kernel **A^d** and image of size at most **two**, so there is at most one nontrivial class to test. The exact answer is:

- if [u] misses the image, **zero**;
- if [u] is the nontrivial image class, **φ(d)h**;
- if [u] is trivial (u lies in K*F*^d), **φ(d)(h−gcd(D,d)/c)** when c divides d, and **φ(d)h** otherwise.

The last subtraction is a generation tax, not an absence of the preliminary class.

## Proof

Over F, any generating root α of a base n-th power must have a primitive degree-d character. Thus α=b θ^j with b∈F*, 1≤j<d and gcd(j,d)=1. It has α^d in F and α^n in K iff ρ=τ(α^d)/α^d belongs to T. A class in F*/(K* F*^d) of the form [t_ρ] is exactly the preliminary menu, and a root exists in the j layer iff [u]^j is in this image. Since this quotient is killed by d, multiplication by j is invertible and this is equivalent to testing [u]. The map's kernel is A^d: if t=k b^d then (τ(b)/b)^d=ρ and τ(b)/b lies in A; conversely solve a character in A by Hilbert 90 and take the d-th power. This also proves the map is independent of the representative t.

At any odd prime power part of n, the involution exponent is either +1 or −1, so the local contribution to T/A^d is trivial. On the 2-part 2^e, A has order 2^r with r one of 1,e−1,e when e≥1 (discard inapplicable values for e=1,2); if there is no 2-part there is nothing to check. If 2^j exactly divides d, the orders of T and A^d on this part are 2^min(r,e−j) and 2^max(0,r−j). Their ratio is at most two. The possible nontrivial bit is therefore dyadic, but the generation subtraction uses the whole group B.

Inside a given j layer, choose one preliminary root α₀. Ratios between its candidates are elements b∈F* with b^n∈K, corresponding to A by Hilbert 90. Equal radicand classes quotient by K* μ_n, which is B on the character side. Distinct j layers cannot give the same class because a root-of-unity multiple of a base-field element has trivial character under Gal(L/F). In any one coset, a character χ yields an exact generator iff ρ₀ χ^d≠1, where ρ₀=τ(α₀^d)/α₀^d: this is precisely when α^d generates F over K. If the preliminary class is nontrivial, the failure equation has no solution. In the trivial case take α₀ so that α₀^d belongs to K; the failed characters then form the subgroup A[d] of order gcd(D,d). An entire coset fails iff it is contained in this subgroup; there are |A[d]|/c such cosets when B is contained in A[d] (equivalently c|d), and none otherwise. This gives the formula in every layer.

## An odd-exponent example

For n=15 let F=Q(ζ_15), L=F(∛2), d=3. The element 2 is not a cube in F, since its valuations at primes over 2 are one, and L/F is a cyclic cubic layer. For K the fixed field of a=11, which inverts cubic roots and fixes fifth roots, we have D=c=3. The base class of u=2 is trivial in the quotient above, and the exact fiber is empty. In contrast for a=14 (inversion of both parts), D=c=15 and the fiber has exactly **two** classes. In this case multiplying ∛2 or its square by ζ_15 gives an n-th-power generator for each of the two j layers. Both cases have the same trivial preliminary bit; the marked intersection test is essential.

The replay checks the finite group arithmetic for even and odd n. The comparison with [Artin intermediate-field coatom costs](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5ad715fc49a3e589da76956ea32d28c148fe337c) and [marked rational donor gluing](https://github.com/eliottcassidy2000/absolute-shtuka/commit/dd72299395a6e2f6cc7f0cf0b7a8ff7505139c00) is about retaining the generator test beyond a local compatibility quotient. This is not a bound for arbitrary cyclotomic intersection degree or a global descent theorem.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let count=0;
for(let n=3;n<=180;n++)for(let a=2;a<n;a++)if(gcd(a,n)===1&&a*a%n===1){
 const D=gcd(n,a+1),c=n/gcd(n,a-1),h=D/c;
 const A=Array.from({length:n},(_,i)=>i).filter(i=>i*(a+1)%n===0);
 for(let d=2;d<=n;d++)if(n%d===0){
  const T=A.filter(x=>x%d===0),M=[...new Set(A.map(x=>d*x%n))],p=T.length/M.length;
  if(p!==1&&p!==2)throw Error(['size',n,a,d,p]);
  for(const ρ of T)for(let j=1;j<d;j++)if(gcd(j,d)===1){
   const got=new Set(A.filter(x=>(j*ρ+d*x)%n!==0).map(x=>x%(n/c))).size;
   const expected=h-(M.includes(ρ)&&d%c===0?gcd(d,D)/c:0);
   if(got!==expected)throw Error([n,a,d,ρ,j,got,expected]);
   count++;
  }
 }
}
if(count<1000)throw Error(count);

```
