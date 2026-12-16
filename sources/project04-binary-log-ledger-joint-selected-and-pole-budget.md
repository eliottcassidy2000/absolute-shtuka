# First-rung binary logarithmic pole windows shrink

In the [single-Frobenius branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/596ca40dff4633073095afeeafab13244948d12c/sources/project04-binary-first-rungs-projection-tangent-collapse.md), the first live projective degree 28 now has pole degree **E in {50,52,54,56}**, and affine degree 31 has **E in {57,59,61,63}**. These are necessary budgets, not realizability.

The refinement is to charge the selected direction witnesses and the entire actual pole ledger against the **same** pool of closed places and the same 15 projection degree budgets. In particular an extra pole of degree d costs at least 7d, even if it was not selected as a witness. For each degree d, count three disjoint kinds: i selected poles, j selected nonpoles, and a unselected poles. Together they cannot exceed the number of places of degree d. Use the linked bound for a single marked place: 7d+8 at d=1, 7d+4 at d=2, and 7d otherwise. It applies to unselected poles too, because each is an actual binary direction. At a selected nonpole add at least another 7d. The bill is bounded by 15D.

The first three rational places may include infinity. In the affine chart select 15 finite witnesses and also infinity as a sixteenth distinct place, whether or not its direction repeats. No selected or pole place of degree 15 or more can occur: with one such site, the cheapest other 14 projective witnesses have total degree 47 (respectively 53 for the other 15 affine witnesses), exceeding the combined distinct-site bounds 60 and 66 after adding 15. If the large site is an unselected pole, the selected bill gives an even stronger obstruction. Thus a degree cutoff of 14 is safe. The count of degree-d places for d>1 is the number of monic irreducibles over F₂ of that degree, and there are three degree-one places on the projective parameter line.

Each row below is `[E, selected nonpole degree, selected rational count, selected quadratic count, minimum bill]`. In particular **all three rational places are forced into the selection in both charts**; the unique quadratic is forced except for affine E=63, whose relaxed bill already uses every available degree.

```
28: [50,3,3,1,420] [52,1,3,1,406] [52,2,3,1,420]
    [54,0,3,1,406] [54,1,3,1,420] [56,0,3,1,420]
31: [57,2,3,1,455] [59,0,3,1,441] [59,1,3,1,455]
    [61,0,3,1,455] [63,0,3,0,465]
```

The method is named overlap accounting, as in the [matrix/tournament seam archive](https://github.com/eliottcassidy2000/abstract-structures/blob/main/matrix-tournament/binary-seam-syndrome-decoder.md): each place is assigned a common physical role before the totals are read. This is only a finite local relaxation of the trace problem.

```js
function census(D,k){
const cap=[0,3,1,2,3,6,9,18,30,56,99,186,335,630,1161];
const C=15*D, Emax=Math.floor(C/7);
const best=new Map();
const states=new Map([["0,0,0,0,0",0]]);
let M=states;
for(let d=1;d<cap.length;d++){
const Z=new Map(), w=7*d+(d===1?8:d===2?4:0);
for(const [key,bill] of M){
 const [n,e,b,L,Q]=key.split(",").map(Number);
 for(let j=0;j<=Math.min(cap[d],k-n,Math.floor((3-b)/d));j++)for(let i=0;i<=Math.min(cap[d]-j,k-n-j);i++){
  const n1=n+i+j,b1=b+j*d;
  for(let a=0;a<=cap[d]-i-j;a++){
   const e1=e+d*(a+i),c=bill+w*(i+j+a)+7*d*j;
   if(c>C||e1>Emax)break;
   if(c+7*(k-n1)*(d+1)>C)continue;
   const z=[n1,e1,b1,L+(d===1?i+j:0),Q+(d===2?i+j:0)].join();
   if(!Z.has(z)||Z.get(z)>c)Z.set(z,c);
  }
 }
}
M=Z;
}
for(const [key,b] of M){const [n,e,j,L,Q]=key.split(",").map(Number);if(n===k&&e%2===D%2)best.set([e,j,L,Q].join(),b);}
return [...best].map(([k,v])=>[...k.split(",").map(Number),v]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]||y[2]-x[2]||y[3]-x[3]);
}
const want=[[[50,3,3,1,420],[52,1,3,1,406],[52,2,3,1,420],[54,0,3,1,406],[54,1,3,1,420],[56,0,3,1,420]],[[57,2,3,1,455],[59,0,3,1,441],[59,1,3,1,455],[61,0,3,1,455],[63,0,3,0,465]]];
if(JSON.stringify([census(28,15),census(31,16)])!==JSON.stringify(want))throw Error('ledger');
```
