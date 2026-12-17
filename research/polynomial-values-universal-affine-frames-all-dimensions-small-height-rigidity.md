# Universal affine unit frames: inverse support and sharp height in all dimensions

Extend the [coupled two-coordinate chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/08213f7c56485521a0faa85ff7990cdb5c234c55/research/heraclitus-polynomial-values-coupled-unit-tangent-frame-sharp.md) and [global rank-two classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/309d534acfeec5e53123b1fef3b0a35279077885/research/polynomial-values-universal-two-affine-unit-frame-global-rigidity.md). Retain n coordinate functions x_i and add affine functions. At every prime and every integral point require n functions with unit values and a unit gradient determinant.

**The minimum auxiliary count is n.** At the origin only auxiliaries can be units. With exactly n auxiliaries their constants are all ±1 and their gradient matrix A is unimodular, because the same full minor must work there at every prime. Normalize constant signs so the functions are 1+A x. Modulo 2, each of the 2n functions is nonconstant and is nonzero at exactly half the points. The average active count is n and the pointwise requirement is at least n, hence the active count is always n. The distinct nonconstant Walsh characters are orthogonal, so each binary linear part in the originals must be cancelled exactly once by its opposite constant among the auxiliaries. Thus A mod 2 is a permutation matrix. Relabel auxiliary rows to align it with the identity.

**Inverse support is transposed support, with the same prime divisors.** At the point with only x_j=-1/A_ij, over any prime not dividing a nonzero A_ij, the i-th auxiliary vanishes. The other d available slots must all be active; in particular two nonzero entries in column j cannot be equal modulo p unless both vanish modulo p. Substituting e_j for the missing row i gives determinant ±det(A)(A⁻¹)_ji. Hence A_ij≠0 implies (A⁻¹)_ji≠0 and every prime divisor of that inverse entry divides A_ij. For the converse, evaluate at the common zero of the auxiliary functions. The vector v=A⁻¹·1 must have entries ±1, since all original functions must be units. Interchange original and auxiliary coordinates via y=1+A x. Multiplying the old x_i functions by signs gives a new chart with auxiliary matrix −diag(v)A⁻¹ and normalized constants. Applying the same argument to it gives the converse nonzero and prime-divisor implications.

In particular the off-diagonal directed support of A has no edges between distinct strongly connected components. Put the components in topological order. A and A⁻¹ are block upper triangular in that order. Any edge in a strict upper block would require a nonzero inverse entry in the strict lower block, contradiction. This makes independent smaller charts exactly blockwise, not merely up to an abstract real change of basis.

**The first possible coupled height is four, in every dimension n≥2.** Normalize each diagonal sign to positive (coordinate signs are harmless). At height ≤3, each diagonal is 1 or 3. An off-diagonal in its column can only be 0 or +2: an entry −2 collides with the diagonal at 3 or 5 respectively, when both are nonzero. A column cannot contain two entries +2, as they collide at any odd prime. Thus each strongly connected component of size greater than one must be a directed cycle with every off-diagonal edge weight 2. On a cycle of length l with k diagonal 3s the determinant is 3^k − (−2)^l and must be ±1. Odd l is impossible. For even l≥4, reduction mod 8 forces k even and 3^k=2^l+1, impossible as these are distinct positive squares differing by one. For l=2 the only case is k=1. The diagonal entry 1 then has inverse cofactor ±3, contradicting the inverse prime-divisor law. So no coupled chart has height ≤3. A rank-two coupled chart of height 4 plus ordinary singleton shifts attains the bound in any n≥2.

**In rank three, through height eight, no connected frame occurs.** Exact enumeration at height eight gives only the normalized identity and six copies of one coupled two-dimensional block and a singleton. The filter below tests necessary primes and is sufficient because each output is already proved universal in rank two; no large-prime extrapolation is needed. This last bound is finite, not a classification of all higher-rank frames.

```js

const det=([a,b,c,d,e,f,g,h,i])=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
const inds=Array.from({length:8},(_,m)=>[0,1,2].filter(i=>m>>i&1));

function check(A,q){
 const bad=inds.map((J,j)=>inds.map((R,r)=>{switch(J.length){
 case 0:return false;
 case 1:return !R.some(u=>A[3*u+J[0]]%q);
 case 2:return !R.some(u=>R.some(v=>u<v&&(A[3*u+J[0]]*A[3*v+J[1]]-A[3*u+J[1]]*A[3*v+J[0]])%q));
 default:return R.length<3;}}));
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++){
 const J=(!x?1:0)+(!y?2:0)+(!z?4:0);if(!J||J===7)continue;
 let R=0;for(let i=0;i<3;i++)if((1+A[3*i]*x+A[3*i+1]*y+A[3*i+2]*z)%q)R|=1<<i;
 if(bad[J][R])return false;
 }return true;
}
function search(B,ps,dense=true) {
 const even=[],odd=[];for(let v=-B;v<=B;v++)if(v%2===0){if(v||!dense)even.push(v);}else if(v>0)odd.push(v);
 let A=[],c=0,g=[],counts=Array(ps.length).fill(0);
 function go(j){if(j<9){for(let v of j%4===0?odd:even){A.push(v);go(j+1);A.pop()}return;}
 if(Math.abs(det(A))!==1)return;c++;
 for(let i=0;i<ps.length;i++){if(!check(A,ps[i]))return;counts[i]++;}
 g.push([...A]);
 }go(0);return {B,c,counts,g};
}
const out=search(8,[3,5,7,11,13,17,19],false);
if(out.c!==226153||out.g.length!==7)throw Error('census');
const block=(i,j,b,c)=>{const A=[1,0,0,0,1,0,0,0,1]; A[4*i]=A[4*j]=3;A[3*i+j]=b;A[3*j+i]=c;return A.join();};
const targets=new Set(['1,0,0,0,1,0,0,0,1']);
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){targets.add(block(i,j,2,4));targets.add(block(i,j,4,2));}
if(!out.g.every(A=>targets.has(A.join())))throw Error('unexpected frame');
```

Only the finite-place unit selector is addressed; neither the imported height estimate nor a global geometric interpretation follows.
