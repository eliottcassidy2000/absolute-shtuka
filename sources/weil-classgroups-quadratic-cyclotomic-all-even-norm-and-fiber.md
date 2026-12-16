# Quadratic cyclotomic radical fibers for every even exponent and every involution

The [inversion theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e4ea15d1442db1c1a82332b12a9f96c5bf9c43c8) and the [three dyadic quadratic actions](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c3bada22884503b214ec3f1e976de343e4fee93e) are cases of one formula. The odd part may change generation even when the norm test is unchanged.

Let n=2m, F=K(ζ_n) be quadratic in characteristic zero, and let the nonidentity automorphism τ act by ζ_n↦ζ_n^a. Let E=F(√u) be quadratic over F. Write
```
d = gcd(n,a+1),   c = n/gcd(n,a−1),   q = d/c.
```
Here c≥2 and q is either 1 or 2. In the formulas below a radicand class is in K*/K*^n and must generate the **embedded** E, not just a proper subfield.

- If d does not divide m, **only square norms can pass**.
- If d divides m, the norm must be square or lie in **one distinguished nonsquare class**. To compute that class, take a generator ρ of the subgroup of μ_m on which τ acts by inversion. Choose t with τ(t)=ρ t. If ρ≠−1 take t=1+ρ⁻¹; if ρ=−1 take any nonzero anti-invariant t. The distinguished norm class is [N(t)].
- For an allowed nonsquare norm the exact number of radicand classes is **q**.
- For square norm the exact number is **q−1 when c=2, and q otherwise**. In particular a norm can pass the preliminary norm gate yet yield no generating class. Any other norm yields zero.

## Proof

Every generator α whose n-th power lies in K changes sign under E/F, since that involution fixes μ_n and a fixed α could not generate E. Thus α=b√u and t=α²∈F. Its n-th power condition is t^m∈K; its exact generation condition is t∉K, because if t belongs to K, α has degree at most two, while otherwise K(t)=F and α generates E.

Let A=ker(1+τ) on μ_n, B=(τ−1)μ_n, and T=A∩μ_m, using multiplicative notation for the group maps. Their sizes are d,c,gcd(d,m). Every ρ∈T is τ(t)/t for some t∈F*, by Hilbert 90. The square class of N(t) depends only on ρ and is a homomorphism η:T→K*/K*². This is the desired preliminary norm test: two elements of F with the same norm square class differ by an element of K* times a square in F. Indeed if N(w)=k², write w/k=v/τ(v); then w=(k/N(v))v². Consequently a permitted norm supplies t in the F-square class of u, and the kernel of η is exactly A², the group of squares of elements of A. One inclusion follows from taking a Hilbert-90 solution then squaring it. Conversely, a square norm implies t=k' v², so τ(v)/v is an n-th root of unity in A and its square is ρ. The ratio |T|/|A²| is two if d|m and one otherwise. This proves the norm list and the stated formula for its representative.

Given any root α₀ provided by that preliminary test, even if it does not generate, every other root in E−F is α₀ b with b∈F and τ(b)/b∈A. Two choices give the same K-radicand class exactly when their ratio belongs to K* μ_n, so classes are cosets of B in A by Hilbert 90. Such a coset qualifies if some character χ in it has ρ₀ χ²≠1, where ρ₀=τ(α₀²)/α₀². For the allowed nonsquare norm, ρ₀ is outside A² so all cosets qualify. For square norm choose α₀²∈K in the square class of u. Then the only failing characters are ±1. If c>2 no entire coset fails; if c=2 the two failing characters are exactly the identity coset and it must be discarded. To see q≤2, odd prime powers of n divide at most one of a−1 and a+1, and on the 2-part the sum of their truncated valuations exceeds the exponent by at most one.

## An odd-factor effect at n=24

Take F=Q(ζ_24), L=F(√5), and compare the two fixed fields K_13 and K_5 for the actions a=13 and a=5. The element 5 is not a square in F because 5 is unramified in F and ramifies in Q(√5). Both actions act as ζ_8↦−ζ_8 on the dyadic part, and the defining norm of u=5 is square in both fixed fields. But a=13 fixes the cubic roots of unity and gives c=2,q=1, hence **zero** generating classes. Action a=5 inverts the cubic roots and gives c=6,q=1, hence **one** generating class. In the latter example α=ζ_24^4√5 already works: α²/5=ζ_24^8 generates the quadratic cyclotomic layer over K_5. Thus the dyadic norm behavior alone does not determine whether the chosen root still generates.

The finite replay checks the character and coset counts, not algebraic field constructions. This is a special case of the [marked composite intersection calculation](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5db81e78606edaac140fd165ed9f4e5e9c9ad91b). The [cyclotomic coatom ranks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5ad715fc49a3e589da76956ea32d28c148fe337c) and [donor bad-reduction lanes](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5011d5b826cf84841374e0adc23d275a4f0f08ba) make parallel distinctions between a nominal local character and what actually survives the comparison. No global shtuka descent or discriminant bound follows.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let checks=0;
for(let n=4;n<=320;n+=2)for(let a=2;a<n;a++)if(gcd(a,n)===1&&a*a%n===1){
 const m=n/2,d=gcd(n,a+1),c=n/gcd(n,a-1),q=d/c;
 const A=Array.from({length:n},(_,i)=>i).filter(i=>(a+1)*i%n===0);
 const E=[...new Set(A.map(i=>2*i%n))];
 const C=[...new Set(Array.from({length:n},(_,i)=>(a-1)*i%n))];
 const T=A.filter(i=>i%2===0);
 if(A.length!==d||C.length!==c||q>2||T.length/E.length!==(m%d===0?2:1))throw Error('subgroups');
 for(const x of T){
  const count=new Set(A.filter(b=>(x+2*b)%n!==0).map(b=>b%(n/c))).size;
  if(count!==q-Number(E.includes(x)&&c===2))throw Error([n,a,x,count]);
  checks++;
 }
}
if(checks<1000)throw Error(checks);

```
