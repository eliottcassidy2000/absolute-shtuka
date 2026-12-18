# A finite frontier for the first three rungs of the original e=2 Witt shear

This computes the ranks of the *first three raw-order tests* on the original opposed multiexponent space. It does not assert that the full third-sector map is exhausted by these tests. The computation uses [Euler's opposed chain basis and zero-order map](https://github.com/eliottcassidy2000/math/blob/b5a9342f9f728d3daa1b4d799fecff23f7f70b6e/research/witt-original-shear-diagonal-contact-and-two-exact-kernels.md), and lifts [Hardy's two-digit deadline method](https://github.com/eliottcassidy2000/math/blob/60630b69cff2dd5a25ba1b9a3b67123ed5b9ee65/research/hardy-witt-mixed-residue-finite-jet-frontier.md) to chains that include all three Witt coordinates.

## Change the free spectator, not the tested head

In the original third sector, write X=U+V, Y=V. At e=2, raw orders of U0,U1,U2 are 2,p,0. For a cut G≤p, the local test in the full polynomial carrier is precisely reduction by (U0^(1+J),U1) where J=floor((G−1)/2). Ordinary monomials in just these surviving low-order U powers do not cancel: this is the low-order part of [Heraclitus's normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md). In particular the raised-order correction has positive order far beyond this window.

The top digit X2 equals U2+V2 plus a polynomial in lower coordinates, so one may take X2 and Y2 as the independent free highest digits, instead of U2 and V2. This is an invertible integral triangular coordinate change in the residual ring and leaves (U0^(1+J),U1) unchanged. In consequence no **second** carry is needed for these ranks. The **first** carry remains:
`X0=y+s, X1=w+C_p(s,y), Y0=y, Y1=w`, where `s=U0`.
No statement that one may discard the top carry at a full cutoff follows.

At p=5, `C_5(s,y)=-s y^4-2s^2 y^3 mod s^3`. For an input monomial `X0^a X1^b X2^d Y0^A Y1^B Y2^D` of total weight W, write `k=b+B+10(d+D)`. In jet h a row keeps the two free exponents d,D and the remaining first-tail index k'. These, along with W and h, determine all the other exponents. The column entries, labeled by k' within its jet, are:

| Jet | k | k−1 | k−2 |
|---:|---:|---:|---:|
| 0 | 1 | | |
| 1 | a | −b | |
| 2 | binom(a,2) | −b(a+2) | binom(b,2) |

In particular the coefficients use the original named slot, not only the pooled exponent. The same rule at any permitted odd prime follows by expanding `(y+s)^a(w+C_p(s,y))^b`: in jet h, at most h first-tail factors can disappear. Each initial tensor-chain column has a single W and a single k, although d,D can vary within that column. Keeping d,D is essential.

## A wider exact two-index band below the first collision

The same free-spectator change works for **every e=2 raw cutoff G≤2p²**, not just G≤p. In the normal form the first tied ordinary orders occur at 2p². Terms containing U1 to power at least 2p cannot affect anything below that cutoff, even after reduction by the corrected coordinate. All other ordinary low-order monomials keep independent leading coefficients. Thus the residual ring is defined by discarding exactly the monomials s^i t^j with 2i+pj≥G, where t=U1. As before X2,Y2 remain independent free marks. In this range the exact substitution for the first digit is X1=w+t+C_p(s,y).

A column from original chain-pair key k contributes to a row (i,j,k',d,D) only for j≤k−k'≤i+j. Indeed j first-tail factors are used to supply the j powers of t, and every further lost factor needs at least one power of s from C_p. Give that row deadline k'+i+j. In jet (i,j), group k therefore touches deadlines k through k+i, independent of j. With original degree caps C_X,C_Y, the exact rank can be computed with at most

```
(floor(C_X/p²)+1)(floor(C_Y/p²)+1) · sum_(2i+pj<G) (i+1)
```

live row coordinates per total weight during a group. Immediately after eviction replace i+1 by i. This is a finite-frontier bound, not a claim that this width is optimal. In particular it does not cover order 75 at p=5, above the first collision. The numerical replay below specializes to the first three one-index jets only.

## The frontier

Process groups in increasing k, with each W separate. Give a row (h,k',d,D) deadline k'+h. Members of group k touch only deadlines k,...,k+J. Order pivots by deadline. After finishing group k one can discard pivots of deadline k: a later input has no entry there, so none of those pivots can ever be used again. Count their rank exactly once. This is the equivalent pivot form of keeping only the projection kernel, not pushing every row forward.

For cap 25z in each original slot at p=5, there are at most (z+1)^2 ordered choices of d,D. During a group at most `(z+1)^2 (J+1)(J+2)/2` coordinates per total weight can be live; immediately after evicting the deadline, the bound is `(z+1)^2 J(J+1)/2`. The replay reports the largest number of stored pivots per total weight before the final eviction. This is a rank calculation over the actual coefficient field, not a random specialization.

## Archive crosswalk

- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) separates the delay of a read from the amount of state it needs. Here the deadline is in the pooled chain key, and the state is an embedded row space.
- [March Paley design census](https://github.com/eliottcassidy2000/math/blob/93bc4e28126504e70c6f9ca4f5d069708016446b/01-canon/theorems/THM-211-paley-design.md) keeps the actual incidence triples rather than only the number of cycles. The free spectator exponents play the analogous indexing role, but those indices are not Paley triples.
- [July odd-step parity-alias correction](https://github.com/eliottcassidy2000/math/blob/960711975cfb2938e7ab5da7d452978467b4f1a5/01-canon/theorems/THM-2254-depth-three-odd-step-parity-alias-correction.md) has two maps with the same delayed observation and different next reads. Its useful rule is to test the actual next map rather than infer it from a collapsed report. The exact Witt shear still needs its first carry.
- [October endpoint versus prefix audit](https://github.com/eliottcassidy2000/math/blob/91e91f16be602d97f9cc8cdb306edcfc7055edd4/05-knowledge/results/collatz_pascal_prefix_gate_20261005.json) records a condition that must survive before progressing, not just a terminal statistic. A discarded row condition is likewise enforced by restricting to its kernel. This does not give a Collatz or Gilbreath descent theorem.

## Ranks on the original multi-exponent basis

For p=5, depth three, r=3, Ts=0 and Tℓ=z, the first two sectors impose the original bounds at e=2 and e=3. The table adds *only* the shear condition at e=2 up to the indicated partial raw cutoff. “Peak” is the observed number of pivots held before eviction, per W, at cutoff 5.

| z | Opposed dimension | Rank at cut 1 | Rank at cut 3 | Rank at cut 5 | Peak at cut 5 |
|---:|---:|---:|---:|---:|---:|
| 1 | 841 | 98 | 191 | 275 | 6 |
| 2 | 10000 | 562 | 916 | 1258 | 8 |
| 3 | 64009 | 1805 | 3563 | 5262 | 24 |
| 4 | 261121 | 4973 | 8824 | 12611 | 28 |
| 5 | 853776 | 12084 | 22142 | 32035 | 58 |
| 6 | 2238016 | 20996 | 41672 | 62049 | 90 |
| 7 | 5125696 | 39153 | 73233 | 106789 | 102 |

At z=7 the constant rank reproduces Euler's 39,153. The next two jets add 34,080 and 33,556 independent equations. The remaining dimension is **5,018,907**, before higher-order or other shear cuts. For comparison the [full original profile is zero at rung three](https://github.com/eliottcassidy2000/absolute-shtuka/blob/785c828eb095b0021fac44853aa052c35e57207f/sources/witt-original-three-sector-profile-rung-three-zero.md). That is fully compatible with the large partial kernels here.

Exact Node.js replay:

~~~js
const p=5;
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;return c;}

const mod=x=>(x%5+5)%5, inv=[0,1,3,2,4];
function calc(z){
 let c=25*z,S=[], byK=[];
 for(let a=0;a<=c;a++)for(let b=0;b<10&&a+5*b<=c;b++)for(let d=0;(d===0||a<25)&&a+5*b+25*d<=c;d++)for(let n=0;a+5*b+25*d+50*n<=c;n++){
 let H=[1];for(let e=2;e<=3;e++){let h=Math.max(0,Math.ceil((25*(e-1)*z-(e*a+(e-1)*5*b+(e-2)*25*d+50*n*(e-1)))/25));for(let i=0;i<h&&H.length<=n+1;i++)H=mul(H,[e===2?1:3,1]);}
 for(let j=0;j+H.length-1<=n;j++){
  const W=a+5*b+25*d+50*n,k=b+10*(d+n),T=H.flatMap((v,i)=>v?[[a+25*(i+j),b+10*(n-i-j),d+i+j,v]]:[]);
  (byK[k]??=[]).push({W,T});S.push(1);
 }
 }
 const add=(M,k,c)=>{const v=mod((M.get(k)||0)+c);if(v)M.set(k,v);else M.delete(k);};
 const enc=(h,q,d,f)=>(q+h)*1024+h*256+d*16+f;
 const banks=Array.from({length:3},()=>Array.from({length:2*c+1},()=>new Map)),R=[0,0,0],peaks=[0,0,0];
 const rank=(row,bank)=>{while(row.size){let k=Infinity;for(const j of row.keys())if(j<k)k=j;const v=row.get(k),p=bank.get(k);
 if(!p){for(const[j,w]of row)row.set(j,mod(w*inv[v]));bank.set(k,row);return 1;}
 for(const[j,w]of p)add(row,j,-v*w);}return 0};
 for(let k=0;k<2*byK.length-1;k++){
 for(const group of banks)for(const B of group)for(const m of B.keys())if(m<1024*k)B.delete(m);
 for(let i=0;i<=k;i++)for(const X of byK[i]??[])for(const Y of byK[k-i]??[]){
 let M=new Map,N=new Map,P=new Map;
 for(const[a,b,d,v]of X.T)for(const[A,B,D,w]of Y.T){
 const q=v*w;
 add(N,enc(0,k,d,D),q);
 if(a)add(P,enc(1,k,d,D),q*a);
 if(b)add(P,enc(1,k-1,d,D),-q*b);
 if(a>=2)add(M,enc(2,k,d,D),q*a*(a-1)/2);
 if(b)add(M,enc(2,k-1,d,D),-q*b*(a+2));
 if(b>=2)add(M,enc(2,k-2,d,D),q*b*(b-1)/2);
 }
 for(const [m,v]of N)P.set(m,v);for(const [m,v]of P)M.set(m,v);
 const W=X.W+Y.W;
 R[0]+=rank(N,banks[0][W]);R[1]+=rank(P,banks[1][W]);R[2]+=rank(M,banks[2][W]);
 }
 for(let j=0;j<3;j++)for(const b of banks[j])peaks[j]=Math.max(peaks[j],b.size);
 }
 return [z,S.length,S.length**2,...R,...peaks];
}
const expected=[[1,29,841,98,191,275,1,3,6],[2,100,10000,562,916,1258,4,5,8],[3,253,64009,1805,3563,5262,4,12,24],[4,511,261121,4973,8824,12611,9,16,28],[5,924,853776,12084,22142,32035,15,31,58],[6,1496,2238016,20996,41672,62049,16,45,90],[7,2264,5125696,39153,73233,106789,24,54,102]];
for(const e of expected){const r=calc(e[0]);if(String(r)!==String(e))throw Error(JSON.stringify({r,e}));console.log(r);}
~~~
