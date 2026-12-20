# All first Witt probes: factorial precision at any length

The prior [two-coordinate theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28ab967ea4879dc5f2d09e95bffaeccfdd73a153/research/heraclitus-project11-two-witt-first-probe-smith-jet.md) can be simplified using Legendre's identity: if u=⌊a/p⌋, then u+v_p(u!)=v_p(a!). The resulting symmetric formula extends to **every** length and admits an integral proof with only the first coefficient operators.

## The exact local quotient

Let O be a complete DVR of characteristic zero with residue field F_q of characteristic p, uniformizer π, and e=v_π(p). Work over R=O/π^N, with all q^d named residue points of one length-d Witt lane lifted to O, and all d first-coefficient operators of universal p-typical Witt translation. Translate each named point to the origin by its Witt group inverse. A local monomial x^a there keeps
```
max(0, N−e Σ_j v_p(a_j!))
```
digits in the smallest compatible quotient. Different monomials are independent as R-module slots. The common kernel of the d probes is exactly the ring of functions on the named points. For O=W(F_q), the total composition length is
```
q^d (p−1)^d N^(d+1)/(d+1)! + O_(p,q,d)(N^d log(N+2)).
```
For a fixed ramification degree e replace the leading factor (p−1)^d by ((p−1)/e)^d. At p=2, q=4, N=2, d=3 there are 40 digits per point, hence 2,560 in total. At N=2 and p=2, any d has exactly 2^d two-digit slots and d·2^d one-digit slots per point: all exponents are below 2, or exactly one exponent is 2 or 3 while all others are below 2.

## Why the factorials do not mix

The first operators δ_j are invariant commuting derivations. Use additive ghost parameters t_j=w_j/p^j over the fraction field (with w_j the ordinary Witt ghost polynomial). Then δ_j=∂/∂t_j: at the identity the derivative of w_i in Witt coordinate j is p^i if i=j and zero otherwise. The inverse coordinate x_j=t_j+P_j(t_0,...,t_(j−1)) is triangular and weighted homogeneous when t_j and x_j both have weight p^j. On each finite weight, the matrix of evaluations δ^r x^a(0) is triangular in order by highest differing coordinate, with diagonal ∏ a_j!, since its entries are ∏ r_j! times the t^r coefficient of x^a(t).

The nontrivial integral fact is that the **whole column** is divisible by ∏ a_j!, not just its diagonal. Apply the iterated Leibniz rule with labeled derivation occurrences and label the a_j copies of each factor x_j. Summands with an untouched factor vanish at the origin. The product of symmetric groups permuting the copies of each x_j acts freely on the remaining assignments, since each copy receives a nonempty disjoint set of occurrence labels. Each orbit has constant product of derivative evaluations. This proves integral divisibility independently of ghost denominator cancellation. Divide the columns over O by their factorial factors, obtaining an integral triangular matrix with unit diagonal, hence an invertible row change. It yields the announced diagonal observation lattice, even after reduction modulo π^N.

The ideal of polynomials invisible to all words in the δ_j at each named point is stable under these operators and is an ideal by iterated Leibniz. Every compatible ideal is contained in it, so it gives the smallest quotient. At every local point the analysis kills a sufficiently large power of each translated coordinate. Therefore the point ideals are comaximal (their radicals are the distinct residue maximal ideals) and CRT decomposes the quotient. If a class is killed by all probes and has zero point evaluations, every nonempty-word observation is also zero, so it is zero. Independent constants in the local factors give all point functions. Finally Legendre's estimate v_p(a!)=a/(p−1)+O(log(a+2)) turns the sum of the positive remaining precisions into the integral of a linear function on a d-simplex. The error from the digit-sum term is O(N^d log(N+2)) on the O(N^d) potentially nonzero lattice sites; boundary discretization is O(N^d).

## Source ledger and check

Original Project 11 [M44118.lean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L267-L321): `w047974` identifies translated coefficients with evaluations of `D`; `w461848` commutes translation with the operator; `w794605` gives triangular first coefficients; `w240751` is Leibniz; `w755816` gives the partial-derivative expansion. Original [M36453.lean](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89) supplies the translation/evaluation comparison. The [external reading edition on f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) was unchanged. The mixed-characteristic slot theorem here is proved for integral Witt addition; it is not attributed to that Lean file, and does not find the missing global absolute-shtuka transport.

The check below reconstructs the integral first derivatives from the ghost equations: δ_j x_m=0 for m<j, 1 for m=j, and −Σ_(l<m) x_l^(p^(m−l)−1)δ_j x_l for m>j. It tests 32,986 modular entries across seven settings and the theoretical triangular diagonal. Per-point lengths for (p,d,N)=(2,1,2),(2,2,2),(2,3,2),(2,4,2),(2,3,3),(3,2,2),(3,3,2) are 6,16,40,96,96,36,135.

~~~js
function witt(p,d,N){
const q=p**N,pw=Array.from({length:d},(_,i)=>p**i),mod=x=>((x%q)+q)%q,Z=Array(d).fill(0),E=pw.map((_,i)=>Z.map((_,j)=>+(i===j)));
const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,k)=>a.map(x=>x*k),F=pw.map(()=>pw.map(()=>new Map));
function put(M,a,c){const s=a.join(),v=mod((M.get(s)?.[1]||0)+c);if(v)M.set(s,[a,v]);else M.delete(s);}
for(let j=0;j<d;j++)for(let m=j;m<d;m++)if(j===m){put(F[j][m],Z,1);}else for(let l=j;l<m;l++)for(const [a,c] of F[j][l].values())put(F[j][m],add(a,scale(E[l],p**(m-l)-1)),-c);
const v=a=>{let s=0;while(a&&a%p===0){a/=p;s++;}return a?s:N;};
function factv(a){let s=0;while((a=Math.floor(a/p)))s+=a;return s;}
let B=1;while(factv(B)<N)B++;
const cols=Array.from({length:(B-1)*pw.reduce((a,b)=>a+b,0)+1},()=>[]);
function gen(j,a,k){if(j===d){cols[k].push(a);return;}for(let x=0;x<B;x++)gen(j+1,add(a,scale(E[j],x)),k+x*pw[j]);}gen(0,Z,0);
function rows(j,k,a,fn){if(j===d){if(!k)fn(a);return;}for(let x=0;x*pw[j]<=k;x++)rows(j+1,k-x*pw[j],add(a,scale(E[j],x)),fn);}
const memo=new Map;
function entry(a,r){let j=r.findIndex(Boolean);if(j<0)return +a.every(x=>x===0);let key=a.join()+'|'+r.join();if(memo.has(key))return memo.get(key);let z=0,s=add(r,scale(E[j],-1));for(let m=j;m<d;m++)if(a[m])for(const [b,c] of F[j][m].values())z=mod(z+a[m]*c*entry(add(add(a,b),scale(E[m],-1)),s));memo.set(key,z);return z;}
let total=0,entries=0;
for(let k=0;k<cols.length;k++)rows(0,k,Z,r=>{for(const a of cols[k]){const x=entry(a,r), e=a.reduce((u,z)=>u+factv(z),0);entries++;if(v(x)<Math.min(N,e))throw Error('column divisor');if(a.join()===r.join()){if(v(x)!==Math.min(N,e))throw Error('diagonal'); total+=Math.max(0,N-e);}else if([...r.keys()].reverse().find(i=>r[i]!==a[i])!==undefined){const j=[...r.keys()].reverse().find(i=>r[i]!==a[i]);if(r[j]>a[j]&&x)throw Error('triangular');}}});
return {p,d,N,total,entries};
}
console.log([[2,1,2],[2,2,2],[2,3,2],[2,4,2],[2,3,3],[3,2,2],[3,3,2]].map(x=>witt(...x)));
~~~
