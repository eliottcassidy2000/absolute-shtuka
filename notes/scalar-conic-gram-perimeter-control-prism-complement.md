# A six-cycle controls all six conic Gram Smith digits

For six distinct field marks t_i in odd characteristic with s_ij=(t_i−t_j)^2, the [K3,3 controller](https://github.com/eliottcassidy2000/absolute-shtuka/blob/beeb6b8a0734d8ce3c1d36ff54d8bf950a1a4f88/sources/scalar-hollow-gram-multipartite-control-and-conic-threshold.md) can always be trimmed to a **single six-cycle** on the same bipartition, with all six offered edges independent. This is an original-coordinate controller; it varies Gram entries, not fixed full flags. It is both edge-minimal and maximum-degree-minimal. More generally for n≡2 mod 4, n≥6, there is an edge-minimal controller of maximum degree n−4, optimal among edge-minimal controllers. These are scalar claims, not a projective Lean transfer.

## Complement as a planar rigidity test

Put P_i=(t_i,t_i²). A symmetric annihilator of the chosen edge controls is a nonzero symmetric matrix M with columns and rows in the radical and off-diagonal support on the complementary graph H. Its diagonal is fixed by M1=0. The equations M t=0 and M(t²)=0 then say that the signed edge values balance the two coordinate differences at every vertex. Thus such an annihilator is exactly a self-stress of the planar framework P_i on H, i.e. a linear dependence between its edge equations (P_i−P_j)·(u_i−u_j)=0 in the unknown vertex velocities u_i. This is direct linear algebra over the field, with no real rigidity assumptions.

Split the six marks into either given pair of triples A,B. A triangle of noncollinear points permits only the three-dimensional family u(P)=v+α JP, with J a quarter-turn matrix: after translating the velocity of one vertex to zero, the other two velocities are multiples of the J-rotated sides, and the third edge forces those multipliers equal. Use both triangles as complementary edges. The additional perfect matching bars kill the three relative rigid motions iff their three projective secants are nonconcurrent. In fact, the equation of a bar from P to Q on the relative motion takes row coordinates (Q−P, (Q−P)·JQ), which under a fixed invertible coordinate transform is the line covector of that secant. A nonconcurrent matching makes the prism's nine edge equations independent, leaving no annihilator. Its complementary graph is the required six-cycle.

## A nonconcurrent matching always exists

If every matching were concurrent, fix an edge a1b_j. The two ways to match the remaining four points give two distinct intersection points on a1b_j. Their line is the polar of the intersection of the two within-side lines a2a3 and the chord through the remaining B points. For completeness: put that intersection at [0:0:1] and those chords on the two coordinate axes; it is not on the conic. Completing the square in z makes its polar z=0. The four points then have coordinates [1:0:±A] and [0:1:±B], with A,B nonzero. The two cross-pair intersections are distinct on z=0, proving the identity in every odd characteristic. By pole–polar symmetry, the pole of a2a3 would therefore lie on a1b_j for every j. The three latter lines are distinct, so the pole would be a1. But the polar of the conic point a1 is its tangent, not a2a3. Contradiction.

For n=4k+2, arrange k of these prisms to share the same two named vertices and their common edge, with all other vertices disjoint. In each prism put the shared vertices on one triangle. Each prism is rigid in the linear sense proved above. Two rigid motions agreeing at distinct points are equal, so the glued framework has only the three global rigid motions. It has 2n−3 edges and no self-stress, by the dimension count. Every vertex in H has degree at least three, hence its complementary controller has maximum degree at most n−4. Any edge-minimal controller has a complement of 2n−3 edges, whose average degree is less than four, so some vertex there has degree at most three. This proves the optimum. At n=6 the controller has degree two and six edges.

Direct secant determinant check on all 21,850 unordered splits of six finite marks over p=7,11,13:
```js
const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function* sets(p,n,s=0,A=[]){if(!n)yield A;else for(let t=s;t<=p-n;t++)yield* sets(p,n-1,t+1,[...A,t]);}
let n=0;
for(const p of [7,11,13])for(const A of sets(p,6))for(let i=1;i<6;i++)for(let j=i+1;j<6;j++){
 const a=[A[0],A[i],A[j]],b=A.filter(x=>!a.includes(x));n++;
 if(!P.some(perm=>{
  const u=a.map((x,k)=>x+b[perm[k]]),v=a.map((x,k)=>x*b[perm[k]]);
  return ((u[1]-u[0])*(v[2]-v[0])-(u[2]-u[0])*(v[1]-v[0]))%p;
 }))throw Error([p,a,b]);
}
if(n!==21850)throw Error(n);
```
