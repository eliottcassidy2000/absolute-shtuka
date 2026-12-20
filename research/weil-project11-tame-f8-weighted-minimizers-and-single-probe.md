# Tame binary point probes: exact weighted F8 minimizers and a cyclic formula

Work at depth one, with source F_(2^g)^m and marked target F_2^m. The full 2-Frobenius acts simultaneously on source coordinates and fixes the target. A retraction is only a set map; no additivity is assumed. Weighted degree means degree of the unique reduced polynomial function, before adding one for the strict cutoff.

## Exact single-probe formula, for every odd g

For a binary probe h on the target, expand h in the unique squarefree polynomial basis over F_2. For a nonempty support S let its lane weights be w_i. Its exact minimum pullback degree is
```
D(S) = min over b_i in {0,...,g−1} of
       max over r in {0,...,g−1} of sum_(i in S) w_i 2^((b_i+r) mod g).
```
For a general h the minimum is the maximum D(S) over its nonconstant squarefree supports, or 0 if none occur. This is a statement about **one** named probe, not simultaneous realization of the full register.

Invariance of a binary-valued pullback forces both binary coefficients and constant coefficients along exponent orbits: comparing f(x)^2 with f(x^2) gives the first claim, and comparing f(x^2) with f(x) gives the second. Doubling rotates each positive exponent's g binary digits (zero is fixed). On binary target points an orbit sum restricts to its support monomial because its length divides odd g. Hence every nonzero coefficient of h requires some orbit of that support. Replacing each positive exponent in that orbit by one of its set bits can only lower its degree at every rotation. This proves the lower bound. For attainment add one minimizing orbit sum per support. The resulting function is binary valued and invariant. On each source orbit choose any target point with its desired probe value, using the pinned point itself on the binary target; this is possible for every nonconstant binary probe. Thus the chosen polynomial really is a pullback of an invariant point retraction.

For two weights u≤v and g=3 the product probe costs max(u+4v,4u+2v). More generally, for two equally weighted lanes and g=2h+1≥3 it costs 2^(g−1)+2^h: if the bit offset is k>0, the two maxima occur just before the two bit rolls, giving the larger of 2^(g−1)+2^(k−1) and 2^(g−1)+2^(g−1−k). Adjacent central shifts minimize that maximum.

## Full F8 register: degree unchanged, number of minimizers jumps

The [unweighted obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c0e0eaf69336a925af6b8d95ade70c01fbb4e81/research/gauss-project11-tame-f8-two-binary-lanes-exact.md) and [all-weight optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39220fa93e2c0e3672d1df472672bafb577595ad/research/euclid-project11-tame-f8-weighted-two-lane-rigidity.md) give full degree 4u+4v. Independently, the orbit sweep below verifies that lower bound and counts the optimal **labeled maps**, not just available polynomials:

| v/u | Optimal retractions |
| --- | ---: |
| 1 ≤ v/u ≤ 4/3 | 28 |
| 4/3 < v/u ≤ 3/2 | 12 |
| 3/2 < v/u | 8 |

All optimal maps have four fibers of size 16. Only one is additive: for the tame order-three clock, every additive invariant factors through coordinate trace, and the binary pinned points then prescribe the identity on the two trace coordinates. The weights change the set of optimal maps even though they never change the trace formula for minimum degree.

At degree 4u+4v the orbit representatives present for all v≥u are
`(0,0),(0,1),(1,0),(1,1),(1,2),(1,4),(3,0),(3,4),(7,0)`.
The remaining representatives (0,7), (1,6), (0,3) are present exactly through ratios 4/3, 3/2, 2, respectively. This list follows by cycling the exponent pairs and intersecting the inequalities (x−4)u+(y−4)v≤0. At strictly lower degree all allowed representatives lie in the unit-weight degree-7 code, since the orbit of (1,1) contains (4,4). Therefore one obstruction replay suffices for all weights. Count disjoint ordered supports for the first three pinned indicators; their complement is the fourth indicator, since the code is linear and contains the constant. This preserves the named target labels rather than counting partitions up to color permutation.

```js
const check=function(u,v,D,config=0){
 const r=x=>x===0?0:1+(2*x-1)%7,S=new Set(),O=[],I=[0,1,8,9].map(x=>1n<<BigInt(x));
 let mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&8)a^=11;}return c;};
 let pow=Array.from({length:8},(_,x)=>{let a=[1];for(let i=1;i<8;i++)a.push(mul(a.at(-1),x));return a;});
 for(let a=0;a<8;a++)for(let b=0;b<8;b++){if(S.has(a*8+b))continue;let x=a,y=b,z=[];do{S.add(x*8+y);z.push([x,y]);x=r(x);y=r(y);}while(x!==a||y!==b);if(z.every(([x,y])=>u*x+v*y<=D))O.push(z);}
 let B=O.map(v=>{let m=0n;for(let x=0;x<8;x++)for(let y=0;y<8;y++){let s=v.reduce((r,[a,b])=>r^mul(pow[x][a],pow[y][b]),0);if(s>1)throw Error("not binary");if(s)m|=1n<<BigInt(8*x+y);}return m;});
 let bank=[[],[],[],[]];for(let k=0;k<1<<B.length;k++){let x=0n;for(let j=0;j<B.length;j++)if(k>>j&1)x^=B[j];let J=I.map((b,i)=>x&b?i:-1).filter(i=>i!==-1);if(J.length===1)bank[J[0]].push([x,k]);}
 let w=null,count=0,profiles=new Map();
 for(let a of bank[0])for(let b of bank[1])if(!(a[0]&b[0]))for(let c of bank[2])if(!((a[0]|b[0])&c[0])){
 count++;if(!w)w=[a[1],b[1],c[1],a[1]^b[1]^c[1]^1];
 if(config){let d=((1n<<64n)-1n)^a[0]^b[0]^c[0];let pp=[a[0],b[0],c[0],d].map(q=>q.toString(2).replace(/0/g,"").length).join(",");profiles.set(pp,(profiles.get(pp)??0)+1);}
 }
 return {O:O.map(x=>x[0].join(",")),count,w,profiles:[...profiles]};
};
if(check(1,1,7).count!==0)throw Error("unit degree 7");
for(const [u,v,want] of [[1,1,28],[3,4,28],[7,10,12],[2,3,12],[5,8,8],[1,2,8],[1,3,8]]){
 const a=check(u,v,4*(u+v),1);
 if(a.count!==want||JSON.stringify(a.profiles)!==JSON.stringify([["16,16,16,16",want]])||
    check(u,v,4*(u+v)-1).count!==0)throw Error("weighted count");
}
```

The [mixed wild-to-tame transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb6af2f1149013a1b139de285646688465beb0d2/research/euler-project11-mixed-clock-exact-wild-factor.md) now multiplies these **degrees**, not the map census, by (Q−1)/7 for a mixed full Frobenius source with tame fixed field F8 and binary probes. The [partial-register overlap result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b694db193b148f31f70c85ce572f14b04207cfb/research/hardy-project11-packed-point-partial-cutoff-and-hyperplane-barrier.md) explains why separate probe costs need not compose. The [one-lane alias cycle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/171c85c2423b3ab33a456abdcc4e33f553b5ebe7/research/euclid-project11-witt-one-lane-cycle-barriers.md) is another example of a named orbit governing the cutoff, but here the extra requirement is a partition by actual fiber supports. These are finite polynomial point maps, not Witt integral or absolute-shtuka descent.
