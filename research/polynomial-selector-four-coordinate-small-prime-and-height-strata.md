# Four-coordinate selectors: F5 block structure, F7 rank maximum, and height-three integral failure

This combines [the mod-5 selector census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e3f02de0c7aaf7a5d70439ce87cd3d705c20533/research/polynomial-values-four-coordinate-selector-mod-five.md), [the first bad prime 7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/76b7a059419ecb7f4684aace2d7a9b61f95e970a/research/polynomial-values-four-coordinate-first-obstructing-prime-seven.md), and the [marked rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1fdc2782f0ccaa9ba5bc84aeeae3f6907a31f74/research/polynomial-values-selector-rank-distribution-mobius-gluing.md). The old tests mean: row sum one, distinct nonzero entries in each column of A and A⁻¹, and equality of the supports of A and (A⁻¹)^T.

## F5: no connected cases

The 1,104 passing matrices have exactly six row/column permutation classes. They are precisely direct sums obtained from the two 2×2 blocks [2,4;3,3], [2,4;4,2] and singleton [1], using total size four. The canonical flattened arrays and orbit sizes are:
     
    0001001001001000 : 24
    0001001024003300 : 288
    0001001024004200 : 144
    0024003324003300 : 288
    0024003324004200 : 288
    0024004224004200 : 72

Thus the small-prime safety coincides with actual block decomposition, not just a full-grid check. In a normalized 2×2 block the zero-support and one-coordinate cases follow directly from the original tests, and the two nonzero original coordinates trivially give a basis. The block sum then preserves the selector.

To reproduce the F5 orbit counts, in the mod-5 census append a copy of A at `pass++` and return the collected list. Replace each passing array by the lexicographically smallest flattening over its 24 row and 24 column permutations, and count equal strings.

## F7: sharp maximum of five bad residues

The exact maximum number of bad points over F7 is **five out of 2401**. To cover every row/column permutation orbit, choose a row whose sorted list of values is lexicographically minimal among the sorted rows. Permute its columns to put that row in ascending order, then sort the rows lexicographically. The chosen row is now first: every other row is at least its own sorted row. Distinct passing rows cannot coincide because no row is zero and a repeated row would repeat a nonzero column entry. Thus it suffices to scan increasing row tuples with first row nondecreasing; further duplicate orbit representatives do not affect the maximum.

This cover has 4,627,677 forward candidates and 546 representatives passing the inverse tests. The matrix
     
    0 1 1 6
    2 3 6 4
    4 6 2 3
    6 4 4 1
     
has rank law 2396+5u. This max concerns every normalized F7 matrix satisfying the tests, not just dense matrices. An independent dense maximizer from the search is [6,3,2,4; 2,4,6,3; 4,5,5,1; 5,1,4,5]. At point (0,0,5,6) its auxiliary values are (0,0,4,2) and the complementary minor is 4·1−5·5=−21.

## The missing joint minor can be permanently zero over Z

Here is a dense unimodular example at the smallest possible coefficient height **3** for a dense integral array passing both column tests over Q:
     
    A = [-2,-2, 3, 2;  2, 3,-3,-1;  3, 1,-1,-2; -3,-1,2,3]
    B = [-5,-3,4,5; 8,5,-5,-7; 7,4,-4,-6; -7,-4,5,7]
     
B=A⁻¹, det A=−1 and the rows sum to one. Both arrays have full support and distinct entries in each column. At the same integral point x=(0,0,1,−2), y=(0,0,4,−3), the remaining tangent rows on the first two coordinates are (3,1) and (−3,−1). The rank obstruction persists at **every prime**, since reduction can erase more available rows but cannot restore rank. The old tests pass at all primes outside {2,3,5,7,11,13}, as is checked by the nonzero entries and within-column differences. The height bound is exact in the stated dense setting: height one cannot yield four distinct nonzero integer entries, and at height two every column would have to be a permutation of (−2,−1,1,2). Then the sum of all entries is zero, contrary to row-sum-one normalization.

One can also keep the prime-seven obstruction inside an integral unimodular frame. Use
     
    A7 = [-8,-4,9,4; -5,4,6,-4; -3,-9,5,8; -2,-6,4,5].
     
It has determinant 1, reduces to the dense maximizer above, and its lower-left minor vanishes identically. The rational marked point x=(0,0,−2/15,1/20) has y=(0,0,11/15,43/60), so it too fails over Q and after reduction at 7. The rational height-three construction and the prime-seven lift answer different questions; no minimal height is claimed for a lift retaining the prime-seven tests.

## F7 replay

Use `count` from the marked rank law and append the following:

```js
function scan(p){const m=x=>(x%p+p)%p,V=[...Array(p).keys()],inv=V.map(x=>V.find(y=>x*y%p===1)),rows=[];
 for(const a of V)for(const b of V)for(const c of V)rows.push([a,b,c,m(1-a-b-c)]);
 const A=[],bits=[0,0,0,0];let checked=0,passing=0,example=null,pop={},maxBad=0,maxExample=null,maxbadPerPrime={};
 function check(){
   checked++;const B=A.map((r,i)=>[...r,...r.map((_,j)=>+(i===j))]);
   for(let i=0;i<4;i++){let j=B.findIndex((r,j)=>j>=i&&r[i]);if(j<0)return;
    [B[i],B[j]]=[B[j],B[i]];const z=inv[B[i][i]];
    for(let k=i;k<8;k++)B[i][k]=B[i][k]*z%p;
    for(let j=0;j<4;j++)if(j!==i){let a=B[j][i];for(let k=i;k<8;k++)B[j][k]=m(B[j][k]-a*B[i][k]);}
   }
   for(let i=0;i<4;i++){let seen=0;for(let j=0;j<4;j++){let y=B[j][4+i];if(!!y!==!!A[i][j]||y&&(seen>>y&1))return;if(y)seen|=1<<y;}}
   passing++;
   let S=1,E=0,old=0;while(old!==S){old=S;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(A[i][j]){if(S>>i&1)E|=1<<j;if(E>>j&1)S|=1<<i;}}
   const key=[S===15,A.flat().filter(Boolean).length].join();pop[key]=(pop[key]??0)+1;
   const F=count(A,p);const b=p**4-Number(F[0][0]);
   if(b>maxBad){maxBad=b;maxExample={A:A.map(r=>r.slice()),B:B.map(r=>r.slice(4)),F};}
 }
 function walk(from){if(A.length===4){check();return;}
  for(let j=from;j<rows.length;j++){const r=rows[j];if(!A.length&&r.some((v,i)=>i&&v<r[i-1]))continue;
   let flag=false;for(let i=0;i<4;i++)if(r[i]&&(bits[i]>>r[i]&1)){flag=true;break;}if(flag)continue;
   for(let i=0;i<4;i++)if(r[i])bits[i]^=1<<r[i];
   A.push(r);walk(j+1);A.pop();for(let i=0;i<4;i++)if(r[i])bits[i]^=1<<r[i];}}
 walk(0);return {checked,passing,pop,maxBad,maxExample};
}
const q=scan(7);
if(q.checked!==4627677||q.passing!==546||q.maxBad!==5)throw Error("census");
```

The full rank law and the small-prime exceptions cannot be inferred from entry and cofactor support alone. These are finite-selector and integral comparison facts, not the missing absolute-shtuka height theorem.
