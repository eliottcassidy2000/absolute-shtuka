# Exact signed suffix-window minimizer and a smaller rank-seven fixture

The [rank-one theta suffix compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47d19aa47b32ec3826bd8832b4ec32bbe660097c/research/erdos-project03-shared-hub-rank-seven-crt-suffix-range-compiler.md) gives the correct physical cost of a fixed suffix lift. Here we minimize over *all* signed lifts of a fixed pairwise coprime length bank, then give a smaller depth-three witness. The method is exact and does not enumerate the exponential signed digit tree.

## Window decision theorem

Let l_i be positive pairwise coprime integers, D=product l_i, N the desired positive determinant. Choose residues 0<=rho_i<l_i by rho_i(D/l_i)=N mod l_i. Write s_i=rho_i+l_i k_i, so the exact determinant equation reduces to
```
sum k_i = K = (N-D-sum rho_i D/l_i)/D, an integer.
```
The final path cost is the range of {0,s_0,...,s_(r-1)}. For integer budget L, place all suffixes in [a,a+L], with integer -L<=a<=0. Define
```
u_i(a)=ceil((a-rho_i)/l_i),   v_i(a)=floor((a+L-rho_i)/l_i).
```
A window is feasible iff each u_i<=v_i and sum u_i<=K<=sum v_i. Necessity is immediate; sufficiency uses that any sum between the endpoints of a product of integer intervals occurs (allocate unit increases greedily). This keeps the exact terminal multiple of D.

There is no need to scan all the L+1 starts. The vectors u,v are constant on integer blocks. Their change points are respectively a=rho_i+1 mod l_i and a=rho_i-L mod l_i. Check -L, 0, and all such congruence points in [-L,0]. This is O(r+sum_i(L/l_i)) windows; evaluation and reconstruction O(r) per window. Feasibility is monotone in L, so doubling plus binary search finds the exact least L. Here complexity is arithmetic operations, not bit complexity. In the near-balanced regime L=O(min l_i) the number of windows is O(r), independent of the physical scale of billions of roots. Sort the pairs by descending s to construct the actual last path differences.

This differs from just solving a nonnegative suffix problem. For l=(2,3,7) and N=113, rho=(1,1,6), K=0. Nonnegative suffixes force L=6, but s=(3,1,-1) has L=4; L=3 fails the window test. This is a determinant-bank example only, not a prime-field clock realization at p=113.

## Improved rank-seven certificate

Use q=2,h=8,m=1150000051,n=1150000063,p=21160002097600051409=1+16mn. Both shore counts are prime, and 3 has full multiplicative order p-1 (certificate below). In a bounded search over pairwise coprime lengths near the balanced envelope, the length/suffix bank below was obtained. The exact signed window algorithm certifies its minimum last path half-length:
```
l=(137266787,137292163,137294692,137275295,137293609,137278879,137292201)
s=(172555487,183316070,186014473,175519072,187902531,184528671,188063624)
L=188063624, B=1149057250, K=7.
```
After sorting, all final path differences are nonnegative and sum to L. The determinant is p³ exactly, and the invertible-chain rank-one perturbation proves residue nullity one, hence Smith (1,1,1,1,1,1,p³). The 2B=2,298,114,500 nonpivot roots improve the previous 2,389,969,060 example, at a smaller prime. Both nonblind shore capacities fit (B-6, B). CRT labels are represented symbolically, with every edge having a distinct first/second pair. This is an improved upper bound, not an exhaustive search over lengths or primes.

## Replay

```js
const mod=(a,m)=>(a%m+m)%m, floor=(a,b)=>(a-mod(a,b))/b;
function feasible(l,r,K,L,positive=false){
 const st=new Set(positive?[0n]:[-L,0n]);
 if(!positive)for(let i=0;i<l.length;i++){
  let x=l[i],v=r[i];for(let a of [v+1n,v-L]){
   a-=floor(a+L,x)*x;for(;a<=0n;a+=x)if(a>=-L)st.add(a)
  }
 }
 for(let a of st){
  let lo=l.map((x,i)=>-floor(r[i]-a,x)),hi=l.map((x,i)=>floor(a+L-r[i],x));
  if(lo.some((v,i)=>v>hi[i]))continue;
  let t=K-lo.reduce((a,b)=>a+b,0n);
  if(t<0n||t>hi.reduce((a,b,i)=>a+b-lo[i],0n))continue;
  for(let i=0;i<l.length;i++){let d=t<hi[i]-lo[i]?t:hi[i]-lo[i];lo[i]+=d;t-=d}
  return lo.map((x,i)=>r[i]+x*l[i])
 }
 return null
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,b){let [x,y]=[1n,0n],m=b;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inverse");return mod(x,m)}
function pow(a,b,m){let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z}
function prime(n){if(n<2n)return false;for(let d=2n;d*d<=n;d++)if(n%d===0n)return false;return true}
const check=x=>{if(!x)throw Error("certificate")};
let l=[137266787n,137292163n,137294692n,137275295n,137293609n,137278879n,137292201n];
let p=21160002097600051409n,m=1150000051n,n=1150000063n;
check(prime(m)&&prime(n)&&p===1n+16n*m*n);
check(pow(3n,p-1n,p)===1n&&[2n,m,n].every(f=>pow(3n,(p-1n)/f,p)!==1n));
check(l.every((x,i)=>x<p&&l.slice(i+1).every(y=>gcd(x,y)===1n)));
let D=l.reduce((s,x)=>s*x,1n),N=p**3n,r=l.map(x=>mod(N*inv((D/x)%x,x),x)),gap=N-D-r.reduce((s,x,i)=>s+x*(D/l[i]),0n);
check(gap%D===0n);let K=gap/D,L=188063624n,s=feasible(l,r,K,L);
check(K===7n&&s&&!feasible(l,r,K,L-1n));
check(D+s.reduce((s,x,i)=>s+x*(D/l[i]),0n)===N);
let B=l.reduce((s,x)=>s+x,L);check(B===1149057250n&&B-6n<=m-1n&&B<=n-1n);
check(feasible([2n,3n,7n],[1n,1n,6n],0n,4n)&&!feasible([2n,3n,7n],[1n,1n,6n],0n,3n)&&!feasible([2n,3n,7n],[1n,1n,6n],0n,5n,true));
```

The window routine was independently checked against literal enumeration on 148,176 triples of bounded lengths (2..5), all residue vectors, L=0..5, and K=-4..4, including repeated moduli at the window level (no CRT assertion for repeated moduli). All cases agree; 66 cases with K>=0 had feasible signed but not nonnegative suffixes at the given budget.

## Historical bridges

- [August THM-4250 odd-core factorial suffix lift automaton](https://github.com/eliottcassidy2000/math/blob/cb47e3be370e1e18826d663936d5e6b5c6a50bce/01-canon/theorems/THM-4250-odd-core-suffix-lift-automaton-and-density-one-compiler.md) tracks 0/1/2-child suffix lifts rather than only the endpoint. Here integer interval lifts replace that finite carry language, with a necessary-and-sufficient window test rather than a sufficient factorial certificate.
- [July S223 signed wobble decomposition](https://github.com/eliottcassidy2000/math/blob/4bfd298fe37a6b355b576c1d2d61f80153caddce/05-knowledge/results/lrc14_wobble_decomposition_klein_S223.out) charges contributions differently at actual kink crossings. The analogous exact breakpoints are the starts at which a residue enters or exits the suffix window, and the signed example shows that positivity can lose feasible banks. No lonely-runner implication.
- [June S35 strong-atom covering route](https://github.com/eliottcassidy2000/math/blob/cc065e1579abe4e72c8b24b3e931e07d1e781525/05-knowledge/hypotheses/HYP-+2878-lrc14-strong-atom-covering-proof-route.md) corrects an independence approximation for structured modular intervals. The current event scan makes no independence assumption: each congruence window is evaluated on the same start a and the same aggregate integer K.

Local tame clock calculation only. Global absolute-shtuka reconstruction remains open.
