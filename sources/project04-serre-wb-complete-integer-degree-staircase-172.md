# Project 04: the integer-degree staircase is complete down to exponent 172

In the isolated real inequality interface of [the released Lean lemma w405827](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M72190.lean), these are the first integer degrees d where the height cutoff p>A^k suffices for every A≥10^30 d^7:

| Exponent k | First degree d |
|---:|---:|
| 178 | 612,186,593,206 |
| 177 | 1,468,024,547,987,780 |
| 176 | 139,902,741,518,107,873,856 |
| 175 | 1.3917845… × 10^28 (exact integer in replay) |
| 174 | 7.8072544… × 10^42 (exact integer in replay) |
| 173 | 1.4071878… × 10^78 (exact integer in replay) |
| 172 | 6.2073260… × 10^251 (exact integer in replay) |

This completes the [integer ladder from 193 to 179](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74a38a06bb21212ed015f031a24a4d30bba4e201/sources/project04-serre-wb-exact-integer-degree-cutoff-ladder.md). The exact exponent decreases to 1200/7 from above on the degree frontier, so **no integer k≤171 ever suffices uniformly at any fixed degree**. For each listed cutoff the failing rung d−1 has a genuinely positive log-feasibility margin, not just equality; it therefore admits a real tuple even for some p>A^k.

The exponent-172 threshold is a **252-digit integer**. Its two adjacent feasibility signs are about +5.08×10^−253 and −7.08×10^−254. To distinguish them it is insufficient to retain only a fixed 10^−25 slack on the height read.

## Error bound that shrinks with the rung

Use t=log A and x=k t. Let H₀=3600 A x R with
```
R = 1 + (d+2d³)x + d log 6 + 80d² + d² log d.
```
In the [exact elimination](https://github.com/eliottcassidy2000/math/blob/debfed9c4da4c753bea2782ea55ecb6b39b9791e/research/absolute-shtuka-project04-exact-uniform-real-exponent.md), the feasible height is H=K/(1−a), where K=H₀+3600x−1+3600AxJ. For all 172≤k≤193 and A≥10^30d^7, use x≤193 log A≤A^(1/5), p^(−1/4)≤A^−43, d^7≤A/10^30. Then the displayed source terms J and a are each <A^−2. Also d/H₀≤1/(3600 A x), because R≥d. Substituting gives
```
H₀ ≤ d+H < (1+4/A)H₀.
```
Hence the log-feasibility ratio computed with H₀ has an upward error of at most 480/A. At the floor A=10^30d^7 this is an exact rational bound and is much smaller than the spacing of the two integer tests.

The fixed-degree feasibility ratio at p=A^k decreases in A: the negative slope k−120 dominates 240/t, and the normalized height factor is nonincreasing along that ray (including the feedback, whose decaying exponent dominates its one factor of A). The earlier monotonicity of the worst exponent on A=10^30d^7 then reduces each exact threshold to its two adjacent integer signs. This argument applies to the **height branch only**. It preserves the separate arithmetic guard and radical-input cutoff; no modified Lean build or absolute-shtuka construction is claimed.

## Directed logarithms and exact replay

In the range-reduced atanh series, r=(a−b)/(a+b) lies in [0,1/3]. The integer recurrence rounds down at decimal scale S after multiplying by an underapproximation to r²; the accumulated error in a scaled power of r is less than three (the error contracts by a factor ≤1/9 at each step). Each series term loses fewer than eight units of S⁻¹, and the omitted tail after 2×digits terms costs less than one unit. The replay therefore brackets every logarithm, including the outer logs of directed rational endpoints, without floating point and without ever constructing p.

```js
function calculator(digits){
 const S=10n**BigInt(digits), n=2*digits;
 const ceil=(a,b)=>(a+b-1n)/b;
 function core(a,b){
  const r=S*a/b,q=r*r/S;
  let x=r,sum=0n;
  for(let j=0;j<n&&x;j++){sum+=2n*x/BigInt(2*j+1);x=x*q/S;}
  return [sum,sum+8n*BigInt(n)+1n];
 }
 const ln2=core(1n,3n);
 function log(a,b=1n){
  if(a<b)throw Error("log domain");
  let k=a.toString(2).length-b.toString(2).length;
  let bb=b<<BigInt(k);if(bb>a){k--;bb>>=1n;}
  const v=core(a-bb,a+bb);return v.map((x,i)=>x+BigInt(k)*ln2[i]);
 }
 const L10=log(10n),L6=log(6n),L36=log(3600n);
 function F(k,d){
  k=BigInt(k);
  const ld=log(d),t=ld.map((v,i)=>30n*L10[i]+7n*v),x=t.map(y=>k*y);
  const R=x.map((y,i)=>S+(d+2n*d**3n)*y+d*L6[i]+80n*d*d*S+d*d*ld[i]);
  const lx=[log(x[0],S)[0],log(x[1],S)[1]],lr=[log(R[0],S)[0],log(R[1],S)[1]];
  const up=ceil(480n*S,10n**30n*d**7n);
  return [700n*L10[0]+120n*(L36[0]+lx[0]+lr[0])-(k-120n)*t[1],
          700n*L10[1]+120n*(L36[1]+lx[1]+lr[1])-(k-120n)*t[0]+up];
 }
 return {F,S};
}

const table=[[178,47,"612186593206"],[177,51,"1468024547987780"],[176,56,"139902741518107873856"],[175,64,"13917845013209450925499123710"],[174,78,"7807254488251708375879944368327683394163523"],[173,114,"1407187856648203548385259260796098921144914531153492709493299749238735395693838"],[172,287,"620732603547803768867100568387480606693078129565233761316320129489459835533506282363433886328339368587578026144138698679042465300843814592143582164143330011488115984919977223773708900142003324120226594821183301272712436465471011039965856621347174801416"]];
for(const [k,digits,D] of table){const {F}=calculator(digits), d=BigInt(D);
 if(F(k,d-1n)[0]<=0n||F(k,d)[1]>=0n)throw Error("wrong rung "+k);
}
console.log("seven adjacent-integer thresholds certified");

```
