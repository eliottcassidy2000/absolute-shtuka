# Exact whole-site fault distance of ordered confluent Ferrers packets

The [confluent Ferrers rank calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfc7ad1f38045594ec91cdf5cd5a847f7bcc51e4/sources/heraclitus-project11-ferrers-confluent-rank-and-diagonal-charts-20261215.md) determines the kernel for a downset of selected Hasse reads in the additive top-digit chart of Project 11. Faults instead delete arbitrary sites, possibly leaving a set that is not a downset. The following computes the worst fault distance, including the cost of losing marked sites with unequal prices. It works over any field; it is not a Smith-loss calculation at colliding residue sites.

## Setup and formula

On axis i, let a_ij be distinct nodes, with positive multiplicities m_ij in **nondecreasing** order as j grows. Keep a finite downset D of site indices j. At a site, one symbol is the entire tensor jet of orders 0 ≤ r_i < m_ij_i, or equivalently the local remainder modulo the coordinate powers (x_i−a_ij_i)^m_ij_i. Allow polynomials spanned by a finite monomial downset U. A site of weight w(j)>0 costs w(j) to erase; assume w is componentwise nonincreasing on D. Uniform weights give the ordinary block distance.

Write M_i(j)=Σ_(k≤j) m_ik. For a monomial index e define its upper shadow within D as

    S_e = {j in D : e_i < M_i(j_i) for every i}.

Discard the e for which S_e is empty. If anything remains, the exact minimum weight of a nonzero codeword is **min_e Σ_(j in S_e) w(j)**. This is also the minimum total price of site erasures that create ambiguity between *distinct* words. In the uniform case a distance d means any d−1 full-site erasures are correctable, or any floor((d−1)/2) adversarial full-site replacements.

## Proof

Repeat each node consecutively m times in the occurrence sequence on its axis. The complete reads above form the downset obtained by expanding D into the resulting rectangular blocks. A monomial exponent lies in that expanded downset exactly when its shadow is nonempty. By the triangular Newton rank argument in the linked work, the observable monomial downset V={e in U : S_e≠∅} maps isomorphically onto the image: its Newton products form a basis, and all other Newton columns map to zero. Thus for the lower bound it suffices to treat a nonzero polynomial in V.

Order exponents lexicographically, giving the last variable the *lowest* priority. Let e be the leading exponent of f. We claim its word weighs at least the weight of S_e, by induction on the number of variables. In one variable, a site is erased from the support only if its full prescribed multiplicity divides the polynomial. A polynomial of degree e can therefore vanish at no more than as many initial sites as the budget e can afford, since those are the cheapest in degree. Removing any given number of sites costs the largest support weight when removing the initial, most expensive sites. This gives the claim for one axis.

For the induction step, the coefficient of x_1^e_1 … x_(d−1)^e_(d−1) in f is a nonzero polynomial g(x_d) of degree e_d. In the site slice at last-axis index j, whenever g survives the local jet, choose one derivative order at that node where g is nonzero. Applying that single derivative evaluation to f yields a polynomial in the other axes whose leading exponent is exactly e'=(e_1,…,e_(d−1)); no higher exponent in those axes occurred in f. Its support is contained in the full word's support in that slice. The induction bound is the e' shadow weight A_j there. Because slices of D are nested and w is nonincreasing, A_j is nonincreasing. The missing slices for g number at most k, where k is the number of initial full multiplicities whose sum is ≤e_d. Discarding the first k values A_j loses the most weight of any k discarded slices. The remaining sum is exactly the weight of S_e.

For sharpness, take the tensor Newton product at exponent e, using the first e_i node occurrences on each axis. Its local tensor jet is nonzero exactly on S_e: outside, a full coordinate power divides one factor; inside, the order of vanishing in every axis is strictly below the marked multiplicity. The product lies in U by downward closure. This proves equality.

## Boundaries and replay

In the two-axis packet with multiplicities (1,2,3) and (1,1), site row lengths (3,2), and U containing 1,x,x², rank is three and block distance is three. Any two complete sites can disappear. The closest ambiguity is x(x−1) when nodes are 0,1,2 on the first axis. It vanishes entirely at the two sites above x=0 but not at either double jet above x=1.

Sorting is a condition on the **actual** site order, not a license to reorder an arbitrary Ferrers mask. A one-axis packet of multiplicities (2,1) and allowed polynomials 1,x already breaks the displayed formula: the predicted distance would be two, but x−a_1 vanishes at the lightweight last node and has distance one. This is separate from the linked clean rank formula, which does not need such sorting. Distinct residues are also essential to using this as a field-level chart: when sites collide in the residue field, use the integral analysis, for example the [scaled Marked Witt Smith computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee2fc33c82b774347554d1880f609d621b5ae852/sources/project11-greedy-scaled-confluent-ferrers-smith.md). Its digit loss and whole-site fault distance are different questions.

The following enumerates 297,563 nonzero words in 1,333 charts, testing both the ordinary and weighted formulae over F₂, F₃ and F₅. Root multiplicity here plays the role of occurrence occupancy in the [residue-tree precision card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), but only the observed field-level jets are recovered. This does not construct a common integral coordinate or prove arithmetic gluing.

```js
function replay(){
const pows=(x,k,p)=>{let a=1;while(k-->0)a=a*x%p;return a;};
const bin=(n,k)=>k>n?0:(!k||k===n)?1:bin(n-1,k-1)+bin(n-1,k);
const shapes=(w,h)=>{const a=[];function go(v,m){if(v.length===h){a.push(v);return;}for(let i=0;i<=m;i++)go([...v,i],i);}go([],w);return a;};
const axes=[[[1,2],[1,2]],[[1,1,2],[1,2]],[[1,3],[2,2]],[[1,2,3],[1,1]]];let tested=0, words=0, best=null;
for(const p of [2,3,5])for(const [X,Y] of axes){if(Math.max(X.length,Y.length)>p)continue;
const sx=X.map((_,i)=>X.slice(0,i+1).reduce((a,b)=>a+b)),sy=Y.map((_,i)=>Y.slice(0,i+1).reduce((a,b)=>a+b)); 
for(const D of shapes(X.length,Y.length))for(const U of shapes(Math.min(4,sx.at(-1)),Math.min(3,sy.at(-1)))){
const sites=D.flatMap((k,j)=>Array.from({length:k},(_,i)=>[i,j]));const E=U.flatMap((k,b)=>Array.from({length:k},(_,a)=>[a,b]));
const shadow=([a,b])=>sites.filter(([i,j])=>a<sx[i]&&b<sy[j]).length;const V=E.filter(e=>shadow(e)>0);
if(!V.length||V.length>5)continue;let found=Infinity, foundWeighted=Infinity;const want=Math.min(...V.map(shadow));
const weight=([i,j])=>(X.length-i)*(Y.length-j);
const wantWeighted=Math.min(...V.map(([a,b])=>sites.filter(([i,j])=>a<sx[i]&&b<sy[j]).reduce((s,v)=>s+weight(v),0)));
const rows=sites.map(([i,j])=>Array.from({length:X[i]*Y[j]},(_,r)=>{const u=r%X[i],v=Math.floor(r/X[i]);return V.map(([a,b])=>a<u||b<v?0:bin(a,u)*bin(b,v)*pows(i,a-u,p)*pows(j,b-v,p)%p);}));
for(let w=1;w<p**V.length;w++){let x=w;const c=V.map(()=>{const a=x%p;x=Math.floor(x/p);return a;});
let s=0, v=0;
rows.forEach((block,i)=>{if(block.some(row=>row.reduce((a,b,i)=>a+b*c[i],0)%p)){s++;v+=weight(sites[i]);}});
found=Math.min(s,found);foundWeighted=Math.min(v,foundWeighted);words++;
}
if(found!==want||foundWeighted!==wantWeighted)throw Error(JSON.stringify({p,X,Y,D,U,found,want}));tested++;
if(sites.length===5&&want===3&&V.length>=3&&!best)best={p,X,Y,D,U,V,sites,want};
}}
return {tested,words,best};
}
console.log(replay());
```
