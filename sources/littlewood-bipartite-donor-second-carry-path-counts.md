# The second donor carry sees path homomorphisms beyond the independent-set count

Consider the [bidirected connected bipartite donor chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a02103ba2087841e6c9d09fa5f2e1e393a53023a/sources/bombieri-lang-donor-all-span-carry-lattice-and-bipartite-count.md), normalized as x_v=B x_u−ε_uv with base B≥3 and integer labels 0≤ε≤L. Write a,b for the shore sizes, n=a+b, and Z for the independent-set count. At L=B the count is governed by Z. The same is true throughout the entire interval **B−1≤L≤2B−2**. At **L=2B−1**, two new graph statistics enter: shore-preserving homomorphisms into the five- and six-vertex paths. This is the affine donor chart, not the original coefficient gate.

## Exact formulas

For L=B−1+q, 0≤q≤B−1, the total is B² at q=0. For q≥1 it is
```
B²+1 + 2(2q−1)(Z−1) + (q−1)²(2^n−1)
      + q(B−1−q)(2^a+2^b−2).
```
For L=2B−1, let H₆ be the shore-preserving count into P₆ (either shore choice gives the same number by reversal) and H₅ᴬ,H₅ᴮ the two counts into P₅ with the three-node shore corresponding to A or B. Then the total is exactly
```
(B−1)²·2^n + 2 + 2H₆ + (B−2)(H₅ᴬ+H₅ᴮ).
```
In particular varying B over two values at this second threshold reads the P₆ count and the sum of the P₅ counts separately.

## Why the formulas change there

The fractional phase words have digits d_A,d_B, each in 0,…,B−1, excluding the all-(B−1) alias of 00. With A-carry i and B-carry j, a permitted contact must satisfy the two inequalities 0≤d_A+Bi−j≤L and 0≤d_B+Bj−i≤L. A connected graph forces any disconnected components of the permitted contact graph to be chosen globally.

In the first interval, use binary carries. Contact 00 is always permitted; 11 is permitted iff d_A,d_B≤q. Contact 10 is permitted iff d_A≤q−1 and d_B≥1, and 01 has the symmetric rule. Thus within d_A,d_B≤q there are (q−1)² full contact graphs, 2(2q−1) one-implication graphs, and two words with only the diagonal contacts (00 and qq). A one-implication graph contributes Z by the antichain interpretation. When exactly one digit exceeds q, there are q(B−1−q) words for each shore where only that shore is free; all other cases contribute their zero-carry assignment only. At q=B−1 the excluded qq alias removes its extra binary lift, while the uniform carry-two assignment on 00 adds one. No mixed carry-two contact is possible there, so these changes cancel.

At L=2B−1 the full contact graphs are different:
* For (0,0), an isolated zero pair and a full graph on carries 1,2; for (1,1), a full graph on 0,1 and an isolated carry-two pair. Each contributes 2^n+1.
* For (0,1), the permitted contact graph is precisely A0–B0–A1–B1–A2–B2, a P₆. Reversing shores gives (1,0).
* For (0,j) with j≥2, the same contact path stops at A2, giving P₅. The reversed words give the opposite shore assignment.
* Every remaining word gives all binary assignments and no carry-two contact.

This exhausts the phase words and proves the second formula.

## A same-Z contrast

The two seven-vertex graphs in the replay have identical shore sizes (3,4), the same degree multiset on each shore, and **Z=31**. At B=3 they agree at L=3 (92 assignments) and L=4 (317). At L=5 their counts split to **758 versus 778**. Their P₆ counts are 71 and 78; their two P₅ sums are 102 and 108. Thus the previous graph statistic remains sufficient through the end of its carry band, but is no longer sufficient at the next step.

## Exact integer replay

```js

const G0=[[0,0],[0,2],[0,3],[1,1],[1,2],[2,0],[2,1]], G1=[[0,2],[0,3],[1,0],[1,1],[1,2],[2,0],[2,1]];
function raw(B,L,a,b,edges){
 const den=B*B-1,n=a+b,x=Array(n).fill(0);let total=0;
 for(let f=0;f<den;f++){
  const F=[f,B*f%den],D=F.map(z=>Math.floor(B*z/den));
  function walk(i){
   if(i===n){if(edges.every(([s,t])=>{
    const u=D[0]+B*x[s]-x[a+t],v=D[1]+B*x[a+t]-x[s];return u>=0&&u<=L&&v>=0&&v<=L;
   }))total++;return;}
   const z=i<a?0:1,U=Math.floor((L*den-(B-1)*F[z])/((B-1)*den));
   for(let h=0;h<=U;h++){x[i]=h;walk(i+1);}
  }
  walk(0);
 }
 return total;
}
function invariants(a,b,E){
 let Z=0,P=0,H=0;
 for(let s=0;s<1<<b;s++){
  let zero=0,solid=0;for(let i=0;i<a;i++){const v=E.filter(z=>z[0]===i).map(z=>s>>z[1]&1);if(v.every(x=>!x))zero++;if(v.every(x=>x===v[0]))solid++;}
  Z+=2**zero;P+=2**solid;
 }
 for(let s=0;s<3**b;s++){
  let W=1;for(let i=0;i<a;i++){const v=E.filter(z=>z[0]===i).map(z=>Math.floor(s/3**z[1])%3);W*=Math.max(0,Math.min(2,Math.min(...v)+1)-Math.max(...v)+1);}
  H+=W;
 }
 return [Z,P,H];
}
let cases=0;
function check(a,b,E,B){
 const [Z,P,H]=invariants(a,b,E),[,Q]=invariants(b,a,E.map(([u,v])=>[v,u]));
 for(let q=0;q<B;q++){
  const want=q===0?B*B:B*B+1+2*(2*q-1)*(Z-1)+(q-1)**2*(2**(a+b)-1)+q*(B-1-q)*(2**a+2**b-2);
  if(raw(B,B-1+q,a,b,E)!==want)throw Error([B,q,E,want]);
 }
 const k=(B-1)**2*2**(a+b)+2+2*H+(B-2)*(P+Q);
 if(raw(B,2*B-1,a,b,E)!==k)throw Error([B,k,E]);cases++;
}
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let m=1;m<1<<(a*b);m++){
 const E=Array.from({length:a*b},(_,i)=>[Math.floor(i/b),i%b]).filter((_,i)=>m>>i&1);
 let seen=1;for(let t=0;t<a+b;t++)for(const [u,v] of E){const h=1<<u|1<<(a+v);if(seen&h)seen|=h;}
 if(seen!==(1<<(a+b))-1)continue;
 for(const B of [3,4,5])check(a,b,E,B);
}
for(const [G,x] of [[G0,758],[G1,778]]){
 for(const B of [3,4,5,6])check(3,4,G,B);
 if(invariants(3,4,G)[0]!==31||raw(3,3,3,4,G)!==92||raw(3,4,3,4,G)!==317||raw(3,5,3,4,G)!==x)throw Error("seven-vertex contrast");
}
if(cases!==767)throw Error(cases);

```
