# Two wild comparisons kill all higher output torsion for p≥5

The [first residue comparison](https://github.com/eliottcassidy2000/math/blob/7daa1135ece3488c14f5f09b28f9882d4df9d4a6/research/hardy-project03-ternary-pooled-wild-comparison.md) shows that for p≥5 independent pooling never fills the missing first-layer directions. But two suitable comparisons remove *every obstruction above that layer*. Their sum is exactly the full integral preimage of the common residue image.

Use Hardy's normalized matrix A_(d,e)=U_(d,e) diag(j) with marked input/output labels j=1,…,n=N−1. Let d,e∈pZ_p, p≥5. Modulo p² its diagonal-corrected matrix has only one off-diagonal:

    U(j,j)=1,
    U(j+1,j)= (d+e)(3j+1)/12,
    U(i,j)=0 for i>j+1.

Write f_d=(exp(dZ)−1)/d and λ=(d−e)/2. On column j the generating series for U is

    (f_d−f_e)/(λZ²) · (f_e/Z)^(j−1)
       · sum_(k=1)^j [binom(j,k)/j] ((f_d−f_e)/f_e)^(k−1).

The three factors modulo p² are 1+(d+e)Z/3, 1+(j−1)eZ/2, and 1+(j−1)λZ/2, respectively. Indeed scalar degrees n≥4 in the first factor have valuation at least n−2−v_p(n!)≥2; degrees n≥3 in f_e/Z have the analogous bound n−1−v_p(n!)≥2. In the sum, terms k≥3 contribute at least k−1−v_p(k)≥2. The linear coefficient is (d+e)(3j+1)/12.

## Integral pooled image and the sharp distinction

For p≥5 put V=span of residue output directions j not divisible by p. Every normalized comparison reduces to V. If two sums d+e differ modulo p², then their unit-corrected live columns differ by p times a vector with a nonzero next-grade mark whenever j≡−1 mod p: the coefficient after dividing p is a unit times (−2)/12. Take the live columns of one bank and the differences of normalized live columns at j=pi−1. Each normalization divides out only the unit j. After dividing those differences by p, these vectors give an invertible basis modulo p. So the resulting pooled module has index p^floor(n/p). It is contained in the preimage of V, which has the same index, and hence is exactly that preimage.

In particular use common reference p² and strides p,2p. The pooled normalized quotient is (Z/p)^floor(n/p), while a shared-input stack retains the original exponents v_p(j). At p=5, N=26, each individual nonzero list is (1,1,1,1,2), while pooling gives (1,1,1,1,1). If all sums in a family agree modulo p², its pooled image modulo p² equals one bank's image there, so it cannot erase any second-layer defect. The named difference of sums exactly decides whether pooling can improve at the second layer.

This only compares marked local jets at one prime; there is no cross-prime gluing here.

```js
function verify(){
const K=81,F=[1n],S=Array.from({length:K+1},()=>Array(K+1).fill(0n));S[0][0]=1n;
for(let n=1;n<=K;n++){F[n]=F[n-1]*BigInt(n);for(let j=1;j<=n;j++)S[n][j]=S[n-1][j-1]+BigInt(j)*S[n-1][j];}
const mod=(x,m)=>(x%m+m)%m;
function reduce(a,b,p){if(!a)return 0n;while(b%p===0n){if(a%p)throw Error("not integral");a/=p;b/=p;}const m=p*p;let x=0n;while(mod(b*x-a,m))x++;return x;}
let cases=0;
for(let p of [5n,7n,11n])for(let n=2;n<=K;n++)for(let j=1;j<n;j++){
 for(const [d,e] of [[p,p*p],[2n*p,p*p],[3n*p,2n*p],[p,-p]]){
 const v=reduce(2n*F[j]*S[n][j]*(d**BigInt(n-j)-e**BigInt(n-j)),F[n]*(d-e)*BigInt(j),p);
 const w=n-j===1?1n:n-j===2?reduce((d+e)*BigInt(3*j+1),12n,p):0n;
 if(v!==w)throw Error([p,n,j,d,e,v,w]);cases++;
 }
}
return cases;
}
if(verify()!==38880)throw Error("coefficient count");
```
