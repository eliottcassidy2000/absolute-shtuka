# A sharp two-degree gap for monic tube gluing, with any real signature

The [exact scalar trie](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbd774261d2ea942db2f90d49175b090d5dbfffc/sources/project04-clustered-rational-tubes-exact-trie-integer-program.md) and the [one-gap degree sweep](https://github.com/eliottcassidy2000/absolute-shtuka/blob/64476f45781bbba48fcc8a94a0477ab9d9bc7fea/sources/project04-exact-tube-trie-one-gap-linear-height.md) give the local exact degree spectrum. Here the condition is monic **and integral**, so the earlier [fraction-field unit padding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4f9fba7872d0756d5ee4d05e02fdc6eb73332410/sources/project04-exact-clustered-smith-padding-over-fraction-field.md) is unavailable. The atlas's [modular return versus actual transport](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/actual-transport-versus-modular-return.md) is relevant here: the same integer polynomial must pass all named reads, but finitely many named reads do not control unmarked places.

## Exact global criterion and archimedean freedom

For each of finitely many rational primes p, prescribe a finite vector of exact Gauss tube values at integral centers and positive depths. Assume its local monic spectrum is nonempty, with minimum d_p. A common monic polynomial in Z[T] of degree N exists exactly when N belongs to every local spectrum. Indeed, choose one degree-N monic polynomial over each Z_p. Preserving its coefficients modulo p^(1+max H_i) preserves each exact value H_i: integral tube substitution cannot lower the valuation of the coefficient errors. Use coefficientwise CRT; the leading coefficient is already one. Conversely, restrict any common polynomial to Z_p.

At any feasible N the polynomial may be chosen with **any admissible number of real roots**, and with splitting group S_N for N≥2. For N≥3 reserve three additional primes larger than N, imposing squarefree factor patterns (N), (N−1,1), (2,1,…,1), respectively. For N=2 an irreducible reduction suffices. The factorization-to-cycle statement is [Dedekind's theorem](https://kconrad.math.uconn.edu/blurbs/gradnumthy/galois-Q-factor-mod-p.pdf). Irreducibility gives transitivity, the (N−1)-cycle makes one point stabilizer transitive on the other points, and conjugating a transposition in this doubly transitive group gives all transpositions. All these extra conditions are still CRT conditions. To obtain the real signature choose a monic real polynomial with distinct roots in that signature, with coefficients a_j. Take the coefficient of T^j in its prescribed congruence class nearest a_j R^(N−j). After scaling T=R X and dividing by R^N, the monic polynomials converge to the chosen real polynomial as R→∞. Disjoint small disks about its simple roots preserve their multiplicities; real-root disks have one real root by conjugation. Thus the signature costs no extra degree. This is not a height bound or an all-place descent theorem.

## The +2 loss is sharp, with nonzero demands at both primes

At a prime p, mark the depth-two tubes at all centers 0,…,p²−1. Prescribe the values of T^d, d≥1: 2d at 0, d at the other multiples of p, and zero elsewhere. The exact monic degree spectrum is {d}∪{d+2,d+3,…}. The upper constructions are T^d multiplied by a monic lift of an irreducible polynomial over F_p of the required added degree at least two. Such a factor is invisible on all integral tubes.

For the lower statement work in an algebraic closure. For an integral root α define h_a=min(2,v_p(a−α)). Each root satisfies h_0≤2h_p. If 0<v_p(α)≤1 the inequality is strict: at depths below one the two values coincide, and at depth one h_p≥1. At v_p(α)>1 equality holds only at v_p(α)≥2. The specified totals attain equality, forcing every root contributing to h_0 to lie in the depth-two disk at zero, and there must be exactly d such roots. Every other root has zero contribution on the entire marked menu. With one remaining root, that root would lie in Q_p because the main disk is Galois stable, counting multiplicities; it is integral, hence its residue appears among the marked centers, a contradiction. This proves the missing degree d+1, not just failure of one chosen padding operation.

Now use exponent d=D−1 at p=2 and d=D at p=3 for any D≥2. The local minima are D−1 and D; p=2 forbids D, p=3 forbids D+1. The first common degree is **D+2**, and all higher degrees also work. For D=2 the script below gives three degree-four S4 examples with 0, 2, and 4 real roots and those same 2-adic and 3-adic profiles. The auxiliary reductions are T⁴+2 mod 5, T(T³+2) mod 7, and T(T−1)(T²+1) mod 11. The first has neither a linear root nor a quadratic pair (a pair must have opposite linear coefficients and either equal constants or opposite constants); the other irreducible factors follow from the cube and square residue lists.

## Exact coefficient and tube replay

```js
const m=(a,p)=>(a%p+p)%p;
const specs=[[8n,[0n,1n,1n,0n]],[243n,[0n,0n,1n,0n]],[5n,[2n,0n,0n,0n]],[7n,[0n,2n,0n,0n]],[11n,[0n,-1n,1n,-1n]]];
let M=1n,C=[0n,0n,0n,0n];
for(const [p,g] of specs){
 C=C.map((c,i)=>{let a=0n;while(m(c+a*M-g[i],p))a++;return c+a*M;});M*=p;
}
const R=10n*M,Cbin=(n,k)=>[[1n],[1n,1n],[1n,2n,1n],[1n,3n,3n,1n],[1n,4n,6n,4n,1n]][n][k];
function tube(F,a,t,p){let h=Infinity;for(let k=0;k<5;k++){let x=0n;for(let j=k;j<5;j++)x+=Cbin(j,k)*F[j]*a**BigInt(j-k);
 if(x){let s=k*t;while(x%p===0n){x/=p;s++;}h=Math.min(h,s);}}return h;}
const polynomials=[];
for(const [r,F0] of [[0,[1,0,0,0]],[2,[-4,0,3,0]],[4,[9,0,-10,0]]]){
 let F=F0.map((b,j)=>{let a=BigInt(b)*R**BigInt(4-j);return a+m(C[j]-a+M/2n,M)-M/2n;}).concat(1n);
 for(const [p,g] of specs)if(g.some((b,j)=>m(F[j]-b,p)))throw Error('CRT');
 const A=[0,1,2,3].map(a=>tube(F,BigInt(a),2,2n));
 const B=[0,1,2,3,4,5,6,7,8].map(a=>tube(F,BigInt(a),2,3n));
 if(A.join()!=='2,0,1,0'||B.join()!=='4,0,0,2,0,0,2,0,0')throw Error('tube');
 const val=x=>F.reduce((s,a,j)=>s+a*x**BigInt(j),0n);
 if(r===4&&[-4,-2,0,2,4].some((b,j)=>(val(BigInt(b)*R)>0n)!==(j%2===0)))throw Error('real brackets');
 if(r===2&&!(F[0]<0n&&96n*F[2]>36n*F[3]**2n))throw Error('strict convexity');
 if(r===0&&F0.some((b,j)=>10n*BigInt(j===0?4:4)*(F[j]-BigInt(b)*R**BigInt(4-j))**2n>R**BigInt(8-2*j)))throw Error('normalized error bound');
 polynomials.push(F.map(String));
}
console.log(polynomials);
```
