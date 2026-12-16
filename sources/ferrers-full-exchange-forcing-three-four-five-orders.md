# Three, four, and five valuation orders: exactly when the complete exchange graph is forced

Fix the complete primitive exchange graph on n vertices, a deletion budget r, and put k=r+1 and d=n−k−1. Assume d≥1. Use the [same-fault filtration comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b8e5017b120f0c38b882d0910b2d8de0c08082d7/sources/ferrers-two-prime-exact-arbitrary-fault-reserve.md): the retained bank must agree with the full graph after the very same faults in all prime orders. That theorem prices the minimum simultaneous bank for two orders. Here we price the opposite extreme for more orders: **when can the orders force every one of the binomial(n,2) edges?**

| Number of strict valuation orders | Exactly when some orders force the full graph |
|---:|---|
| 2 | Never, for d≥1 |
| 3 | n≥3d |
| 4 | n≥ceil(5d/2) |
| 5 | n≥ceil(9d/4) |

Here d is the length of the suffix following the first k+1 vertices in each order. With n=5 and one fault, d=2: four orders can force every edge but three cannot. With n=7 and two faults, d=3: five orders can force every edge but four cannot. The original tetrahedron is the d=1 three-order case.

## From filtration cuts to a tail transversal

An edge can be omitted **by itself** exactly when it meets every suffix. If an order puts both endpoints in its first k+1 positions, that prefix must be complete. Conversely, in each order where the edge meets its suffix, only its later endpoint loses an earlier neighbor. Its rank is at least k+1, so it still has at least k earlier neighbors, as the quota requires. Thus the full graph is forced iff no pair of vertices meets all suffixes. Equivalently the initial (k+1)-subsets form a covering of all vertex pairs by (k+1)-subsets. For an arbitrary number of orders the minimum number forcing the full graph is therefore exactly the covering-design number C(n,k+1,2).

Write the membership type of a vertex as the set of suffix indices containing it. Each index occurs exactly d times, and no two types may have union equal to all indices. Discard empty membership types in the lower bound; add them for padding in the construction.

## Three and four orders

With three indices a vertex belonging to two suffixes can be paired with one in the remaining suffix. Thus all suffixes must be disjoint; the bound 3d follows and is attained. With four indices every type has size at most two. The types of size two are pairwise intersecting edges on four indices, hence lie in a star or a triangle. In a star there are at most d occurrences of pairs; in a triangle at most floor(3d/2). Since the total incidence count is 4d, the latter yields n≥ceil(5d/2). Attain it by distributing pairs as evenly as possible on a triangle, filling any deficit with singletons, and taking the fourth suffix entirely singleton.

## Five orders: the two-leaf construction is optimal

Types have size at most three. Without triples, n≥ceil(5d/2). The complements of the triple types are pairwise intersecting edges: disjoint complements would give two triples covering all five indices. Hence they lie in a star or a triangle.

If they are the three edges of a triangle, every triple includes precisely one triangle index, and every double containing two triangle indices is forbidden by a complementary triple. Thus every vertex covers at most one of those three indices, requiring n≥3d.

Otherwise choose a star center a, write l for its number of leaves, and x for the total number of triple vertices. All triples omit a, omit exactly one leaf, and include every index outside the star. No double of type {a,leaf} is allowed. Counting all incidences always gives n≥(5d−x)/2. Refine this by l:
* l=1: the center and the leaf need 2d distinct nontriple vertices, so n≥2d+x. Combining gives n≥7d/3.
* l=2: the two leaves need 2d incidences, of which triples supply x. The d vertices containing a do not supply any. Thus n≥x+d+(2d−x)/2=2d+x/2. Combining gives n≥9d/4.
* l=3: just one index u is outside the star. At most d−x of the d vertices containing a can pair with u; at least x are singletons. The incidence count is at most 2n+x−x, giving n≥5d/2.
* l=4: all d vertices containing a are singletons, and 3x≤4d. Thus 5d≤2n+x−d gives n≥7d/3.

For equality use suffix labels a,b,c,u,v. At d=4 take one triple {b,u,v}, one {c,u,v}, two pairs {a,u}, two pairs {a,v}, and three pairs {b,c}. This gives nine vertices. Add copies of this block and use the residue blocks in the replay for d≡1,2,3 mod 4. All blocks use the same permissible types, so concatenation retains the pair-covering restriction, and their sizes add to ceil(9d/4).

Every specified suffix arrangement extends to strict valuation orders at distinct primes by assigning increasing exponents in each order. This gives an exact result in the primitive exchange model, not a global absolute-shtuka lift.

```js
const pop=x=>{let t=0;for(;x;x&=x-1)t++;return t;};
function types(m,d){
 if(m===3)return [1,2,4].flatMap(x=>Array(d).fill(x));
 if(m===4){const q=d>>1,L=[...Array(q+d%2).fill(3),...Array(q).fill(5),
   ...Array(q).fill(6),...Array(d%2).fill(4),...Array(d).fill(8)];return L;}
 const base=[26,28,9,9,17,17,6,6,6],rest=[[],[26,1,4],[26,9,17,6,4],[26,28,9,17,1,6,6]];
 return [...Array(Math.floor(d/4)).fill(base).flat(),...rest[d%4]];
}
for(let m=3;m<=5;m++)for(let d=1;d<=128;d++){
 const T=types(m,d),N={3:3*d,4:Math.ceil(5*d/2),5:Math.ceil(9*d/4)}[m];
 if(T.length!==N)throw Error("cost");
 for(let j=0;j<m;j++)if(T.filter(x=>x>>j&1).length!==d)throw Error("suffix size");
 for(let i=0;i<N;i++)for(let j=0;j<i;j++)if(pop(T[i]|T[j])===m)throw Error("omittable edge");
}
```
