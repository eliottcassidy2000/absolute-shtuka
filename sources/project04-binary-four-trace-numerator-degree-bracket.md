# Project 04: the binary four-trace numerator threshold is between 30 and 40

Extend the [exact degree-nine three-trace result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c806330be7bbe4f6fa7505ffb8b6545c376a1b6f/sources/project04-fano-three-trace-numerator-minimum-degree-nine.md) to four coordinates over F₂, still with denominator 1 and with the traces chosen after seeing the input. The first primitive vector requiring four traces has maximum coordinate degree **at least 30 and at most 40**. The lower bound uses only weighted PG(3,2) incidence; the upper witness checks actual residues. Neither statement is a global shtuka or height result.

## Lower bound: the two linear factors force a pinned projective line

A four-trace obstruction spans four dimensions V. Every dimension-three subspace has a common irreducible factor. Select one factor f_n for each of the 15 hyperplanes, with n its nonzero binary normal. The factors are distinct because any two hyperplanes span V and the numerator is primitive. Write w_n=deg(f_n), B=sum w_n, and s_x=sum_{n·x=0}w_n for each nonzero x. The polynomial corresponding to x is divisible by the product, so s_x≤D. Each hyperplane contains seven points, hence B≥58 and 7B≤15D. The cheapest 15 factor degrees are (1,1,2,3,3,4,4,4,5,5,5,5,5,5,6).

Suppose D≤29, and work with slack 29−s_x. Then B≤62, so both degree-one irreducibles must appear: without either, B≥63. Normalize their normals to 1 and 2. The slack total is 435−7B. Each of the two named hyperplanes contains slack 203−3B−4, because all other hyperplanes meet it in three points. Their intersection carries slack 87−B−2(2+w_3): its three points belong to all the hyperplanes with normal 1,2,3, and to exactly one point of each remaining hyperplane. Inclusion–exclusion with nonnegative slack now gives B+w_3≤60. Since B≥58 and w_3≥2, equality forces B=58, w_3=2, and slack zero off their union.

Only the cheapest degree multiset can now occur. This pins three weights and the four zero-slack sites. Of 55,440 remaining assignments, 672 satisfy those four exact equations, and none has all fifteen point degrees ≤29. The incidence relaxation itself is sharp at 30: in normal order 1 through 15, weights (5,4,5,5,1,6,3,5,5,3,2,5,4,1,4) have maximum point degree 30. They are counts, not yet polynomial residues.

```js
const pop=Array.from({length:16},(_,i)=>i.toString(2).replaceAll("0","").length);
const v=[0,1,1,2],left=[0,0,0,2,3,6,1],L=Array.from({length:15},(_,i)=>i+1);
const stats={all:0,four:0,cap:0};let hit=null;
function rec(i){
 if(i===16){
 stats.all++;
 const s=L.map(a=>L.reduce((n,b)=>n+(pop[a&b]%2===0?v[b]:0),0));
 if(L.some(a=>(a&3)===3&&s[a-1]!==29))return;
 stats.four++;
 if(s.some(t=>t>29))return;
 stats.cap++;hit??=v.slice();
 return;
 }
 for(let w=3;w<=6;w++)if(left[w]){left[w]--;v[i]=w;rec(i+1);left[w]++;}
}
rec(4);if(JSON.stringify(stats)!=='{"all":55440,"four":672,"cap":0}')throw Error(JSON.stringify(stats));
```

## Upper witness: an actual primitive vector of degree 40

In coefficient-mask notation the vector is **(995563661294, 632691623585, 260176573684, 1889914534053)**. The four residues at each named irreducible are a common nonzero scalar times the displayed binary normal, so every three independent probes have a nonconstant gcd. The four originals are coprime. One way to obtain the witness is to write P as the product of the 15 factors, use terms (P/f_n)·c_n(T)·n with deg(c_n)<deg(f_n), and solve binary linear equations canceling the top coefficients. This construction differs from assigning degrees to the incidence chart.

```js
const deg=x=>x.toString(2).length-1;
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a}

const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,67].map(BigInt);
const directions=[10,13,3,4,8,9,15,1,12,5,14,2,7,6,11], V=[995563661294,632691623585,260176573684,1889914534053].map(BigInt);
if(V.reduce(gcd)!==1n||Math.max(...V.map(deg))!==40)throw Error("degree or content");
if(new Set(directions).size!==15)throw Error("directions");
for(let i=0;i<F.length;i++){
 const f=F[i],n=directions[i],vals=V.map(x=>rem(x,f)),s=vals.find(Boolean);
 if(!s||vals.some((x,j)=>x!==((n>>j&1)?s:0n)))throw Error("bad reduction");
 for(let d=2n;2*deg(d)<=deg(f);d++)if(!rem(f,d))throw Error("reducible");
}
```

## Improved explicit upper bound: degree 39

The same finite residue construction yields a primitive numerator of degree 39. Replace just the direction and coordinate lines in the verifier immediately above by:
```js
const directions=[9,2,14,10,4,13,3,7,8,5,1,12,6,11,15], V=[524204252787,831672145552,638944225514,726255229447].map(BigInt);
```
Also replace the expected degree by 39; the factors are unchanged. The resulting **30–39** bracket is for the same binary four-coordinate problem.