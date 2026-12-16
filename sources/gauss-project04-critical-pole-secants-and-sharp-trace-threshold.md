# The critical q-pole trace threshold is a secant-complement count

**Exact finite coefficient-chart result.** Work over F_q with d coefficient coordinates. Assume there are exactly q distinct rank-one leading polar directions P, spanning a vector space E of rank r. Use j input-selected trace rows, each individually retaining every pole, with max(2,r−1)≤j<d. Mark one projective point in each nonzero primitive numerator residue span that can be a trap. Put M_j=(q^(j+1)−1)/(q−1). The minimum number of numerator factor places that can defeat all such j-row banks is:

| Rank of P | Exact first obstruction |
|---|---:|
| r=2 | 1, permanently invisible even with more rows |
| r=3 | M_j−q−s(P), where s(P) counts points of the pole plane off all secants to P |
| r≥4 | M_j−q |

This extends [Fermat's t<q threshold and binary exception](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfa60ec9395ea5367aadecbb707118c79fc33560/sources/fermat-project04-finite-field-joint-pole-trace-blocking-threshold.md) to the critical t=q under the rank condition. It uses the [primitive numerator / full poles split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e352537596b09bcacb84e4c86ca611cac8c731f/sources/project04-two-traces-recover-both-clearing-ideals.md) for the [rational clearing scalar](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c00ed800c045d24779d6db547f8379ea0a5fe6a7/sources/project04-primitive-cleared-witness-degree-mahler.md). It is not a bound on global coefficient-field heights and does not identify the absolute shtuka in the [released Lean sources](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html).

## Classification inside one chart

Choose U containing E with dim U=j+1. A j-row bank of rank j has a common kernel line L in U. Any L in P is inadmissible. Otherwise the good rows in (U/L)* are the complement of the hyperplanes annihilating the projected P. They fail to span precisely when these are q distinct hyperplanes in one pencil, meaning that the projected directions are q distinct projective points of rank two.

Indeed, failure to span gives one extra hyperplane covering all remaining rows; fewer than q+1 proper hyperplanes cannot cover. With exactly q+1, pin one hyperplane H. Each of the other q covers the same number of vectors outside H and these portions must be disjoint, since their sizes sum exactly to the complement size. Their pairwise intersections therefore lie inside H and have codimension two, so all share one codimension-two subspace. Conversely, q of the q+1 hyperplanes of a pencil leave precisely the complement inside the last one.

For r=2, any kernel line outside E preserves the pencil, while the unique line of E not in P collapses the projected poles to one direction. Every individually faithful row annihilates that missing line. For r=3, a line outside E keeps rank three; a line within E but outside P drops the rank to two, and the images remain distinct if and only if L lies on no secant to P. For r≥4, factoring out a line cannot drop the pole rank as far as two. This proves the table as a count of eligible kernel lines in U.

## Sharpness in all ambient dimensions

If the number of marked trap places is smaller than the eligible-line count, choose a linear retraction pi:V→U equal to the identity on U and not killing any selected mark. A random such retraction sends each vector outside U uniformly to U, so the probability of killing any mark is at most their number divided by q^(j+1), strictly less than one. At most one eligible line is forbidden per nonzero projected mark. Pick an eligible line not forbidden, take a pole-faithful basis of its annihilator, and pull back the rows along pi. Thus no trap survives. This uses one selected mark in each residue span, not a rank-one hypothesis for numerator places.

For the matching lower bound, put rank-one traps on every eligible line in U. Any bank restricts to individually faithful rows on U. If its restricted rank is smaller than j, extend its span using further faithful rows to rank j, possible because at least one eligible line exists. The original kernel then contains the eligible line of this extended bank. Realize these traps and the q pole directions by assigning distinct monic irreducibles over F_q, using CRT for the prescribed numerator residues, and using the pole-factor product as denominator. To achieve the place count exactly, write the CRT numerator as H_0(T)+B(T)(Z_1,…,Z_d) using independent variables and the product B of all assigned factors. At assigned factors its residues are as prescribed. Away from B, any pair of independent rows gives two affine-linear forms with independent linear parts over F_q(T), so they cannot have a common horizontal irreducible. A vertical irreducible away from B cannot divide either primitive affine-linear form because at least one coefficient of Z is a unit there. Thus only the named factors can trap a bank of j independent rows, and the coordinate numerator is primitive. The same marked directions can defeat all banks already in one variable by making the coordinates primitive through extra CRT conditions, but that version need not exclude accidental additional traps.

## Examples and exact replay

For q=3, independent poles form a triangle. Four projective points are off the sides, so two rows are guaranteed through five traps and six can defeat every pair in every ambient d≥3. Collinear poles instead have the permanent missing direction. For q=4 and two rows, quadrangles have two such exterior points and first obstruction 15; three-collinear-plus-one configurations have six exterior points and first obstruction 11. The q=5 replay gives first obstructions 25,24,20,18, all at the same rank and number of poles.

```js
function census(q){
const add=(a,b)=>q===4?a^b:(a+b)%q;
function mul(a,b){if(q!==4)return a*b%q;let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&4)a^=7;}return z;}
const inv=a=>Array.from({length:q-1},(_,i)=>i+1).find(b=>mul(a,b)===1);
function norm(v){const a=v.find(Boolean);return a?v.map(x=>mul(inv(a),x)).join(''):null;}
const P=[...new Set(Array.from({length:q**3-1},(_,i)=>norm([Math.floor((i+1)/q**2)%q,Math.floor((i+1)/q)%q,(i+1)%q])))];
const vec=P.map(x=>[...x].map(Number)), ids=new Map(P.map((p,i)=>[p,i]));
const lines=vec.map((u,i)=>vec.map((v,j)=>{
 if(i===j)return 1<<i;let m=(1<<i)|(1<<j);
 for(let a=1;a<q;a++)m|=1<<ids.get(norm(u.map((x,k)=>add(x,mul(a,v[k])))));
 return m;}));
const wt=n=>{let k=0;for(;n;n&=n-1)k++;return k;},h={}, W={};
function run(i,R,s){if(R.length===q){if(wt(s)===q+1)return;const n=P.length-wt(s);h[n]=(h[n]??0)+1;W[n]??=R.map(i=>P[i]);return;}
 for(let j=i;j<=P.length-(q-R.length);j++){let t=s;for(const a of R)t|=lines[a][j];run(j+1,R.concat(j),t);}}
run(0,[],0);return [P.length,h,W];}

const R=[3,4,5].map(census);
if(JSON.stringify(R.map(x=>x[1]))!=='[{"4":234},{"2":2520,"6":3360},{"1":18600,"2":93000,"6":46500,"8":11625}]')throw Error(JSON.stringify(R));
console.log(R);
```
