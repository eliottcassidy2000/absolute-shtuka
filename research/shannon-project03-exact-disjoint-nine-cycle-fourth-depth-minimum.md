# The fourth-depth disjoint rank-nine minimum

Following the independently confirmed [third-depth minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63b303aaec3666a28289b703d51666ac1c0c0310/research/shannon-project03-exact-disjoint-seven-cycle-third-depth-minimum.md), the same strategy now gives a sharp **fourth-depth** test in the rank-optimal disjoint nonblind model. Here q>=2, nine cycles, residual rank 9, h>=10, length E=4. The exact smallest prime is
[
P=76848453272142893668147220461
]
and the exact smallest physical nonpivot root count is 123974556480058. The single torsion channel is P^4.

## Sharp lower bound

The product bound is p^4<=prod(l_i)<=(B/9)^9, B<=min(m,n)-1. Put Q=(p-1)/(mn)>=qh>=20. Then p>(81Q)^9. Since P<1701^9, an improvement must have Q=20, forcing q=2,h=10 and no extra multiplier. Thus m,n are odd, coprime to 10 and each other. Assume m<n; p=20mn+1. Then m>20^4*9^9=61987278240000.

For a fixed m, the largest product of nine positive integer half-lengths is a^(9-r)(a+1)^r for a=floor((m-1)/9), r=(m-1) mod9. Enumerating m and n up to P leaves seven feasible smaller candidates, all composite by base-2 Fermat. The smallest possible B at P is 61987278240029, because the integer below it violates the continuous product bound.

## Exact attainment

m=61987278240031=373*125149*1327903; n=61987278240033=3*20662426080011; h=10. Set b=6887475573855. Eight rows b e_i-e_(i+1), and last row
(-453740008109, -53311271340, -615940397615, -72324952403, -289945234968, -392276409366, -954778589066, -2180001504725, 6887473649189).
The determinant equals P^4 and the first eight rows on the last eight columns have unit determinant. Positive budget of last row = 6887473649189, negative budget = 5012318367592; use the larger. B=8b+6887473649189=61987278240029<m. All nine blocks fit disjointly, with the usual CRT allocation including third-label blind fillers. Hence Smith (1,1,1,1,1,1,1,1,P^4) and the least physical count 2B. Root 2 has exact order P-1, as checked with full factorization.

## Exact replay

```js
const P=76848453272142893668147220461n,m=61987278240031n,n=61987278240033n,b=6887475573855n,c=[-453740008109n,-53311271340n,-615940397615n,-72324952403n,-289945234968n,-392276409366n,-954778589066n,-2180001504725n,6887473649189n];
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const pow=(a,b,m)=>{let x=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)x=x*a%m;return x};
const A=x=>{if(!x)throw Error("certificate")};
A(m===373n*125149n*1327903n&&n===3n*20662426080011n&&P===20n*m*n+1n);
A(gcd(m,n)===1n&&gcd(m,10n)===1n&&gcd(n,10n)===1n);
for(let f of [2n,3n,5n,373n,125149n,1327903n,20662426080011n]){
  for(let d=2n;d*d<=f;d+=(d===2n?1n:2n))A(f%d!==0n);
  A(gcd(pow(2n,(P-1n)/f,P)-1n,P)===1n);
}
A(pow(2n,P-1n,P)===1n); 
A(c.reduce((s,x,i)=>s+x*b**BigInt(i),0n)===P**4n);
let pos=c.filter(x=>x>0n).reduce((s,x)=>s+x,0n),neg=-c.filter(x=>x<0n).reduce((s,x)=>s+x,0n),B=8n*b+(pos>neg?pos:neg);
A(B===61987278240029n&&B<=m-1n&&(B-1n)**9n<9n**9n*P**4n);
A(P<1701n**9n);
let M0=20n**4n*9n**9n,count=0;
for(let u=M0+1n;20n*u*u+1n<P;u+=2n){
 if(gcd(u,10n)!==1n)continue;
 for(let v=u+2n;20n*u*v+1n<P;v+=2n){
   if(gcd(v,10n)!==1n||gcd(u,v)!==1n)continue;
   let p=20n*u*v+1n,a=(u-1n)/9n,r=(u-1n)%9n;
   if(a**(9n-r)*(a+1n)**r<p**4n)break;
   A(pow(2n,p-1n,p)!==1n);count++;
 }
}
A(count===7);
```

The gap above the continuous lower bound 1620^9 has relative size 1.03247e-12. The root bank is symbolic, not enumerated.

Three archive connections: [marked affine Coxeter vertex periods](https://github.com/eliottcassidy2000/math/commit/4ae998b6dcaafe081d56cbaf3bd011bbd7890e0b) motivates distinguishing full primitive-root order from the torsion rank; [Carmichael two-grade interface](https://github.com/eliottcassidy2000/math/commit/5f08e7738e94fc99002f2c43cf88179180bc62ee) highlights separate magnitude and arithmetic-grade budgets; [named exterior changes in a Latin parity trade](https://github.com/eliottcassidy2000/math/commit/c4374798d6e888f131d75117a86a1f38750c2df8) suggests treating the cycle labels as actual resource sites rather than a rank-only count. These are conceptual transfers.

This remains a disjoint local model. [Euclid's tetrahedral planar-dual overlap](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) shows why it is not a global root or prime minimum.
