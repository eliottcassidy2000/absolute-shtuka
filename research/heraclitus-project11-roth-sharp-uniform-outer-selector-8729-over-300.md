# The sharp normalized auxiliary degree on the Project 11 outer wrapper

[Hardy's uniform 117/4 bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b884448bafffeec3d47c18999cd8c6e0c50df9f/research/hardy-project11-roth-selector-117-over-four.md) can be made sharp within the numerical witness package. With outer degree d≥3, outer accuracy t≥0, and released wrapper parameters
```
ell=floor(log₂ d)+1, n=12 ell (t+1)^2+2, T=12(t+1), beta=1/T,
```
there is a **single auxiliary degree** e working uniformly for the admitted original exponent κ, with
```
e ≤ floor((8729/300) nT).
```
The constant 8729/300=29.096666… is sharp in this sense: at (d,t)=(15,0) the admissibility boundary already needs e≥17458, and nT=600. This lower bound applies with any allowed slope λ and any budget k, not just the previously used slope or rounded clock. It is an optimum of the simple-admissibility numerical selector, not of effective Roth's height cutoff or of the arithmetic proof.

## Original declarations and separation of tasks

The original [P.M10391, 24–28](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28) chooses the wrapper pair, and the unchanged [reading-edition Basic, 73–80](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/Basic.lean#L73-L80) names it. The target is the original [P.M75506, 134–145](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M75506.lean#L134-L145) called by [P.M33124](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M33124.lean#L94-L214). In particular ν≥r+4n with r=t₀−1, and the clock guard implies (κ+beta)r>e+1. The [exact slope elimination](https://github.com/eliottcassidy2000/absolute-shtuka/blob/54f108bc9d72c9efb8d2051bd5ddfa822c76d29e/research/heraclitus-project11-roth-exact-binary-parameter-selector.md) reduces the strict growth condition at fixed e,ν to 2B<A and d[4B(A−B)]^n<e^(2n), where A=e+4 and B=ν+2. The [budget transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90af906ca47abdfd49319ee0e421624aae58305b/research/heraclitus-project11-roth-budget-parametric-source-transport.md) uses the already uniform prime declaration; no new prime estimate is involved.

## Upper bound: two analytic sectors and 118 exact brackets

Write F(x)=4(x−1)/x²; let κ_* satisfy dF(κ_*)^n=1, let x=(κ_*−2)/κ_*, and use λ=κ_*−2 for all admitted κ. With r=ceil((e+2)/(κ_*+beta)), it is sufficient that
```
e/(nT) > κ_*(κ_*+beta)[4+(2+2/x)/n].
```
This is Hardy's strict sufficient inequality; the witness uses the same K,h,k as the linked uniform upper bound. If t≥1, his bound (16/7)(16/7+1/24)(4+22/98) is already below 29.09. If t=0 and ell≥64, his bound κ_*(κ_*+beta)<455/64 and x>1/sqrt(n+1) applies; since n≥770, the RHS is at most (455/64)(4+58/770)<29.09. The expression (2+2sqrt(n+1))/n decreases. The floored budget divided by nT remains above 29.09 in both regions.

For t=0 and 2≤ell≤63, bracket κ_* using exact powers of integers. Up through ell=6 check degrees individually, thereafter use just the endpoints of each dyadic degree interval. The smooth certificate passes except for five individual degrees. There use the first clock tick r=floor((e+1)/(a/D+beta))+1 computed at a rational lower root bracket a/D, and if necessary spend a slightly smaller e inside the budget. The strict lower guard margin is at least 1/(TD); enlarging k by taking its max with 4(d+2)TD suffices. In all five exceptions d≤31, T=12 and the original structural term 6h+e+8(d+2) already dominates this additional floor by many orders of magnitude. The upper clock guard still holds since r+2≤e+1 and (d−1)(n+2)≥d. The five exact (d,e,r) triples are (7,13266,4990), (14,17458,6540), (15,17458,6516), (30,21647,8065), and (31,21647,8054).

## Lower bound: exact at d=15 and all slopes allowed

Take the actual exponent κ=κ_* at d=15,t=0, which satisfies κ_*+beta≤15. If b/D is an upper root bracket, any feasible clock has
```
r ≥ floor((e+1)/(b/D+beta))+1.
```
Using this smallest possibly allowed r and ν=r+4n only makes the binary problem easier. The optimized slope test cannot be rescued by a larger ν: for every λ≥0, increasing ν increases or leaves unchanged the original left side. Check the resulting integer test for e=1,...,17458. Its first pass is e=17458; all lower e are excluded even with this optimistic clock. The upper certificate uses the same e and an actual admissible clock. Thus e=17458 is sharp at this exact source input rather than merely an upper construction.

```js
const D=100000000n;
function sign(d,n,k){return d*(4n*(k-D)*D)**n-k**(2n*n)}
function bracket(d,n){let a=2n*D,b=3n*D;if(sign(d,n,a)<=0n||sign(d,n,b)>=0n)throw Error("bracket");
 while(b-a>1n){let m=(a+b)/2n;if(sign(d,n,m)>0n)a=m;else b=m;}return [a,b]}
let count=0, rounded=[];
for(let ell=2;ell<64;ell++){
 const n=BigInt(12*ell+2),T=12n,F=8729n*n*T/300n;
 const d0=(1n<<BigInt(ell-1))>3n?(1n<<BigInt(ell-1)):3n,d1=(1n<<BigInt(ell))-1n;
 for(let d=d0;d<=d1;d=ell<=6?d+1n:d1+1n){
  count++;const z=ell<=6?d:d1,[a]=bracket(d,n),[,b]=bracket(z,n),x=a-2n*D;
  if(F*D*D*x>b*(T*b+D)*((4n*n+2n)*x+2n*a))continue;
  let success=null;
  for(let e=F;e>=F-30n;e--){
   const r=(e+1n)*T*D/(T*a+D)+1n;
   if(e*D*x>b*((r+4n*n)*x+2n*a)){success=[d.toString(),Number(e),Number(r)];break}
  }
  if(!success)throw Error("upper"+d);
  rounded.push(success);
 }
}
const n15=50n,d15=15n,T15=12n,a15=bracket(d15,n15),a=a15[0],b=a15[1];
let first=0n;
for(let e=1n;e<=17458n;e++){
 const r=(e+1n)*T15*D/(T15*b+D)+1n,A=e+4n,B=r+4n*n15+2n;
 if(2n*B<A&&d15*(4n*B*(A-B))**n15<e**(2n*n15)){first=e;break}
}
if(first!==17458n)throw Error("lower "+first);
```

The [MIT archive index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) provides the theorem-level context. These comparisons are an exact paper-level selector result with a replay, **not** a Lean rebuild, an optimization of k under arbitrary choices, or a recovered absolute-shtuka definition.
