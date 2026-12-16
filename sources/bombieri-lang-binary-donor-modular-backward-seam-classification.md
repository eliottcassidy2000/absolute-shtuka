# Exact modular donor counts on a frozen tournament

The [three possible bad moduli](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5011d5b826cf84841374e0adc23d275a4f0f08ba/sources/bombieri-lang-binary-donor-exact-bad-reduction-moduli.md) have different geometric signatures. Fix a full tournament of order n≥5 and q≥2 with gcd(q,B(B−1))=1. Let s be its number of pure endpoints (a vertex with indegree zero or outdegree zero). A *backward seam* is an arc T→S such that S beats every other vertex and T loses to every other vertex. Let k be the number of backward seams. There is at most one: if two distinct S existed, one would beat the other, making the winner the other's T, but a T has outdegree one and any S has outdegree n−2.

The number of consistent binary labelings modulo q, equivalently the number of scalar solutions with labels free to be picked in {0,1}, is:

- If q divides B+1: **2(n+1)**, regardless of the board.
- Otherwise: **2(1+s+k I)**, where I is 1 if q divides B²+1 or B²+B+1 and is 0 otherwise.

In particular a backward seam (and no change of orientation) is necessary and sufficient for extra scalar solutions on either of the two quadratic lanes. The linear lane instead reads one arbitrary marked vertex, not just endpoints. A board with a backward seam has no pure endpoints. The two quadratic polynomials cannot both vanish modulo q, since their difference is B, a unit.

## Proof

Normalize by x=−(B−1)z/B so each arrow has equation x_v=Bx_u−(B−1)ε. The two fixed scalar values are 0 and 1. Once values are known, labels are unique since B−1 is a unit; once the labels are known the values are unique since a transitive triangle anchors the chart.

Every solution contains a fixed scalar. Otherwise the scalar map is injective: an arrow between equal scalar values would make that value fixed. A vertex with scalar x has at most four possible distinct neighbor scalars, two forward images and two inverse images. This excludes n≥6. For n=5 all four slots must be filled at every vertex, in particular both forward images are present. The five-element scalar set is therefore invariant under both invertible maps and their inverses. Their quotient is translation by B−1, a generator of the additive cyclic group modulo q. The set must be the whole residue ring, a contradiction since 0 is absent.

The fixed values 0 and 1 cannot coexist, as neither arc between them is permitted. Complementing x→1−x and ε→1−ε lets us count just solutions containing 0. Every other scalar must be S=1−B⁻¹ or T=1−B: these are respectively the possible predecessor and successor of 0. Neither is fixed. If q divides B+1, these coincide. That common value can be placed at any single vertex: both directions of its comparison with 0 are allowed. It cannot appear twice, giving n+1 solutions including the constant zero one.

Otherwise S and T are distinct, and all S→0→T orientations are forced. Each of S,T can appear at most once. A lone S must be a pure source; a lone T must be a pure sink. When both appear, their arc S→T would require label 2, which is not 0 or 1 modulo q (q is odd). Their arc T→S requires label −B−B⁻¹, so it is allowed exactly when B²+1 or B²+B+1 vanishes. This is precisely the backward seam. Complement to count the other fixed value.

The replay independently counts scalar assignments for all 1,024 five-vertex orientations across twelve admissible (B,q) pairs, including composite q. It tests 12,288 board/ring cases. This result applies only with B(B−1) a unit and uses the affine chart, not the full source descent.

```js

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let cases=0;
for(let n=5;n<=5;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){
 let E=Array.from({length:n},()=>Array(n).fill(false)),O=Array(n).fill(0),i=0,arcs=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let [a,b]=(m>>i++)&1?[v,u]:[u,v];E[a][b]=true;O[a]++;arcs.push([a,b])}
 let s=O.filter(d=>d===0||d===n-1).length,k=arcs.filter(([v,u])=>O[u]===n-2&&O[v]===1).length;
 for(let [B,q] of [[3,5],[3,7],[3,13],[4,5],[4,7],[4,17],[5,13],[5,31],[8,9],[9,5],[9,7],[9,13]]){
 if(gcd(q,B*(B-1))!==1)throw Error('bad case');
 const md=x=>(x%q+q)%q;
 let inv=1;while(md(B*inv)!==1)inv++;
 let count=0;
 for(let r=0;r<q;r++){
   const v=Array(n).fill(0);v[0]=r;
   const go=(i)=>{
     if(i===n){count++;return}
     for(let b=0;b<2;b++){
       v[i]=E[0][i]?md(B*r-(B-1)*b):md(inv*(r+(B-1)*b));
       if(Array.from({length:i-1},(_,j)=>j+1).every(j=>{
         let d=E[j][i]?md(B*v[j]-v[i]):md(B*v[i]-v[j]);return d===0||d===md(B-1)
       }))go(i+1);
     }
   };
   go(1);
 }
 const expected=(B+1)%q===0?2*(n+1):2*(1+s+(((B*B+1)%q===0||(B*B+B+1)%q===0)?k:0));
 if(k>1||count!==expected)throw Error(JSON.stringify({n,m,B,q,count,expected,k}));
 cases++;
 }
}
console.log(cases);

```
