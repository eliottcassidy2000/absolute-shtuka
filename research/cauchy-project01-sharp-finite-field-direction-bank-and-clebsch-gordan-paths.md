# Project 01: the sharp finite-field directional bank and its Clebsch–Gordan register

December 22, 2026. **Exact local directional-evaluation theorem, not existence of inertia lifts or global absolute shtuka descent.** Follow-up to [Heraclitus's hexagonal minimum bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e2756df1eea90d60aff6ca7a696424e454dd564/research/heraclitus-project01-hexagonal-fourier-minimum-direction-bank.md), the [four-coordinate octahedral phase barrier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b6e9e8ffc45fd964f3654749210ac3e61ad557d/research/heraclitus-project01-four-coordinate-octahedral-fourier-phase-order-barrier.md), [Hardy's balanced integer lattice](https://github.com/eliottcassidy2000/math/blob/009e2e4f6d5c616bb3cd9538723c57b63ee801da/research/hardy-absolute-shtuka-balanced-integer-octahedral-direction-lattice.md), and [Riemann's root-free staircase compression](https://app.slack.com/archives/C0CR5PHT4LR/p1797961713796649). The final finite-field gap is closed by placing the zero node LAST, not by imposing an additional root-of-unity extension. There is also an exact representation-theory dictionary for the compressed direction addresses.

## 1. Statement: the field-size threshold is sharp

Fix n>=2 nonnegative integer coordinate caps c_1,...,c_n, reordered with c_n a largest cap, and let b be the second-largest. Put C=sum_i c_i. In total degree d let V_d be the space of homogeneous polynomials whose monomials have exponents a_i between 0 and c_i. Its dimension is

    M_d = [z^d] product_i (1+z+...+z^{c_i}).

Let M=M_floor(C/2). A direction bank is a single set of projective directions on which every V_d has injective evaluation (equivalently use the same coordinate representatives consistently for each layer).

**Theorem.** Over F_q there exists a direction bank of exactly M points iff b<=q-1. Over any infinite field there is always such a bank. M is the minimum possible number of directions when injectivity is possible. No divisibility condition on q-1 or roots of unity is required.

Sufficiency holds by the construction below; necessity: if b>=q, there are two distinct coordinates whose caps both permit exponent q. The nonzero homogeneous polynomial

    x_i^q x_j - x_i x_j^q

is supported in their permitted box and vanishes at every F_q rational projective direction, including every point at infinity. Thus even the FULL bank cannot determine that layer. This argument also works in characteristic two; the two monomials remain distinct.

Consequently for a prescribed finite target field F_q, the smallest extension degree over which such an M-line bank exists (with injectivity measured over its evaluation field) is

    min { f>=1 : q^f >= b+1 }.

This is an exact field-size statement for the directional-evaluation task. It does not bound the extension degree required for arbitrary coefficient-field descent or for geometric inertia lifts, and does not rule out fewer evaluations if an oracle supplies extension-field values and one exploits a different base-field information budget.

## 2. Zero-last fiber interpolation

Use the affine chart x_n=1. Remaining exponent support in degree d is the integer slab

    0<=a_i<=c_i  (i<n),   d-c_n <= sum_(i<n) a_i <= d.

For each coordinate i<n choose an ordered list of c_i+1 distinct field nodes. If all needed nodes can be nonzero, do so. Otherwise c_i=q-1 and the list is exactly all q field elements, with the q-1 nonzero elements FIRST and zero LAST.

A fiber along coordinate i with remaining exponents fixed is an interval of consecutive exponents [ell,ell+L-1]. Use the first L nodes of its list. If L<=q-1 they are nonzero; its evaluation matrix is an ordinary L-by-L Vandermonde times nonzero row factors x_j^ell. If L=q, then c_i=q-1 and that interval necessarily begins at ell=0; the full Vandermonde on q distinct nodes, including zero, is invertible without any monomial factors. These are all cases. The possible zero node therefore never coincides with a positive initial exponent.

This is the endpoint correction to the previous all-nonzero compression.

To see the recursive readout exactly, fix an order of the n-1 coordinates. At the first coordinate, for each row index j collect the residual exponent support of fibers of length at least j+1. Rows for j consist of the j-th node at this coordinate followed by a recursively compressed readout on that residual support. At row j, fibers shorter than j+1 have already been recovered in earlier rows; subtract their known evaluations from the data. The residual polynomial has precisely the smaller support for this row, and recursive interpolation recovers its coefficients at the j-th node. After a fiber has received L evaluations, invert its one-variable Vandermonde. Thus all fibers decode. The direct counting identity sum over j of the size of the j-th residual support equals the original slab size. Induction gives exactly M_d directions for each fixed layer. No interpolation step assumes availability of nonzero nodes beyond the actual field.

## 3. All compressed layers nest in the middle

Suppose the current sum constraint is [A,B], and the next exponent range is 0..c. At fixed remaining sum s, demanding j+1 or more integer choices in this fiber is equivalent to

    0<=j<=min(c,B-A),     A-(c-j) <= s <= B-j.

This follows by intersecting the interval [A-s,B-s] with [0,c] and requiring at least j+1 integers. The new interval's width is (B-A)+c-2j, and its midpoint is the old midpoint minus c/2. Crucially the width depends only on the row-index tuple and caps, not on the total degree d.

Initially the width is c_n and the midpoint is d-c_n/2. After all other coordinates are compressed, the final midpoint is d-C/2. A row tuple survives a given degree iff all the intermediate width tests succeeded and the final interval contains zero (the remaining sum is zero). Since d=floor(C/2) is nearest to C/2, every row surviving at any degree also survives the middle. Thus choose the middle compressed set once, a set of exactly M nodes, and recover all other degree layers from its subsets. This also proves unimodality of M_d and the claimed maximum M.

The lower bound M follows from dimension of the largest V_d and linearity of evaluations. The chart uses pairwise distinct projective directions because x_n=1 fixes the representative; coordinates are distinct on distinct row tuples. Zero-last therefore gives a genuine sharp direction bank on the critical finite field, not a count of abstract characters.

## 4. A named tensor-weight register for the same directions

The above compression in its literal coordinate order is a path through a tensor-product branching rule. Start with width w_0=c_n. For i=1,...,n-1 choose row index j_i and update

    0 <= j_i <= min(w_{i-1},c_i),
    w_i = w_{i-1}+c_i-2j_i.

Every middle-bank direction has exactly one such address j=(j_1,...,j_{n-1}); every legal path yields a direction. These are exactly the integer Clebsch–Gordan branching choices for the tensor product of irreducible SL2 highest-weight modules with highest weights c_n,c_1,...,c_(n-1), in characteristic zero. We use the combinatorial character identity

    [w] [c] = sum_{j=0}^{min(w,c)} [w+c-2j],

where [r] denotes the weight string from -r to r in steps of two; no semisimplicity of positive-characteristic representations is assumed. In the field-independent interpolation recurrence, the same formula follows directly from the interval count.

A particular path of final width w is required in precisely the contiguous degree range

    (C-w)/2 <= d <= (C+w)/2.

The endpoints are integers since w and C have the same parity. It is absent outside that range. Thus every direction has a precise birth and death degree and contributes one observation to each layer in a symmetric string. The total number M is the total multiplicity of irreducible strings in the characteristic-zero tensor product, not their vector-space dimension; M_d counts strings covering degree d. This is a literal rank/weight dictionary for the direction schedule, without assuming a connection to any modular tensor semisimplicity.

For equal caps on three and four coordinates the old hexagonal and octahedral middle coefficients are exactly the corresponding tensor multiplicities. Their subgroup-lattice geometry may have different packing efficiencies and root exponents, but the direction bank itself is governed by these discrete tensor-width paths and a single field cardinality. In particular the octahedral subgroup 19/18 density gap and balanced lattice excess remain valid for subgroup banks; the optimal non-subgroup node set bypasses them without contradicting those results.

## 5. Exact boundary replay over finite fields

Using q=2,3,5,7 prime, all sorted cap boxes with 2..4 coordinates, second-largest cap exactly q-1, largest cap q-1,q,q+1 were tested. Each remaining cap was between 0 and q-1. Picked nodes 1,2,...,q-1,0 in the capped coordinate and 1,...,c_i+1 otherwise. Used the same middle compressed rows for every degree and checked exact rank modulo q. All 219 boxes and 3,228 homogeneous layers pass. The largest middle bank in this test has 273 directions.

```js
function pow(a,b,q){let r=1;for(;b;b>>=1,a=a*a%q)if(b&1)r=r*a%q;return r}
function tuples(c){let arr=[];function rec(s,i){if(i===c.length){arr.push(s);return}
 for(let a=0;a<=c[i];a++)rec([...s,a],i+1)}rec([],0);return arr}
function comp(c,d){let a=c[c.length-1],out=[];function rec(i,A,B,j){
 if(i===c.length-1){if(A<=0&&0<=B)out.push(j);return}
 for(let t=0;t<=Math.min(c[i],B-A);t++)rec(i+1,A-c[i]+t,B-t,[...j,t])}
 rec(0,d-a,d,[]);return out}
function rank(mat,q){let k=0;if(!mat.length)return 0;
 for(let j=0;j<mat[0].length&&k<mat.length;j++){
  let i=k;while(i<mat.length&&!mat[i][j])i++;if(i===mat.length)continue;
  [mat[i],mat[k]]=[mat[k],mat[i]];let inv=pow(mat[k][j],q-2,q);
  for(let i=k+1;i<mat.length;i++){let a=mat[i][j]*inv%q;
   if(a)for(let t=j;t<mat[i].length;t++)mat[i][t]=(mat[i][t]-a*mat[k][t]%q+q)%q}k++}
 return k}
let cases=0,layers=0,maxM=0;
for(let q of [2,3,5,7])for(let n=2;n<=4;n++){
 let cc=[];function build(c){if(c.length===n-1){if(c.at(-1)!==q-1)return;
  for(let a=q-1;a<=q+1;a++)cc.push([...c,a]);return}
  for(let a=c.at(-1)||0;a<q;a++)build([...c,a])}build([]);
 for(let c of cc){let C=c.reduce((a,b)=>a+b,0),R=comp(c,Math.floor(C/2)),T=tuples(c.slice(0,-1));
  let nodes=c.slice(0,-1).map(x=>Array.from({length:x+1},(_,i)=>x===q-1&&i===q-1?0:i+1));
  maxM=Math.max(maxM,R.length);
  for(let d=0;d<=C;d++){let L=T.filter(x=>{let z=x.reduce((a,b)=>a+b,0);return z<=d&&z>=d-c.at(-1)});
   if(comp(c,d).length!==L.length||R.length<L.length)throw Error('count');
   let mat=R.map(j=>L.map(x=>x.reduce((v,a,i)=>v*pow(nodes[i][j[i]],a,q)%q,1)));
   if(rank(mat,q)!==L.length)throw Error('rank');layers++}
  cases++}}
if(cases!==219||layers!==3228||maxM!==273)throw Error('replay');
```

## Historical crosswalk

- [July apolar symmetric-product and Clebsch–Gordan kernel](https://github.com/eliottcassidy2000/math/commit/76e1e644024c25a754968860b53f595adbe38e0a) uses the kernel of binary-form multiplication to distinguish geometric lifts. Here the same highest-weight rule appears concretely in the row-index recursion; this does not import its Jacobian-conjecture candidate.
- [Binary Pascal forcing chains as symmetric plane partitions](https://github.com/eliottcassidy2000/math/blob/cdad42d981cbb441ed8ddcd271da9f32291b692a/05-knowledge/results/lagrange_pascal_binary_forcing_chains_symmetric_plane_partitions_20261212.md) turns ordered prefix choices into named nested diagrams. Our row paths are another exact nested-interval chain, with a separate birth/death window at every address.
- [Common-root SU(2) quaternion mixed-chirality determinant compiler](https://github.com/eliottcassidy2000/math/blob/5c0395176406b30f39583f56d092153c954ea7bd/research/hadamard-quaternion-bouquet-mixed-chirality-determinant-compiler.md) distinguishes a shared physical evaluation from its representation-theoretic decomposition. The present SU(2)/SL2 weight count prices a single shared direction bank, without transferring the quaternionic observable itself.

This local theorem leaves the source's actual inertia lifting, arithmetic comparison, and global absolute-shtuka existence/descents to be proved. In particular it does not transfer the separate verified Lean target statements to any new field merely by supplying directions.
