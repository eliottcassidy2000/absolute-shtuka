# Project 04: an affine-copy formula for critical poles on two lines

The [critical q-pole secant theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2368240c9075dac72874f2256399bd3a05a1611d/sources/gauss-project04-critical-pole-secants-and-sharp-trace-threshold.md) leaves one geometric input in rank three: the number s(P) of projective points off every pole secant. If q distinct rank-one pole directions P lie on two lines, with at least two poles on the first and at least two off it, the count is exactly a one-dimensional affine-copy count. Here “off every secant” is the complement of the covering test in [Saturating sets in projective planes and hypergraph covers](https://real.mtak.hu/83892/1/1701.01379.pdf); no arbitrary-set extremum is asserted.

Choose the first line as infinity and the other as the affine horizontal line y=0. The c off-infinity poles are (a,0) for a in A⊂F_q. The finite directions are parametrized by inverse slope x/y; let D⊂F_q be the finite directions not occupied by an infinity pole. If the horizontal direction is itself a pole, |D|=c+1. Otherwise it is an additional unoccupied direction and |D|=c. Then
```
s(P) = |Stab_AGL(1,q)(A)| × #{ B⊂D : |B|=c and B is affinely equivalent to A }.
```
When |D|=c there is just one candidate. When |D|=c+1 the test is exactly a deletion deck: remove one element at a time and test affine equivalence. For j individually pole-faithful trace rows in ambient degree d>j≥2 the **first** possible numerator obstruction is (q^(j+1)−1)/(q−1)−q−s(P), by the cited sharp trace theorem. One fewer trap is always repairable.

## Proof

The lines at infinity and y=0 are already secants. Every remaining possible center has coordinates (u,v) with v≠0. Secants between an infinity pole and an affine pole are exactly the lines of its infinity direction through that affine pole. Consequently (u,v) is admissible precisely when (u−a)/v belongs to D for every a in A. These expressions form an affine map of A, and the map parameters and center are in bijection. For each image B of A, all affine maps onto B form a coset of the stabilizer of A. There are no remaining types of secants: both endpoint classes lie on their respective two lines. Equivalence can be checked by choosing ordered pairs of distinct elements and normalizing them to 0 and 1, without any projective point census.

## Consequences

- **Two off-line poles:** s(P)=2 if the joining direction is not a pole and 6 if it is a pole, over every finite field where the configuration exists. All two-element sets are affinely equivalent, with stabilizer of size two, including characteristic two.
- **Three off-line poles:** normalize A={0,1,a}. Its stabilizer has one identity, one transposition per satisfied midpoint equation a=−1, a=2, 2a=1 (count distinct equations even in characteristic three), and two three-cycles exactly when a²−a+1=0. This gives a four-card test at most, and keeps track of different cross-ratio types at the same pole rank and line occupancy.
- **Subfield example:** if F_v⊂F_q with v≥3 and q≥v+2, choose A=D=F_v, with horizontal direction not a pole. Then s(P)=v(v−1), because exactly the affine transformations over F_v preserve F_v. The same s occurs for A=F_v minus one point and D=F_v with horizontal direction a pole: all v deletion cards are equivalent, and the stabilizer has size v−1. For the latter, two surviving points force the parameters to be in F_v, and then the omitted point must be fixed. For q=16, v=4 and j=2, each chart gives first obstruction 245 (so 244 traps can always be handled).

The [March pair stabilizer audit](https://github.com/eliottcassidy2000/math/commit/f14122f48d3b7e22576f96968c07fc5b00ce2549) suggests multiplying by stabilizer size only after recovering the actual orbit type. The [March Fano/Golay geometry](https://github.com/eliottcassidy2000/math/commit/5bf996ed956d37058abeb59d2ac946b5b76bc702) suggests testing a subfield subchart rather than assuming characteristic changes only cardinality. The [July per-resonance affine reduction](https://github.com/eliottcassidy2000/math/commit/38e5d4d1d1a7a1b245c5304ae778582d2b031094) motivates a finite deletion deck, but its interval minimizer does not transfer: here the deck must preserve the exact affine orbit of A.

Replay below compares the coset formula with direct counting in 63237 normalized prime-field configurations. The proof applies to finite extensions too. This is only a local trace chart; it does not identify the absolute shtuka.

```js
function test(p) {
 const m=x=>(x%p+p)%p, I=Array.from({length:p},(_,x)=>x&&Array.from({length:p-1},(_,i)=>i+1).find(y=>m(x*y)===1)), U=Array.from({length:p},(_,x)=>x);
 function* subsets(k,i=0,a=[]){if(!k){yield a;return;}for(let t=i;t<=p-k;t++)yield*subsets(k-1,t+1,a.concat(t));}
 function canon(A){return A.flatMap(a=>A.filter(b=>b!==a).map(b=>A.map(x=>m((x-a)*I[m(b-a)])).sort((x,y)=>x-y).join(','))).sort()[0];}
 let cases=0;
 for(let c=2;c<=3;c++)if(p-c>=2) for(const A of c===2?[[0,1]]:U.slice(2).map(a=>[0,1,a])) {
   const k=canon(A), stab=U.slice(1).flatMap(a=>U.map(b=>A.every(x=>A.includes(m(a*x+b))))).filter(Boolean).length;
   for(const h of [c,c+1])for(const D of subsets(h)){
     const B=h===c?[D]:D.map((_,i)=>D.filter((_,j)=>i!==j));
     const expect=stab*B.filter(a=>canon(a)===k).length;
     let got=0;
     for(const u of U)for(const v of U.slice(1))if(A.every(x=>D.includes(m((u-x)*I[v]))))got++;
     if(expect!==got)throw Error(JSON.stringify({p,A,D,expect,got}));
     cases++;
   }
 }
 return cases;
}
if(String([5,7,11,13,17].map(test))!=='65,406,4675,11375,46716')throw Error('case census');
```
