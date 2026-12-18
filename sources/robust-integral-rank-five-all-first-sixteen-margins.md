# Rank-five robust integral gluing: exact lengths through margin sixteen

In the [integral lattice recovery model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bae344d0c784a2796f2dceb2d55ffd50db8d61e/sources/robust-integral-lattice-gluing-sharp-ranks-through-four.md), let r=e+2t+1 be the required number of columns outside every prime-field hyperplane, for e erased and t wrong reports. The minimum number of rank-one reports in rank five, for r=1 through 16, is:
```
r:  1  2  3   4   5   6   7   8   9  10  11  12  13  14  15  16
n:  5  6  9  10  13  14  15  16  20  21  23  24  27  28  30  31
```
The binary Griesmer length is missed by one precisely at margins 3, 4, 5 and 6 in this block. An independent [tournament construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23f8d7561b789863bc3da1035da5fb77ee3fb53d/sources/robust-rank-five-margins-three-four-tournament.md) gives margins 3 and 4. Here the ten-column bank uses affine cube sites and has an integral basis in each of its 120 seven-subsets. Margins 5 and 6 fail already over F2; the failure is not a cross-prime phenomenon.

## Lower bounds

Modulo 2, the row span is a binary linear code of dimension five and distance ≥r. The [Griesmer bound](https://www.bitsavers.org/pdf/ibm/IBM_Journal_of_Research_and_Development/045/ibmrd0405M.pdf#page=1) gives the displayed minima except at r=3,4,5,6.

- A length-eight distance-three code would have a rank-three parity check with eight distinct nonzero columns, but there are only seven. For length nine and distance four, the rank-four parity-check columns form a sum-free set S of size nine in F2^4: no two distinct columns sum to a third. For any s∈S, the sets S and s+S are disjoint (including the case s+s=0). This forces |S|≤8.
- A length-twelve distance-five code extends by parity to an even length-thirteen distance-six code. Any length-thirteen distance-six code punctures to length twelve with distance at least five and dimension still five, so it suffices to rule out the **even** case. Its generator matrix has no zero column and no repeated columns: shortening at a zero would leave [12,5,6], and shortening at two repeated columns would give at least [11,4,6], both impossible by Griesmer. A weight-ten word is impossible: projection to its three complementary coordinates has kernel at most the line of the word, since a second independent vector supported in the ten coordinates and its translate by that word would both need weight at least six. But this projection would have rank at least four. Thus the nonzero weights are 6, 8 and 12. Write their counts as A,B,C. The total and the first two ordered coordinate counts give A+B+C=31, 6A+8B+12C=13·16, and 30A+56B+132C=13·12·8. Each distinct column pair is independent over F2, which justifies the last double count. Eliminating gives C=4/3, impossible.

## Constructions over all primes

For margins one and two use a basis, then adjoin its sum. For four, use columns (1,x) at the affine cube masks 1,2,3,4,5,6,8,9,10,12. Every seven columns contain a determinant-one basis by the integer replay below. Dropping one column gives margin three. For margins 5 through 8, from the full 16-column affine cube retain any r+8 columns: a genuine affine hyperplane intersects the full cube in at most eight by pivoting in one varying coordinate (or the linear form is constant nonzero).

For margins 9 through 16 begin with the 31 nonzero binary vectors. Use the deletions in the replay from two disjoint coordinate subspaces of dimensions three and two, an optional extra point, or smaller coordinate subspaces. Over F2 a nonzero test can lose at most 2^(j−1) from a deleted j-dimensional linear subspace, and at most one per additional point. This gives all listed margins. For odd p, a hyperplane with at least three nonzero coefficients contains at most 11 nonzero binary vectors: pick three such variables and fix the other two, and each resulting equation has at most three Boolean solutions. If there were four, both choices of each of the two nonpivot bits would always permit the pivot to be either zero or one. The four demanded pivot values have the form b,b+u,b+v,b+u+v with u and v nonzero; being restricted to two symbols forces u=v, and in odd characteristic b+2u is a third. Counting the four assignments of the other two variables gives at most twelve points including zero. With one or two nonzero coefficients the only exceptions above eleven are coordinate-zero or coordinate-equality hyperplanes, whose Boolean traces are exactly the binary ones. For r≥9 every listed budget has n−r≥11, so the odd-field and binary tests together suffice. The full block can be concatenated to add 16 margin and 31 reports, exact by Griesmer whenever the remaining margin is not 3,4,5,6. We do not claim a lower defect of one in later blocks.

```js
const F=Array.from({length:31},(_,i)=>i+1),E=[1,2,4,8,16],A=F.filter(i=>i>=16),U=[1,2,3,4,5,6,7],V=[8,16,24],C=[1,2,3,4,5,6,8,9,10,12].map(x=>x|16);
const rm=L=>F.filter(x=>!L.includes(x));
const banks=[E,[...E,31],C.slice(1),C,...[13,14,15,16].map(n=>A.slice(0,n)),rm([...U,...V,9]),rm([...U,...V]),rm([...U,8]),rm(U),rm([1,2,3,4]),rm([1,2,3]),rm([1]),F];
function min(S,p){let w=S.length;for(let i=1;i<p**5;i++){let a=[],x=i;for(let j=0;j<5;j++){a.push(x%p);x=Math.floor(x/p);}let v=0;for(const c of S)if(a.reduce((s,u,j)=>s+u*(c>>j&1),0)%p)v++;if(v<w)w=v;}return w;}
for(let r=1;r<=16;r++)for(const p of [2,3,5,7])if(min(banks[r-1],p)<r)throw Error([r,p]);

function det(B) {
 if(B.length===1)return B[0][0];let ans=0;
 for(let j=0;j<B.length;j++)if(B[0][j]){
  ans+=(j%2?-1:1)*B[0][j]*det(B.slice(1).map(a=>a.filter((_,i)=>i!==j)));
 }
 return ans;
}
let census=0;
for(let m=0;m<1024;m++){
 const T=C.filter((_,i)=>((m>>i)&1)!==0);
 if(T.length!==7)continue;
 const mat=T.map(x=>Array.from({length:5},(_,i)=>x>>i&1));
 let ok=false;
 for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){
  if(Math.abs(det(mat.filter((_,i)=>i!==a&&i!==b)))===1)ok=true;
 }
 if(!ok)throw Error("no integral basis");
 census++;
}
if(census!==120)throw Error("coverage");

```

This recovers the marked integral lattice. It does not bound the height of its generators or establish Frobenius transport.
