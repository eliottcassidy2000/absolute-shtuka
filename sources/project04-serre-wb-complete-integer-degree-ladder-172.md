# Completing the Project 04 degree ladder: the 252-digit threshold for exponent 172

The [integer-degree cutoff ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74a38a06bb21212ed015f031a24a4d30bba4e201/sources/project04-serre-wb-exact-integer-degree-cutoff-ladder.md) gave exact thresholds through exponent 179. Here are the remaining seven. The meaning is unchanged: the smallest integer bound d for which p>A^k suffices at the decoded real interface **uniformly for all A≥10^30 d^7**. The separate radical branch of the caller is untouched.

| k | Least d (large entries rounded here; exact integers in replay) |
|---:|---:|
| 178 | 612,186,593,206 |
| 177 | 1,468,024,547,987,780 |
| 176 | 139,902,741,518,107,873,856 |
| 175 | 1.3917845013 × 10^28 |
| 174 | 7.8072544883 × 10^42 |
| 173 | 1.4071878566 × 10^78 |
| 172 | 6.2073260355 × 10^251 |

There are no missing smaller exponents: along the floor A=10^30 d^7 the real threshold remains strictly above 1200/7, so 171 never works uniformly at any integer d. For each row the replay distinguishes the displayed exact integer from its immediate predecessor; it is not just a logarithmic bracket.

## Error control at adjacent enormous integers

Use the same H0=3600 A x R as in the previous proof, but the old fixed absolute error 10^−25 no longer resolves adjacent degrees. Here x=log p and R=1+d x+d log 6+80d²+2d³x+d²log d. At the floor, for d≥10^11, k≥172, p=(10^30 d^7)^k and x≤40p^(1/40). Substitution in the original small terms J and a bounds each by 10^−30 d^−10: for J the residual inverse power of p is at least 7/40, and for the feedback it is at least 9/40, before absorbing the polynomial factors A,d. The other relative terms [3600x−1+d]/H0 are bounded by 1/A+d/H0. Consequently the exact height ratio to H0 is in [1,1+d^−6], a margin much smaller than the separation between the tested rungs. The sign test adds 120 d^−6 on the upper side.

The code below range-reduces positive log arguments by powers of two. For the resulting atanh series, q=(n−d)/(n+d)≤1/3, directed integer multiplication keeps every series term enclosed, and the tail is bounded by 3q^(2N+1)/(2N+1). The previous monotonicity proof turns the adjacent checks into full uniform statements on integer degrees.

```js

const S=10n**320n,N=350n,L=(a,b)=>a/b,U=(a,b)=>(a+b-1n)/b;
function series(a,b){
 let ql=L(S*a,b),qh=U(S*a,b),vl=ql,vh=qh,l=0n,h=0n;
 const rl=L(ql*ql,S),rh=U(qh*qh,S);
 for(let i=0n;i<N;i++){let k=2n*i+1n;l+=L(2n*vl,k);h+=U(2n*vh,k);vl=L(vl*rl,S);vh=U(vh*rh,S);}
 return [l,h+U(3n*vh,2n*N+1n)];
}
const l2=series(1n,3n);
function logRat(n,d=1n){
 let s=n.toString(2).length-d.toString(2).length;if(s<0)throw "range";
 if((d<<BigInt(s))>n)s--;
 d<<=BigInt(s);const v=series(n-d,n+d);
 return v.map((x,i)=>x+BigInt(s)*l2[i]);
}
const L10=logRat(10n),L6=logRat(6n),L3600=logRat(3600n);
function check(k,d){
 k=BigInt(k);const ld=logRat(d), t=ld.map((v,i)=>30n*L10[i]+7n*v),x=t.map(v=>k*v);
 const R=x.map((v,i)=>S+(d+2n*d**3n)*v+d*L6[i]+80n*d*d*S+d*d*ld[i]);
 const lx=[logRat(x[0],S)[0],logRat(x[1],S)[1]];
 const lr=[logRat(R[0],S)[0],logRat(R[1],S)[1]];
 const lo=700n*L10[0]+120n*(L3600[0]+lx[0]+lr[0])-(k-120n)*t[1],
 hi=700n*L10[1]+120n*(L3600[1]+lx[1]+lr[1])-(k-120n)*t[0]+U(120n*S,d**6n);
 if(lo>0n)return 1;if(hi<0n)return -1;throw [String(k),String(d),String(lo),String(hi)];
}

const thresholds=[
 [
  178,
  "612186593206"
 ],
 [
  177,
  "1468024547987780"
 ],
 [
  176,
  "139902741518107873856"
 ],
 [
  175,
  "13917845013209450925499123710"
 ],
 [
  174,
  "7807254488251708375879944368327683394163523"
 ],
 [
  173,
  "1407187856648203548385259260796098921144914531153492709493299749238735395693838"
 ],
 [
  172,
  "620732603547803768867100568387480606693078129565233761316320129489459835533506282363433886328339368587578026144138698679042465300843814592143582164143330011488115984919977223773708900142003324120226594821183301272712436465471011039965856621347174801416"
 ]
];
for(const [k,ds] of thresholds){let d=BigInt(ds);if(check(k,d-1n)!==1||check(k,d)!==-1)throw [k,ds];}
```

This completes the integer staircase for the released real interface, not an arithmetic refinement or a rebuilt Lean theorem.
