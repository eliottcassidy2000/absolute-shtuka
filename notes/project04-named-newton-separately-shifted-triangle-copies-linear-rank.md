# One Newton polygon with separately shifted copies has exact linear rank

Consider g already-named blocks of equal rank d. Each block has one unknown, unbounded, nonnegative integral slope v_i (or ∞ for a zero block). A preprocessor may put **separately shifted copies of the same block** into one comparison operator: multiply a copy by π^t, t a fixed nonnegative integer. No field extension or fractional companion is used. Read only the final Newton polygon. The exact minimum rank in this model is
```
d                 if g=1,
3d(g−1)          if g≥2.
```
Earlier [binary replication and ramified scalar tags](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6acd499ec4d7e299a911c9a7aaaf8208efb44761/notes/project04-named-newton-exact-rank-ramification-tradeoff.md) require all copies of one block to receive the same tag. The [Farey companion model](https://github.com/eliottcassidy2000/math/blob/b68a11dfb4f476f33bdbda6fbab15d9b2bf8ffcc/research/project04-named-newton-farey-companion-rank-law.md) uses different fractional slope classes. Neither bound applies to this model: here entire translated *sets* of integral slopes carry names. The linear rank comes at a price: the tag exponents below grow exponentially; no coefficient-precision or height saving is claimed.

## Lower bound from tiny translated sets

Subtract each block's smallest tag when comparing patterns; any finite collision can be shifted far enough right to accommodate all original smallest tags and nonnegative depths.

- Two one-copy blocks collide by exchanging their positions. A one-copy block and a two-copy block with distinct tags (0,a) collide on the multiset {0,a,2a}: the singleton can sit at 0 or 2a. Two two-copy blocks whose copies have equal tags also collide by exchanging positions.
- Three two-copy blocks with distinct offsets a,b,c>0 (one offset per block, not necessarily distinct across blocks) collide. Use the six positions 0,a,a+b,a+b+c,b+c,c in cyclic order, treating equal positions as separate tokens. Either alternating choice of cycle edges uses one segment of each named offset. Their starts for the offset-a block are 0 and b+c, hence different, but the full multiset of endpoints is identical.

Thus in the presence of a one-copy block there is at most one two-copy block, and it must use equal tags. Without a one-copy block there are at most three two-copy blocks, at most two with distinct shifts and at most one with equal shifts. Every block needs at least one copy. In both cases one can save at most three copies relative to three copies per block.

## Construction: two binary weights and independently tagged triangles

Use a single unshifted copy for block 1 and two unshifted copies for block 2. For each other block i use three copies with offsets 0,3^(2i−6),3^(2i−5) (i starts at 3). In a formal exponent lattice replace the two positive tags of each triangular block by its own independent basis vectors, with Laurent monomials x_i,y_i. Its tag polynomial is 1+x_i+y_i.

**An integer collision lifts to a formal collision.** Pair individual slope tokens at equal integer positions in the two allegedly equal polygons, after dividing multiplicities by d. Form a bipartite multigraph with one vertex for every finite block in each list. An edge records the two paired offsets and hence the difference of the two unknown translations. An integer sum of these differences around a simple cycle is zero. Each tag variable occurs on at most one edge for its left block and one edge for its right block, so its coefficient on that cycle has absolute value at most two. Distinct powers of 3 admit no nonzero relation with coefficients in [−2,2] (the highest power exceeds twice the sum of the smaller powers). Therefore every such cycle relation also holds in the formal lattice. Choose a root translation in each graph component, marked by a separate Laurent variable Z_c, and propagate the offsets along paths; cycle relations make the result well defined. Evaluating the formal exponents at the integer tags and each component root at its original translation gives back the integer lists. Thus it suffices to rule out a formal identity
```
(M_1−N_1)+2(M_2−N_2)+
    Σ_{i≥3} (M_i−N_i)(1+x_i+y_i)=0
```
unless M_i=N_i for every i. Every M_i,N_i is a Laurent monomial or zero (absent block).

**Isolate a triangle and keep the binary leftovers.** Fix i≥3. For every other triangle j, substitute y_j=−1−x_j; initially choose x_j=ζ, y_j=ζ² for a primitive complex cube root of unity ζ. The other triangle polynomials vanish. Retain x_i,y_i and all Z_c as formal variables. On the right of the isolated equation there are at most four monomial terms, two of coefficient modulus 1 and two of modulus 2, with the signed modulus-2 terms being +2 and −2 times cube roots.

If both translations of triangle i are present but their retained exponent vectors differ, the two supports of size three intersect in at most one monomial (the directed differences of {0,e_x,e_y} are distinct). Five or six nonzero terms cannot be matched by four. In the four-term case the overlap canceled, so the remaining four terms all have modulus 1; that would require every leftover term separately to have modulus 1, impossible. If only one translation is present, its three distinct terms all have modulus 1. With at most four leftover terms, there must either be a singleton term of modulus 2 or the two modulus-2 terms must occur together. In the latter case their sum has modulus 0 or 2√3, never 1. So this case too is impossible.

The two exponent vectors therefore agree. If their evaluated phases differ, the three triangle coefficients all have modulus √3, whereas populating three supports with at most four leftover terms forces at least two singleton coefficients of modulus 1 or 2. Hence the phases agree at the cube-root evaluation. Now vary the other x_j in a sufficiently small open neighborhood, still taking y_j=−1−x_j. The coefficient difference on the common translate of triangle i remains smaller than 1/2, while every available singleton leftover coefficient has modulus bigger than 1/2. If that difference were nonzero, again three supports and at most four terms would force a singleton. Therefore the two coefficient functions agree throughout an open set. Unique factorization of the rational monomials in x_j and 1+x_j (zeros and poles at 0 and −1) implies all their exponents coincide. It follows that M_i=N_i as formal monomials, or both are absent.

Apply the argument to each triangle independently and cancel them. The residual single- and double-copy monomials are then determined by the binary coefficients 1 and 2. This proves injectivity for all unbounded named depth lists. The construction uses one plus two plus 3(g−2) copies, matching the lower bound.

## Small replay

The following tests all depth lists up to the indicated bounds and includes ∞ (coded as −1). The proof does not require bounded depths.

```js
function bank(g){
 if(g===1)return [[0]];
 return [[0],[0,0],...Array.from({length:g-2},(_,i)=>[0,3**(2*i),3**(2*i+1)])];
}
function verify(g,maxDepth){
 const S=new Map(),m=bank(g);
 function go(x){
  if(x.length<g){for(let d=-1;d<=maxDepth;d++)go([...x,d]);return;}
  const p=x.flatMap((d,i)=>d<0?[]:m[i].map(t=>t+d)).sort((a,b)=>a-b).join();
  if(S.has(p))throw Error([g,p,S.get(p),x]);S.set(p,x);
 }
 go([]);return S.size;
}
if(String([verify(3,7),verify(4,7),verify(5,5)])!=="729,6561,16807")throw Error("finite replay");
```

The three-copy move is a finite comparison design, not global descent. It resembles a marked triangular chart: after discarding the directions of the three local shifts, a two-copy endpoint matching can change the hidden pairing around a cycle. The third, independently marked shift prevents that ambiguity. It does **not** assert that the rank saving survives a bound on allowed tag exponents or a raw coefficient-height budget.
