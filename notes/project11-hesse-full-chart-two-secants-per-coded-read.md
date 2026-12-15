# Full Hesse chart: optimal one-error banks mixing only two named secants

The [full puncture matroid](https://github.com/eliottcassidy2000/math/blob/3f287f9ec30d98061659ff8b979e37db86a9697d/research/project11_hesse_symmetric_puncture_matroid_and_all_digit_budget_20261215.md) gives ten deformation coordinates after projective normalization and twelve named secant differentials. Its named-only one-error optimum is 20. The [side-normalized mixed bank](https://github.com/eliottcassidy2000/math/blob/f7a5553fbf7f71b4c318df693dc9666fec9f77a0/research/project11_q4_hesse_defect_torus_and_ten_coded_reads.md) addresses a seven-dimensional chart after imposing the three sides. Here no secant class is supplied:

| Residue field | Optimal fixed reads for one erroneous symbol | Maximum number of named secants mixed per read |
|---|---:|---:|
| F4 | **13** | **2** |
| F16 | **12** | **2** |

These are local read theorems after fixing the residue chart and projective frame; they do not identify the Lean-selected pivot or glue absolute shtuka.

## Retain the class labels before coding

The two-dimensional relation space evaluates into four distinct projective lines, with one line repeated three times per parallel class. Change the basis of the two relations, label the four classes, and rescale each named differential by a nonzero field element. This gives a parity check H with columns (1,0),(0,1),(1,1),(1,ω), each repeated three times, where ω²+ω+1=0. This uses only that any four of the five F4 projective lines may be moved by a projectivity to the desired four, by sending the unique omitted line to the chosen omitted line. No combinations of different named secants are used in this normalization. Extend these scalings to F16. Number the resulting normalized measurements x_0,...,x_11 in parallel-class order. The geometric digit chart bijects with ker H.

Each bank below is a list of triples (i,j,c), meaning x_i+c x_j. F4 encodes ω by 2 in polynomial-basis integer notation modulo X²+X+1. F16 uses the polynomial X⁴+X+1, with ω encoded by 6. The code asserts ω satisfies the indicated equation independently. Values in the two banks are not comparable as integers.

For a fixed bank of n reports there are q^10 possible messages. Correcting one arbitrary symbol requires disjoint radius-one balls, hence q^(n−10)≥1+n(q−1). At q=4, n=12 fails; at q=16, n=11 fails. The named-only lower bound also shows locality one does not attain either optimum: the three pair-supported errors inside every class require each pair's total multiplicity to be at least three, hence at least five reads per class.

The explicit banks attain the optima. The columns of the associated answer parity checks are nonzero and pairwise nonproportional, so a nonzero answer word cannot have weight one or two. The replay independently verifies that the answer code has dimension ten, that its supplied check matrix has the right rank, and that the check annihilates all ten chart directions. Decode by matching a nonzero syndrome to its unique projective column, recovering the erroneous symbol via its scalar.

## All-digit use and its limits

In a fixed projective frame write each raw named test as a determinant function on the ten local coordinates, with a fixed normalization of point representatives. Lift the rescaling coefficients and the bank coefficients to Witt units. If the chart is known through digit t−1, subtract every read's prediction for any one lift of that known chart. Modulo the next digit the residual is exactly the same field-linear bank on the unknown correction: Taylor expansion at the fixed residue point gives its differential. Thus the same two-secant bank can be reused at every digit with at most one erroneous answer per digit. One wrong whole Witt answer also respects this premise. This uses an analytic chart plus a digit decoder; it does **not** assume that arbitrary off-incidence determinant values satisfy global multiplicative product relations, nor does it classify how the degree-60 quartic donor's nonlinear second digit can be read. The [named fourth-face residual](https://github.com/eliottcassidy2000/math/blob/42801a59d78f2c0887bf2db32ad2012841cf5980/research/project11-degree60-fourth-face-residual-norm-one-quadratic.md) is a useful contrast: the norm can detect nonzero defect without retaining which mark failed.

```js
const tables = [[4,7,2,[[4,8,1],[4,9,1],[1,7,2],[1,2,2],[6,8,2],[5,8,3],[2,10,1],[3,11,1],[1,3,2],[1,5,1],[4,7,1],[0,11,2],[3,10,3]],[[2,3,3],[2,0,2],[0,1,3],[1,3,3],[1,2,1],[2,3,0],[2,0,1],[2,2,2],[2,3,1],[3,0,1],[1,0,0],[0,1,0],[0,0,1]]],[16,19,6,[[0,4,14],[0,6,10],[5,9,13],[3,8,11],[7,10,5],[5,8,4],[9,11,7],[1,3,7],[2,9,9],[3,4,2],[7,10,3],[0,1,8]],[[4,6],[6,14],[3,6],[6,7],[8,6],[8,9],[8,8],[2,1],[2,9],[3,15],[1,0],[0,1]]]];
for(const [q,poly,omega,bank,B] of tables){
 const mul=(a,b)=>{let s=0;for(;b;b>>=1){if(b&1)s^=a;a<<=1;if(a&q)a^=poly;}return s;};
 const inv=a=>{for(let b=1;b<q;b++)if(mul(a,b)===1)return b;throw Error("zero");};
 if((mul(omega,omega)^omega^1)!==0)throw Error("field tag");
 const h=[[1,0],[0,1],[1,1],[1,omega]];
 const basis=[0,1,3,4,6,7,8,9,10,11].map(j=>{
  const v=Array(12).fill(0);v[j]=1;[v[2],v[5]]=h[j/3|0];return v;
 });
 const G=basis.map(v=>bank.map(([i,j,c])=>v[i]^mul(c,v[j])));
 function rank(A){A=A.map(v=>v.slice());let r=0;
  for(let j=0;j<A[0].length&&r<A.length;j++){
   let k=A.findIndex((u,i)=>i>=r&&u[j]);if(k<0)continue;
   [A[r],A[k]]=[A[k],A[r]];let b=inv(A[r][j]);
   A[r]=A[r].map(x=>mul(x,b));
   for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){
    let c=A[i][j];A[i]=A[i].map((x,t)=>x^mul(c,A[r][t]));
   }r++;
  }return r;
 }
 if(rank(G)!==10||rank(B[0].map((_,j)=>B.map(v=>v[j])))!==bank.length-10)throw Error("rank");
 for(const v of G)for(let j=0;j<B[0].length;j++)
  if(v.reduce((s,x,i)=>s^mul(x,B[i][j]),0))throw Error("not a check");
 const marks=new Set;for(const v of B){const b=inv(v.find(x=>x));marks.add(v.map(x=>mul(x,b)).join(","));}
 if(marks.size!==bank.length)throw Error("distance");
 console.log({q,queries:bank.length,rank:10,distance:3,projectiveColumns:marks.size});
}
```

## Free ternary contrast: 180 pair reads for 120 free symbols

On the [ternary same-core chart with 120 independent noncore meetings](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85d1a8fd2df4b3e69401e805136355e287350e5c/notes/project11-same-core-graphs-exact-witt-incidence-q3-q5.md#follow-up-no-smaller-forcing-sub-bank-at-three), take a tangent observer asking for one specified free scalar for each of the 120 meetings, without supplying the graph–pencil incidences. Permit a pair of arbitrary named meetings to share a query. The exact one-error budget is **180** reads, all unit pair sums over F3. This statement does not impose a shared-endpoint restriction on the two meetings in a query and does not reconstruct the deformation kernel. Independence of these selected components follows from the full rank of the 240 scalar equations, with the individual pencil lines fixed. Fixing pencil lines is not the same as supplying the graph–pencil incidence answers.

Every free coordinate must occur in three distinct query slots or its singleton change produces answer distance less than three. At two coordinates per slot this forces 180. To attain it, group the labels into groups of 12. In each group replace the four vertices of K4 by disjoint triangles; the three external neighbors each use a different triangle vertex as their port. Read x_i+x_j on each of its 18 edges. Removing any two edges leaves a connected graph: a cut that splits two or more triangles already crosses four internal edges; a cut splitting none inherits a cut of K4; a cut splitting exactly one crosses two triangle edges and at least one external edge. For the last claim, if no external edge crossed, the three unsplit triangles would lie together (they are mutually connected) and every port of the split triangle would have to lie on that same side. Also, deleting two edges cannot destroy all four disjoint triangles. A null report on the retained edges propagates x_i=−x_j along a connected graph with an odd cycle, forcing x_i=0 since 2 is a unit. Thus no nonzero message has fewer than three nonzero reports. In contrast to Hesse, 180 is driven by the independence of the raw marks, not just a scalar alphabet bound.

If all graph–pencil incidences are supplied instead, the [fully marked graph–graph replay](https://github.com/eliottcassidy2000/absolute-shtuka/commit/669d99277cb9a807860dcfa8abfe07d6075f9f0) leaves 192 free ternary components (two for each of 96 graph–graph meetings). Exactly **288** two-component sums correct one wrong symbol on that whole report, by the same construction with sixteen groups. The unrestricted 198-read observer does not impose the two-component limit.
