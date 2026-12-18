# Sharp Gram bounds for congruence-marked smooth grids

The [private Fourier band estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/62dcc28669089fbd2feee3ea4cc30382ca66f804/sources/cauchy-project-zeros-primitive-frequency-nonnested-rounding-gram.md) gives (1/75) for arbitrary marks on grids supported on primes 3 and 5. If the effective break marks are restricted to quarter steps (independently on each width), the sharp uniform lower bound improves to **1/3**, while the sharp upper bound remains **3**. It holds for arbitrary finite banks, not just ladders or divisor-closed boxes.

More generally, fix a mark denominator k≥2 and a finite prime set P such that every p∈P is congruent to ±1 mod k. Choose any finite set of distinct P-smooth widths n. Allow each break mark, apart from a common translation, to be b_n=t_n n/k with a freely chosen integer t_n. Write A for the aligned variance-one Gram matrix, and G for any such marked Gram. Then
```
lambda_min(A) I <= G <= lambda_max(A) I
product_p (p−1)/(p+1) <= spectrum(G) <= product_p (p+1)/(p−1).
```
Both constants in the last line are optimal in this class (take growing aligned divisor boxes). In particular the spectral condition number is at most nine for 3-and-5 smooth widths with quarter marks, and nine is sharp as a supremum. It is the ratio of extreme eigenvalues of one box, not just a ratio of two unrelated optimizers.

## Why the two-grid phase is a genuine common clock here

Use the [Bernoulli covariance for a shared shift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md). For g=gcd(n,m), the entry is
```
G_nm = [g²/(nm)] K((b_n−b_m)/g),     K(x)=6 B2({x}).
```
In particular A_nm=g²/(nm). Choose a multiplicative sign chi on the prime support with p≡chi(p) mod k (for k=2 take +1). Now n/g≡chi(n)chi(g) mod k. By evenness of the periodic Bernoulli function,
```
K((b_n−b_m)/g) = K((chi(n)t_n−chi(m)t_m)/k).
```
The right side is a single global circular clock, not a collection of pair-dependent rephasings. As K has nonnegative Fourier coefficients, the matrix G is a convex average of unitary diagonal conjugates of A. Explicitly use diagonal entries exp(2π i ell chi(n)t_n/k), and weights 3/(π² ell²) for ell in the nonzero integers; the weights add to one. Each summand has the same Rayleigh bounds, so their average does too. It follows also that the marked eigenvalues are majorized by the aligned eigenvalues (sum the largest j Rayleigh quotients), and the normalized Gram determinant cannot decrease (concavity of log determinant). This is not a general assertion for unrestricted offsets; it relies on the same chi being valid for all pairs.

## Sharp aligned bounds

Map n to its exponent vector x in the primes P. Then A is a compression of the convolution on the full integer exponent lattice with kernel
```
a(x−y) = product_p p^(−|x_p−y_p|).
```
The Fourier symbol is the product of the geometric-series symbols
`(1−p^(-2))/(1−2p^(-1)cos(theta)+p^(-2))`. Its minimum and maximum are respectively at all pi and all zero. Rayleigh quotients of finite exponent boxes with constant or alternating signs tend to the two endpoints, by absolute summability of the kernel. Since aligned marks are among the allowed marks, these are the sharp uniform constants.

## Integer phase replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,q)=>(x%q+q)%q;
const Q=[[4,[1,3,5,9,15,25,27,45,75,125]],[6,[1,5,7,25,35,49,125,175,245,343]],[8,[1,7,17,49,119,289,343,833]]];
let n=0;
for(const [k,W] of Q)for(let s=0;s<128;s++)for(let i=0;i<W.length;i++)for(let j=0;j<W.length;j++){
 const a=W[i],b=W[j],g=gcd(a,b),t=(s*37+i*11+s*i)%k,u=(s*37+j*11+s*j)%k;
 const lhs=mod(t*(a/g)-u*(b/g),k),chi=a=>a%k===1?1:-1;
 const rhs=mod(chi(a)*t-chi(b)*u,k);
 const B=x=>6*x*x-6*k*x+k*k;
 if(B(lhs)!==B(rhs))throw Error([k,a,b,lhs,rhs]);n++;
}
if(n!==33792)throw Error("coverage");
```

This makes an explicit arithmetic restriction on which marks may be supplied by the chart. It uses the same-object covariance model without assuming that the source's comparisons across primes actually share a shift or a law.
