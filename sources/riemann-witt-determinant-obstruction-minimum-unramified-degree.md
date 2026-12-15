# The exact unramified degree that clears a Witt-frame determinant obstruction

Continue the [projective Witt descent and rank-two determinant obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b57830d03e4d3fa56d7a1f17a40a9c9b1319aab7/sources/witt-projective-overlap-norm-and-special-linear-obstruction.md). Let R0=W(F_q), R=W(F_(q^h)), and let τ be q-power Witt Frobenius. Fix a marked circular clock T=Aτ with A in SL_n(R) and T^h=λI. Thus λ lies in μ_n(R0), the n-th roots of unity. “Extension of degree D” here means replacing R by W(F_(q^(hD))) while holding R0 and the q-Frobenius generator fixed. It does not mean replacing the prescribed clock by a different one, nor holding a prescribed full frame literally fixed.

**Transfer criterion.** There is a determinant-one projective frame over R iff λ is in N_(R/R0) μ_n(R). The class in μ_n(R0)/N μ_n(R), up to choice of inversion convention, measures the determinant obstruction among clocks having an SL_n representative. Every such torsion-norm class is attained.

Indeed an SL frame B would give Aτ(B)=a B for a scalar a with a^n=1; iterating gives N(a)=λ. Conversely such an a makes a^(-1)T an exact determinant-one semilinear action. [Finite étale descent](https://stacks.math.columbia.edu/tag/0D1V) gives a fixed basis, whose determinant is now fixed by τ and can be corrected in one column. Conversely, to realize a prescribed λ, take any unit a with N(a)=λ and solve d/τ(d)=a^(-n) by unit Hilbert 90 (a^(-n) has norm one). Then B=diag(d,1,…,1) and A=a B τ(B)^(-1) give det(A)=1 and T^h=λI. Unramified unit norm is onto, as in the source proof.

## The extension degree can exceed the order of the obstruction class

For a prime ℓ dividing the order of λ let λ_ℓ be its primary part. Call that part bad if it is not a norm of an n-th root of unity over the original R/R0. The exact degrees which clear the obstruction are the multiples of
```
product_(bad ℓ) order(λ_ℓ).
```
In particular one must kill the **whole primary part that was bad**, not merely its class modulo the original norm image.

For ℓ≠p, put b=v_ℓ(n), c=v_ℓ(q−1), and S_h=(q^h−1)/(q−1). Teichmüller roots form a cyclic group and their norm is the S_h power, so the ℓ-exponent of the norm-image order is
```
j(h) = min(c, max(0,b − v_ℓ(S_h))).
```
Write a=v_ℓ(order λ) and r=v_ℓ(D). At extension degree D the marked scalar becomes λ^D, with exponent max(0,a−r), and the available norm-image exponent is j(hD). If a component is already good, its D-th power stays good: the same root of unity from R, viewed in the larger ring, has norm equal to the D-th power of its former norm. If the component was bad, a≤c implies a>b−v_ℓ(S_h). For odd ℓ, or ℓ=2 and q≡1 mod 4, the lifting-the-exponent identity gives v_ℓ(S_(hD))=v_ℓ(S_h)+r. The same equality holds when ℓ=2, q≡3 mod 4 and h is even. If q≡3 mod 4 and h is odd then S_h is odd and a≤min(c,b), so there was no bad 2-part in the first place. In the bad case subtracting r therefore lowers both the required order and its available norm ceiling by the same amount until λ's component entirely vanishes: it cannot become good with r<a.

For ℓ=p there are no nontrivial p-primary roots of unity in an unramified p-adic ring for odd p. At p=2 the only primary roots are ±1; norm of −1 is (−1)^h. A bad sign exists exactly when n and h are even and λ has primary sign −1. Its obstruction persists for odd D and disappears for even D, in agreement with the formula. These root statements follow also from the valuations of a primitive p-th root minus one (1/(p−1)) and a primitive fourth root minus one (1/2).

## Small sharp example

Take q=5, h=2, n=4 and λ a primitive fourth root. Initially μ_4(R) has norm image {±1}, so the obstruction class has order **two**. An extension of degree two changes the scalar to −1, but now S_4=156 is divisible by four and the norm image on fourth roots is trivial. A determinant-one frame still does not exist. The first successful degree is **four**. If the intended meaning of base change instead fixes the old order-two automorphism and changes its coefficient fixed ring, this calculation does not apply; the longer clock was marked explicitly.

The residue arithmetic formula was checked against the direct cyclic norm criterion in 59,800 small cases. This is a local marked obstruction and does not turn independent projective actions into an absolute-shtuka carrier or a statement about the pinned Lean completion.

```js
function verify(){
const gcd=(a,b)=>b?gcd(b,a%b):a;
function ordImage(q,h,n){const top=q**BigInt(h)-1n,d=gcd(top,n);return d/gcd(d,top/(q-1n));}
function extend(q,h,n,m){
 const I=ordImage(q,h,n);let x=m,y=1n;
 for(let p=2n;p<=x;p++)if(x%p===0n){let s=1n;while(x%p===0n){s*=p;x/=p;}if(I%s!==0n)y*=s;}
 return y;
}
let count=0;
for(const q of [3n,5n,7n,9n,11n,13n,17n,25n,4n,8n,16n])
for(let n=2n;n<=16n;n++)for(let h=1;h<=10;h++)for(let m=1n;m<=gcd(q-1n,n);m++)if(gcd(q-1n,n)%m===0n)
for(let D=1n;D<=20n;D++){
 const predicted=D%extend(q,h,n,m)===0n;
 const actual=ordImage(q,h*Number(D),n)%(m/gcd(m,D))===0n;
 if(predicted!==actual)throw Error([q,n,h,m,D]);count++;
}
return count;
}
console.log(verify());
```
