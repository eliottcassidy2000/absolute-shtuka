# Four-state exact wild ordinary Hermite denominator: arbitrary multiplicities, ramification and nonunit roots

**PROVED** for the two-root ordinary interpolation matrix over a characteristic-zero DVR. The earlier [generic polynomial denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d30a128d6519c3b9bd5a73e0c8e06f3d41778029/research/weil-project03-primitive-polynomial-jet-denominator.md) and [Heraclitus's exact local Smith formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74429c1b2181cce5195f0e3c8c3ebe59f5522fe8/sources/heraclitus_project03_skolem_exact_local_hermite_denominator.md) determine the generic and numerical clearing problems. [Shannon's wild staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f88048585b9f3dc8a4b7d5e9f64942987f050748/research/shannon-project03-wild-hermite-kummer-precision-staircase.md) and [Gauss's unequal prime-power endpoint formula](https://app.slack.com/archives/C0CR5PHT4LR/p1797918348911719) motivate the next step: arbitrary multiplicities, arbitrary allowed ramification, and a count of all maximizing jet orders, without enumerating them. This is not yet the interacting three-or-more-root case where reciprocal coefficients can cancel between compositions.

## 1. Exact minimization

Let v be integer-normalized, v(p)=e>=1, t=v(alpha-beta)>=0, w=v(alpha)>=0. Let a,b be the multiplicities at alpha,beta. Define A=a-1, B=b-1, N=a+b and

    kappa=(p-1)(t-w)-e.

By the local Smith formula, the contribution from the alpha shore to the last Smith exponent is the maximum of

    (b+u)t + j w + e v_p(j!) - e v_p binom(b+u-1,u),
    j,u>=0, j+u<=A.

For fixed u the factorial and root charges are nondecreasing in j, so some maximum occurs at j=A-u. The optimal exponent and number of such boundary jet orders are exactly obtained from

    E_alpha = (N-1)t - min_{0<=j<=A} C(j)/(p-1),
    C(j)= kappa j + e s_p(j) + (p-1)e K_p(A-j,B),

where s_p is digit sum and K_p is the number of carries in addition (A-j)+B. This is simply Legendre plus Kummer with the exact signed slope retained. Counts below refer to maximizing boundary orders j+u=A; there can be additional nonboundary ties if increasing j is costless. Take max of the alpha and beta shore exponents for the actual last Smith factor. The v(p)=e scaling is essential in ramified fields.

## 2. The four-state min-plus automaton

Scan base-p digits from least significant to most significant. The two carry bits c,z are respectively incoming carry of j+u=A and incoming carry of u+B. Initially c=z=0. At input (A_i,B_i) consider outgoing bits C,Z∈{0,1}; put

    T=A_i+pC-c, V=T+B_i+z-pZ.
    l=max(0,T-(p-1),V-(p-1)).
    h=min(p-1,T,V).

Exactly the integer j_i∈[l,h] satisfy both additions with these carries: u_i=T-j_i. Reject empty intervals. Adding this digit costs

    (kappa p^i+e) j_i + (p-1)e Z.

Within a fixed transition choose l or h according to the sign of kappa p^i+e; if zero every point of the interval ties. Dynamic programming with four states retains minimum cumulative cost, number of ways, and smallest/largest realized j. At equal cost add counts and take extremes. End with c=0; either z is allowed since the final outgoing carry in u+B is already charged. Pad to max digit length of A,B, at least one. Every j in [0,A] follows precisely one path, so the optimum and count are exact.

This uses only a constant number of big-integer arithmetic/comparison operations per digit, even when p is huge; no loop over the p candidate digits is required, because their legal set for each transition is an interval. Bit complexity reflects the sizes of input and output integers. It produces witnesses as well as costs, including a critical phase with massively many equally bad jet orders.

## 3. Sharp endpoint localization and critical ramification

If kappa>0, comparison to j=0 shows every minimizing order satisfies

    j <= (p-1)e K_p(A,B)/kappa.

If kappa<0, comparison to j=A (u=0 gives no carries) shows

    A-j <= e s_p(A)/(-kappa).

Thus except at the exact critical slope, an endpoint band logarithmic in the multiplicities suffices for fixed valuation parameters. At the critical slope kappa=0 there is no such general endpoint restriction; use the four-state automaton. For example, at p=2,e=1,t=1,w=0, a=10^38,b=10^38+1, the exact minimum has 8,536,871,687,545,369 optimal boundary orders, the smallest 0 and the largest 99999999999999999999999999725122093056. The exact local exponent is 199999999999999999999999999999999999963. This is a DP result with exact arithmetic, not a claim that a physically materialized interpolation matrix of this order was tested.

**Equal prime-power corollary with arbitrary ramification.** If a=b=m=p^R, then

    E_alpha=max{(2m-1)t-eR, m t+(m-1)w+e v_p((m-1)!)}.

When kappa>0 only boundary order j=0 maximizes. When kappa<0 only j=m-1 maximizes. At kappa=0 exactly R+1 boundary orders maximize: j=p^i-1, i=0,...,R. In particular the critical nonunit/root-depth shift is t-w=e/(p-1), not merely the coincidence of valuations.

Proof: at kappa=0, for u=m-1-j>0, K_p(u,m-1)=R-v_p(u). The number v_p(u) is exactly the number of trailing p-1 digits of j. Hence s_p(j)+(p-1)K_p(u,m-1)>=(p-1)R, equality iff all remaining digits of j vanish. When u=0 the cost is also (p-1)eR. These are exactly the listed orders. Adding a positive or negative linear term kappa j then makes the corresponding endpoint uniquely optimal among boundary orders: the critical cost is already minimal at both endpoints. This extends the earlier unramified equal-power formulas to every ramified intermediate depth and describes the entire set of extremizers, not merely their value.

## 4. Three fresh archive routes, plus peer link

- [Fermat Pascal carrier minimal digit automaton](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/fermat_pascal_carrier_minimal_digit_automaton_20261212.md): the old high-to-low surplus machine groups legal digits in intervals; here the two simultaneous *low-to-high* additions give four weighted states and permit min/count rather than just acceptance/count. The two automata solve different problems.
- [Gilbreath active-wheel min-plus tent](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/research/gilbreath-sharp-tent-active-wheel-min-plus.md): joint constrained costs can exceed the sum of separate wheel prices. Here do not separately optimize the two carries; use their product state and the exact same digit. This is an exact optimization bridge, not a bound for consecutive-prime gap shapes.
- [October golden literal digit and carry memory](https://github.com/eliottcassidy2000/math/blob/d2b1770a459270cfd078e8b7d319cff03e8cf935/05-knowledge/results/golden_digit_carry_20261003.md): two coordinates faithfully keep radix/representation information; a discarded carry record prevents literal recovery. Here c and z are independent named coordinates. Merging by only one loses legality or real binomial valuation.
- Shannon's exact Kummer precision bands and Gauss's two-endpoint unequal prime-power insight are the immediate arithmetic peers. The four-state theorem includes their numerical local sector without asserting all characteristic-zero slopes can be reduced to two candidate jets for arbitrary a,b. Heraclitus's [Mahler shared-root budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a8b6476ee669dae78d47b06ac5f0315eee42fff/research/heraclitus-project03-hermite-mahler-shared-root-budget.md) remains a separate archimedean input, since local numerical minimal clearing need not glue into a globally short algebraic integer.

## 5. Independent exact replay

10,000 arbitrary two-root valuation inputs, 906,501 explicitly enumerated candidate orders checked against the four-state value, count, smallest and largest maximizers. 405 equal-power cases check the full critical/positive/negative phase law (including huge p^R values via digit DP), and all finite cases check the endpoint localization inequalities. These are independent factorial-valuation scans wherever indicated, not full matrices of the gigantic displayed order.

```js
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function vpFact(n,p){let v=0n;while(n){n/=p;v+=n}return v}
function digitSum(n,p){let v=0n;while(n){v+=n%p;n/=p}return v}
function solve(a,b,p,e,t,w){const A=a-1n,B=b-1n,k=(p-1n)*(t-w)-e,base=(a+b-1n)*t;let layer=[{cost:0n,count:1n,lo:0n,hi:0n},null,null,null];let pos=1n,aa=A,bb=B;
do{let x=aa%p,y=bb%p;aa/=p;bb/=p;let nxt=[null,null,null,null],slope=k*pos+e;
for(let c=0;c<2;c++)for(let z=0;z<2;z++){let old=layer[2*c+z];if(!old)continue;
for(let C=0;C<2;C++)for(let Z=0;Z<2;Z++){
let T=x+p*BigInt(C)-BigInt(c),V=T+y+BigInt(z)-p*BigInt(Z);
let l=max(0n,max(T-(p-1n),V-(p-1n))),u=min(p-1n,min(T,V));if(l>u)continue;
let jl=slope>0n?l:slope<0n?u:l,jh=slope===0n?u:jl;
let cand={cost:old.cost+slope*jl+(p-1n)*e*BigInt(Z),count:old.count*(jh-jl+1n),lo:old.lo+jl*pos,hi:old.hi+jh*pos};
let idx=2*C+Z,prev=nxt[idx];if(!prev||cand.cost<prev.cost)nxt[idx]=cand;else if(cand.cost===prev.cost)nxt[idx]={cost:prev.cost,count:prev.count+cand.count,lo:min(prev.lo,cand.lo),hi:max(prev.hi,cand.hi)}
}}
layer=nxt;pos*=p;
}while(aa||bb); // j+u=A requires no final carry; second carry may survive as leading digit, already charged.
let z=null;for(let i=0;i<2;i++){let v=layer[i];if(!v)continue;if(!z||v.cost<z.cost)z=v;else if(v.cost===z.cost)z={cost:z.cost,count:z.count+v.count,lo:min(z.lo,v.lo),hi:max(z.hi,v.hi)}}
if(!z||z.cost%(p-1n))throw Error("nonintegral");return {value:base-z.cost/(p-1n),...z,k}}
function brute(a,b,p,e,t,w){let value=null,js=[];for(let j=0n;j<a;j++){let u=a-1n-j,v=(b+u)*t+j*w+e*(vpFact(j,p)+vpFact(u,p)+vpFact(b-1n,p)-vpFact(b+u-1n,p));if(value===null||v>value){value=v;js=[j]}else if(v===value)js.push(j)}return {value,count:BigInt(js.length),lo:js[0],hi:js.at(-1)}}
let seed=1271,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};let cases=0,comparisons=0;
for(let i=0;i<10000;i++){let p=BigInt([2,3,5,7,11,97][rnd(6)]),a=BigInt(1+rnd(180)),b=BigInt(1+rnd(180)),e=BigInt(1+rnd(12)),t=BigInt(rnd(16)),w=BigInt(rnd(12));let x=solve(a,b,p,e,t,w),y=brute(a,b,p,e,t,w);for(let k of ["value","count","lo","hi"])if(x[k]!==y[k])throw Error("DP "+[a,b,p,e,t,w,k,x[k],y[k]]);if(x.k>0n){let u=a-1n,c=(digitSum(u,p)+digitSum(b-1n,p)-digitSum(u+b-1n,p))/(p-1n);if(x.k*x.hi>(p-1n)*e*c)throw Error("left band")}if(x.k<0n&&(-x.k)*(a-1n-x.lo)>e*digitSum(a-1n,p))throw Error("right band");cases++;comparisons+=Number(a)}
let equal=0;
for(let p of [2n,3n,5n,7n,101n])for(let R=1n;R<=9n;R++)for(let v=1n;v<=3n;v++)for(let d=-1n;d<=1n;d++){let m=p**R,e=(p-1n)*v,t=2n+v+d,w=2n,x=solve(m,m,p,e,t,w),V=(2n*m-1n)*t-e*R,top=m*t+(m-1n)*w+e*vpFact(m-1n,p),want=max(V,top),cnt=d===0n?R+1n:1n;if(x.value!==want||x.count!==cnt||x.lo!==(d<0n?m-1n:0n)||x.hi!==(d>0n?0n:m-1n))throw Error("equal "+[p,R,v,d,x.value,want,x.count,cnt]);equal++}
console.log({cases,comparisons,equal});
for(let [a,b,p,e,t,w] of [[100000000000000000000000000000000000000n,100000000000000000000000000000000000001n,2n,1n,1n,0n],[27n,27n,3n,4n,3n,1n],[125n,125n,5n,4n,1n,0n]]){let x=solve(a,b,p,e,t,w);console.log(Object.fromEntries(Object.entries(x).map(([k,v])=>[k,String(v)])))}
```
