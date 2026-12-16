# One wrong Project 04 sign report plus one erasure: small ranks and the extremal odd caps

Assume the rational base is known, all named character coefficients are nonzero and calibrated relative to each other, and the common scalar is unknown. [Hardy's large-rank distance-four budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50439ba488bed4855467b7e11ca2c0877af157ee/sources/project04-binary-projective-sharp-distance-four-large-ranks.md) supplies the general upper and lower rules for first feasible syndrome rank at least seven. This completes the finite small-rank part and classifies the top two odd-length extremizers at fixed syndrome rank.

For ranks r=3,...,25 the exact minimum label lengths are
```
8,10,12,12,14,15,16,16,18,20,20,22,22,24,24,26,26,28,28,30,31,32,32.
```
Ranks 1 and 2 cannot attain distance four.

At any fixed syndrome rank s≥8, set u=2^(s−4). The largest possible **odd** length is 5u−5. At each of lengths 5u−5 and 5u−7, all optimum-size syndrome configurations are equivalent under an invertible linear change of syndrome coordinates. In a fixed pentagon preimage, respectively u^4 and 5u^4(u−1)(u−2)/6 subsets meet these conditions.

## Syndrome model and small-rank exclusions

As in the linked character model, the signal code is the affine evaluation code. Its dimension is r+1 and it contains the all-one word. A full-rank parity-check matrix with s rows needs distinct nonzero columns, no triple summing to zero, and total column sum zero. Also ensure that each nonzero functional on the syndrome space is nonzero on at least four columns: this guarantees rank and no weight-two dual word, hence physically distinct character labels. These are sufficient for distance four, i.e. correction of one wrong report plus one erased label. No distance protection for the nuisance scalar is claimed.

A sum-free column set has at most 2^(s−1) points by disjoint translation by any one of its columns. At this density's even length minus two it cannot have zero sum: by [Davydov–Tombak's structure theorem](https://www.mathnet.ru/php/archive.phtml?jrnid=ppi&option_lang=eng&paperid=669&wshow=paper), it must lie in a nonzero hyperplane coset, and the two omitted distinct points cannot sum to zero. See [Lev, Theorem 1′](https://math.haifa.ac.il/seva/Papers/SFF5n.pdf#page=2) for the quotient formulation. In syndrome rank five all odd first candidates are above density 5/16 and hence affine-coset sets, impossible with zero sum and odd cardinality. In rank six the smallest odd first candidate is 19, above 18. The same structure theorem forces a noncoset cap of that size into a five-point rank-four cap preimage (quotient rank five or more gives bound at most 18). Any noncoset rank-four five-point cap is a circuit: a functional taking value one on all points fails to exist exactly if some odd subset sums to zero, which must use all five since sizes one and three are impossible. In this preimage an odd zero-sum set must use an odd number from all five fibers, whose size is four each; its length is therefore at most 15. This excludes every odd first candidate at rank six.

The remaining finite attainments are the explicit deterministic witness search below. It verifies, rather than assumes, that each selected bank is sum-free (by restricting the search to an affine coset or the preimage of a five-circuit cap), has zero sum, and has at least four columns outside every linear hyperplane. The capacity lower bound and exclusions above prove exactness.

## The two extremal odd shapes

The quotient theorem places a large noncoset cap inside a quotient cap of rank k≥4, with at most (2^(k−2)+1)2^(s−k) columns. For k≥5 this is at most (9/2)u. Both target odd lengths exceed that when s≥8; they also cannot lie in a hyperplane coset because they sum to zero. Hence the quotient rank is four and its cap is a five-circuit. Write the preimage as C×U with |U|=u.

Odd length and zero projection force odd cardinality in every fiber. Since u is even, one must omit at least one point in each fiber. At length 5u−5 exactly one point is omitted per fiber. Their U-components have xor zero; four are freely chosen and the fifth is forced. A linear shear along U simultaneously sends these five omitted points to their fiber zeros, because the only relation among the five projected vectors is their sum. This proves the first orbit and count.

At length 5u−7 the omitted multiplicities are 3,1,1,1,1. The four singleton fibers are a basis of the projected rank-four space, so use a shear to send their omissions to zero. The omitted triple in the fifth fiber then has U-sum zero and is exactly the three nonzero points of a two-dimensional subspace. A linear change inside U sends it to any other such subspace; the five circuit labels can also be permuted. Before normalizing there are five choices of the triple fiber, u^4 singleton choices, and (u−1)(u−2)/6 triples of any specified sum. Both constructions satisfy the distinct-label condition: a hyperplane containing U leaves at least two whole projected fibers outside, and a hyperplane cutting U contains at most half the preimage. The residual counts exceed four. The bound 5u−5 for any odd length follows because all larger odd candidates are also in the same quotient regime or impossible.

## Finite witness replay

```js
function ok(S,s){
 if(new Set(S).size!==S.length||S.reduce((p,q)=>p^q,0)!==0)return false;
 const b=Array(1<<s).fill(0);for(let i=1;i<b.length;i++)b[i]=1-b[i&(i-1)];
 for(let ch=1;ch<b.length;ch++){let h=0;for(let x of S)h+=b[x&ch];if(h<4)return false;}
 return true;
}
function choices(s,n){
 const W=1<<(s-1), odd=n%2;
 let C=odd?[1,2,4,8,15].flatMap(x=>Array.from({length:1<<(s-4)},(_,i)=>(x<<(s-4))+i)):Array.from({length:W},(_,i)=>i+W);
 if(n===C.length&&ok(C,s))return ["full",C];
 let state=((s<<16)|n)>>>0;
 function rand(){state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;}
 for(let q=0;q<30000;q++){
   const a=C.slice();for(let j=0;j<n-1;j++){const k=j+rand()%(a.length-j);[a[k],a[j]]=[a[j],a[k]];}
   const S=a.slice(0,n-1),v=S.reduce((a,b)=>a^b,0);
   if(C.includes(v)&&!S.includes(v)&&ok([...S,v],s))return [q,[...S,v]];
 }
 throw Error([s,n]);
}
function opt(r){
 const k=r+1;let s=1;while(k+s>2**(s-1))s++;let n=k+s,u=2**(s-4),W=2**(s-1);
 let pass=n%2? (s>=7&&n<=5*u-5):n!==W-2;
 if(!pass){s++;n++;}
 return [r,s,n,choices(s,n)[0]];
}
const T=Array.from({length:23},(_,i)=>opt(i+3));
if(T.map(x=>x[2]).join()!=="8,10,12,12,14,15,16,16,18,20,20,22,22,24,24,26,26,28,28,30,31,32,32")throw Error("small budgets");
console.log(T);
```

This is a model of local sign readout; it does not establish that an arbitrary geometric section realizes those character slots or supply Frobenius gluing. Archive comparisons: odd-prime Newton erasure lanes, weighted Ferrers certificates, and primitive-root codebook palettes. The sum-zero requirement here comes from the common scalar, not from any of those analogies.
