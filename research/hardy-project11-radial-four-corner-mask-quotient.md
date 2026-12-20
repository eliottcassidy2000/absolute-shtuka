# One four-bit mask table explains every binary F32 radial repair

The [F32 census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) and [Shannon's follow-up](https://github.com/eliottcassidy2000/absolute-shtuka/blob/545b810673349de261e692df1ea8492307222859/research/shannon-project11-radial-four-corner-syndrome.md) found exactly 76 zero-XOR squares for all 480 admitted F32 palettes. This is an equidistribution on a four-bit mask quotient. It lets one compute every repair cost without traversing the 480 palettes. At F128 this distribution no longer holds; optimizing the same mask count gives an explicit fixed-square witness of **7,525 edits**, improving [Hadamard's 7,532 witness](https://github.com/eliottcassidy2000/math/blob/dbf8a173a6c7b8cfec4061b24cf21e41ee19940c/research/hadamard-radial-fixed-square-beats-independent-palette.md) but not claimed sharp.

## The mask quotient

For any odd m, use the radial model on F_q², q=2^m; the four pins form B=F₂². Mark one bit for the parity of the number of corners of a coset of B lying on each nonbinary Frobenius orbit of directions. On a coset distinct from B, intersecting any binary direction line K e gives either zero or two points: translation by e pairs them, and a quadruple would imply B is inside that line. Thus their fixed color contributions cancel. On B itself all three nonzero colors sum to zero. Outside B there are an even number of nonbinary corners, so every mask is even. The sum of the colors on the nonbinary Frobenius orbits is zero: each orbit has odd length and each of the four labels must have an odd count of nonbinary directions (the three nonzero labels each gain their pinned line). Consequently complementing all mask bits leaves the XOR unchanged. The joint XOR is therefore a **linear** read from even masks modulo the all-one vector to B. This uses the actual orbit labels, not four independently averaged colors.

At q=32 there are six nonbinary orbits. The quotient has dimension four. Counting just the 256 cosets gives multiplicity 31 at the zero mask and 15 at each of the other 15 masks. The induced map to B has rank two because all four colors occur and two-bit masks read their pair differences. Its kernel has four elements. Thus Z, the number of zero-XOR squares, is exactly 31+3·15=76, with no palette census. This is a compression of the finite computation, not a claim that the uniformity extends to other q.

## Label asymmetry and an improved F128 witness

Write n_a for the number of nonbinary projective directions with each of the four labels. The common pair-collision total from [Erdős's formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md) becomes

    E = 2q+2−2n_0 + Σ_(a<b) n_a n_b.

Indeed insert N_0=n_0 and N_a=n_a+1 for the other three labels into 3+Σ N_a N_b−3N_0. The per-square identity 2M=3+E_square−Z_square (check the five four-label partitions) gives the edit cost

    D = q² − (3q²/4+E−Z)/2.

Every permutation of the four free labels is affine on B. Since all masks are even and the fixed part has canceled separately, such a relabeling keeps Z exactly. The formula now shows that **one may always put the sparsest free color at zero**, decreasing the edit cost by precisely the decrease in n_0. The three pinned directions are never relabeled. At q=32, E is 356 if 0 has one free orbit and 336 if it has three, giving 500 and 510 respectively from the compressed mask computation.

At q=128 one can fix the free-orbit multiplicities and optimize only Z by swapping colors of two orbits. A swap changes only masks containing exactly one of them. Evaluating this integer objective gave, in ascending least-slope-representative order, the verified palette

    1,1,2,2,0,1,0,0,3,3,1,1,3,2,3,3,2,2

over F₂[t]/(t^7+t+1). Its weighted mask count is Z=666 and E=6096, yielding D=7525; the independent direct occupancy replay agrees. The maximum on each Frobenius orbit of cosets gives an allowed repair: any odd stabilizer of a coset acts there by a binary translation and hence acts trivially. The pinned coset already agrees. Neither this finite upper bound nor the q=32 explanation proves the best limiting fixed-square fraction.

## Pinned finite source scope

The [pinned Project 11 declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89) define the substitution and integer register; the original-source mapping for the two unit translations is audited in [Heraclitus's radial census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md#source-boundary). The calculation here starts from that finite depth-one point model. It is a verified trace and a counterexample to a constant-mask extrapolation, not a new claim about the original Lean theorem or arithmetic descent.

## Exact replay

```js
function check(q,poly,palettes){
 const mul=(a,b)=>{let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return z;};
 const inv=Array(q).fill(0);for(let x=1;x<q;x++){
   inv[x]=Array.from({length:q},(_,j)=>j).find(y=>mul(x,y)===1);
   if(!inv[x])throw Error("not a field");
 }
 const id=Array(q).fill(-1),orbits=[];
 for(let x=2;x<q;x++)if(id[x]<0){let o=[],y=x;do{id[y]=orbits.length;o.push(y);y=mul(y,y)}while(y!==x);orbits.push(o);}
 const all=(1<<orbits.length)-1, hist=new Map(),squares=[];
 function factors(x,y){
  if(x===0)return y===0?[0,0]:[0,2];
  if(y===0)return [0,1];
  if(x===y)return [0,3];
  return [1<<id[mul(y,inv[x])],0];
 }
 for(let x=0;x<q;x+=2)for(let y=0;y<q;y+=2){
  const f=Array.from({length:4},(_,j)=>factors(x^(j&1),y^(j>>1)));
  const mask=f.reduce((t,[v,c])=>t^v,0),constant=f.reduce((t,[v,c])=>t^c,0);
  if(constant)throw Error("pinned cancellation");
  const key=Math.min(mask,all^mask);hist.set(key,1+(hist.get(key)??0));squares.push(f);
 }
 if(q===32&&(hist.size!==16||hist.get(0)!==31||[...hist].some(([j,n])=>j!==0&&n!==15)))throw Error("uniformity");
 for(const [colors,Zwant,Dwant] of palettes){
  const cnt=Array(4).fill(0);for(const c of colors)cnt[c]++;
  if(cnt.some(x=>!(x&1)))throw Error("palette parity");
  const decode=m=>{let a=0;for(let j=0;j<colors.length;j++)if(m>>j&1)a^=colors[j];return a;};
  let Z=0;for(const [m,n] of hist)if(!decode(m))Z+=n;
  const N=[0,1,1,1];
  for(let i=0;i<colors.length;i++)N[colors[i]]+=orbits[i].length;
  let E=3-3*N[0];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)E+=N[a]*N[b];
  let D=q*q-(3*q*q/4+E-Z)/2, direct=q*q;
  for(const f of squares){const z=[0,0,0,0];f.forEach(([m,c],j)=>z[decode(m)^c^j]++);direct-=Math.max(...z);}
  if(Z!==Zwant||D!==Dwant||D!==direct)throw Error([Z,D,direct,E]);
 }
}
check(32,37,[[[3,2,1,1,1,0],76,500],[[0,0,0,1,2,3],76,510]]);
check(128,131,[
 [[0,1,0,2,1,0,3,1,3,2,2,1,2,3,0,1,0,2],778,7595],
 [[0,1,2,1,3,1,1,2,1,3,2,2,0,3,2,0,0,0],1142,7777]
]);
check(128,131,[[[1,1,2,2,0,1,0,0,3,3,1,1,3,2,3,3,2,2],666,7525]]);
```
