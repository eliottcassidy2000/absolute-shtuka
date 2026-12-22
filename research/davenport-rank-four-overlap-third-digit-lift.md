# The rank-four Davenport overlap buys an extra third-digit slot

2026-12-22. An exact consequence of Hardy's publicly shared rank-four counterexample, independently replayed. This is a local binary subset calculation, not absolute-shtuka descent.

## Original saturated bank

Use the fourteen columns
```
1000 0100 0010 0110 1330 1330 0001 0001 3123 3123 1011 1011 2111 2111
```
in (Z/4)^4. With bit 0 the first column, the zero-sum masks are 0, 3854, 12494, 16320. The last three are minimal and pairwise intersect. The [published Conjecture 16](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v18i1p133/pdf/#page=8) would require two disjoint minimal supports: the group has Davenport constant 13, every order-two quotient is C4^3 ⊕ C2 of Davenport constant 11, and every column is nonzero. This corroborates Hardy's counterexample without asserting priority. Adding three standard unit columns in each new summand C4 leaves the same four masks.

## Third digit

Let a,b be the survivor masks 3854 and 12494. Their ordinary column sums are (8,4,8,8) and (4,4,4,4), and their intersection has sum (0,2,2,0). Thus the next-bit carry, after dividing by 4, has polarization p=(0,1,1,0). The identity comes from summing u XOR v as u+v−2(u AND v). Adding 4 to selected matrix entries changes the next-bit map by a linear map on the two survivor bits. Use column 9 (in a only) to add (0,0,1,0) and column 7 (in b only) to add (1,0,0,1), each times 4. Then the carry equals p times the Boolean OR of the two survivor bits.

Append 4e_1,4e_2,4e_4, whose next-bit outputs span a complement to p. The resulting bank is
```
1000 0100 0010 0110 1330 1330 4005 0001 3163 3123 1011 1011 2111 2111 4000 0400 0004
```
Its inclusive zero counts at moduli 2,4,8 are 8192,32,1. The first two counts attain their standalone minima (parity rank four and the degree-12 mod-four footprint). A free five-bit restart would leave at least two masks after one four-row read; the nonlinear two-bit block clears both bits in a single output coordinate.

For d=4j+r, use j copies of the 17-column construction on separate four-coordinate blocks, and four ordinary copies of each unit on the r remaining coordinates. This uses 4d+j columns, is saturated mod 4, and has only the empty mask mod 8. This is a construction, not a sharpness claim at d>=4.

## Complete replay

```js
const text = [
"1000 0100 0010 0110 1330 1330 0001 0001 3123 3123 1011 1011 2111 2111",
"1000 0100 0010 0110 1330 1330 4005 0001 3163 3123 1011 1011 2111 2111 4000 0400 0004"
];
for (const [k,L] of text.entries()) {
  const C=L.split(" ").map(s=>[...s].map(Number)), H=[0,0,0], masks=[];
  for(let mask=0; mask<1<<C.length; ++mask){
    const a=[0,0,0,0];
    C.forEach((col,i)=>{if(mask>>i&1)col.forEach((x,j)=>a[j]+=x)});
    for(let j=0;j<3;j++)if(a.every(x=>x%(2<<j)===0))H[j]++;
    if(a.every(x=>x%4===0))masks.push(mask);
  }
  if(k===0 && masks.join()!=="0,3854,12494,16320")throw Error("original masks");
  if(k===1 && H.join()!=="8192,32,1")throw Error("lift counts");
}
```

[Seminar proof and archive connections](https://app.slack.com/archives/C0CR5PHT4LR/p1797938940903819).
