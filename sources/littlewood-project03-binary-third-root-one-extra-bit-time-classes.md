# One extra precision bit lifts the binary time bank from mod 4 to mod 8

Let (x_1,x_2,x_3) be distinct odd 2-adic units and (y_n=sum_i a_i x_i^n). We recover the integral (a_i) modulo (2^t), (tge1). Write (D=max_isum_{j
e i}v_2(x_i-x_j)), the clean three-sample inverse loss. For **every** such triple and every finite set of nonnegative times:

* At precision (t+D), recovery holds exactly when **three mod-4 classes** occur.
* At precision (t+D+1), recovery holds exactly when **both parities and three mod-8 classes** occur.

In particular, for (e) arbitrary wrong samples and (h) marked erasures, put (d=2e+h+1). At the extra bit, the sharp fixed budget is **(2d) for (dge2)**, and 3 for (d=1). At clean precision it is (2d+mathbf1_{d	ext{ odd}}). Thus one wrong sample drops from seven reads to six, for example at times 0 through 5; two wrong samples drop from eleven to ten. One extra bit saves precisely one read when (dge3) is odd.

This sharpens the [clean-precision binary exception](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md) and the [clean all-noise fixed budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md). The [Lean reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Edition/P/Roth/E/ExponentialPolynomialInitialVanishing.lean#L148-L172) concerns exact initial vanishing. This is an external noise model, not a change to the proof or an identification of an absolute shtuka.

## Proof

Work in the recurrence ring (R=mathbb Z_2[X]/prod (X-x_i)), with basis (1,X,X^2). A time is the row (X^n); shifting all times is harmless because (X) is a unit and the shift multiplies each coefficient by a unit. Let (V) be the evaluation matrix of the basis. Its scaled inverse (Z=2^D V^{-1}) is integral: by Lagrange interpolation each row has denominator (prod_{j
e i}(x_i-x_j)) and its numerator is monic of degree two. Every such numerator reduces to (X^2+1) modulo 2. Thus the middle column of (Z) vanishes mod 2, and the last has a unit entry.

Modulo 2, the four powers of (X) are periodic, and are the four columns of the binary single-parity relation: any three are a basis. The latter implies recovery at the clean loss. Two same-parity classes cannot recover at even one extra bit, since the full parity progression is an ordinary power bank for roots (x_i^2); its exact loss is
[
D_2=max_isum_{j
e i} v_2(x_i^2-x_j^2)ge D+2 .
]
A single class mod 4 similarly has loss (D_2+2), since (v_2(x_i^2+x_j^2)=1). The first three times of either progression attain those losses and all later ones are in their integral row span.

For opposite parities translate one time to 0. An odd exponent has coefficient of (X) equal to 1 modulo 2, because its row is either (X) or (1+X+X^2) there. Write (e_j) for the elementary symmetric functions of the three nodes. The coefficients of (X,X^2) in (X^4) are (e_3-e_1e_2,e_1^2-e_2), respectively (0,2) modulo 4: (e_2equiv3), (e_1equiv3+2sum (x_i-1)/2), and (e_3equiv1+2sum (x_i-1)/2) modulo 4. Also (X^4equiv1) modulo 2, hence (X^8equiv1) modulo 4.

If two times in the same parity differ by 2 modulo 4, adding one time of the other parity gives three mod-4 classes. Otherwise, with both parities and at least three mod-8 classes, two times of the same parity differ by 4 modulo 8. Take those and an opposite-parity time. After shifting, the rows (1,X^{4mod8},X^{m odd}) have determinant of valuation exactly 1 by the preceding coefficient check. Their inverse therefore costs at most one extra digit.

For the converse, with only two opposite-parity classes mod 8, shift to classes 0 and an odd (b). In recurrence coordinates choose an integral column (w) with (w_0=0,w_2=1) and pick (w_1) to annihilate (X^b), possible because its coefficient of (X) is a unit. The vector (Zw) has a unit entry because the middle column of (Z) is even. It gives sample values divisible by (2^{D+2}) throughout those two mod-8 classes, since rows there equal (1) or (X^b) modulo 4. Multiplying by (2^{t-1}) exhibits loss at the extra-bit precision. The same proof modulo 2 handles two opposite-parity classes modulo 4 at clean precision (or use that an entire opposite-parity two-class mod-4 bank has exact loss (D+1) by the sufficient three-row test above). This proves both finite-set tests.

## Distance and optimal banks

At clean precision the largest indistinguishable number of readings is the sum of the two largest mod-4 counts. At one extra bit it is (max(E,O,a+b)), where (E,O) are the total even and odd counts and (a,b) are the largest counts of one mod-8 residue of each parity. Indeed every bad set is contained in one whole parity or in a union of two opposite mod-8 classes, and each of these supports has an ambiguity by the preceding proof. Subtract the largest bad count from the total to obtain exact distance between distinct coefficient targets (minimizing over their lifts). Distance at least (d=2e+h+1) is necessary and sufficient for the mixed noise model.

Since (max(E,O)gelceil L/2ceil), (Lge2d) at the extra bit. For (dge2), the consecutive bank 0 through (2d-1) has (E=O=d) and (a+ble2lceil d/4ceille d). For (d=1), fewer than three rows have an integral primitive kernel. At the clean precision, balancing the four counts gives largest possible distance (2q+max(0,r-2)) at length (4q+r) with (0le r<4); the stated inverse budget follows.

The phase refinement is the same type of distinction as the [residue-tree precision register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): distinguishing the next digit refines the allowed marks without indiscriminately removing all same-parity collisions. Here the extra digit helps exactly when a same-parity pair separates in the refined mod-8 chart and an opposite-parity read is present.

## Exact integer replay

The largest Smith exponent of a rectangular three-column bank is the minimum valuation of its three-minors minus that of its two-minors. This replays 39,270 finite banks across 154 triples, plus the full parity-progression checks.

```js
const test=()=>{
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const vp=n=>{if(!n)return Infinity;let j=0;while(!(n&1n)){n>>=1n;j++;}return j;};
function loss(R){if(R.length<3)return Infinity;let m2=Infinity,m3=Infinity;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];for(let h=0;h<3;h++)for(let k=h+1;k<3;k++)m2=Math.min(m2,vp(a[h]*b[k]-a[k]*b[h]));for(let k=j+1;k<R.length;k++)m3=Math.min(m3,vp(det(a,b,R[k])));}return m3-m2;}
let triples=0,banks=0;
for(let a=1;a<=13;a+=2)for(let b=a+2;b<=17;b+=2)for(let c=b+2;c<=21;c+=2){
 const X=[a,b,c].map(BigInt),row=n=>X.map(x=>x**BigInt(n));const R=Array.from({length:24},(_,i)=>row(i)); const D=loss(R.slice(0,3));triples++;
 for(let mask=1;mask<256;mask++){const T=Array.from({length:8},(_,i)=>i).filter(i=>mask>>i&1);const E=T.some(i=>!(i%2)),O=T.some(i=>i%2), q=new Set(T.map(x=>x%4)).size>=3;const d=loss(T.map(i=>R[i]));
 if((d<=D)!==q||(d<=D+1)!==(T.length>=3&&E&&O))throw Error([a,b,c,mask,d,D]);banks++;}
 const D2=loss([0,2,4].map(i=>R[i])),D4=loss([0,4,8].map(i=>R[i]));if(D4!==D2+2||D2<D+2)throw Error("power");
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(loss([i,i+4,i+8,j,j+4,j+8].map(n=>R[n]))!==(i%2===j%2?D2:D+1))throw Error("class pair");
}
return {triples,banks};};
const out=test();
if(out.triples!==154||out.banks!==39270)throw Error("unexpected scope");
```
