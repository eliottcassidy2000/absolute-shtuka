# Three-block character spill: all low moments and the sharp cubic example

Extend the [quadratic spill](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e515b1430c03a1c1dd94b05fd6e92ad8a171fdff). On F_2^(3k), split the variables into three blocks of k bits and let y_i be the product of each block. Write q=y_1+y_2+y_3 modulo 2 and Q for the ordinary sum. Take any virtual character f divisible by 2^k with f(0)=0 and d=f/2^k having leading bit q. Let E be the zero marks of q on which d≡2 mod4. Then

    |E| ≥ 2^(k−1)−1  for every k≥2.

At k=3 the bound is attained integrally: the support of the leading word has 148 marks and needs exactly 151 erased marks altogether.

**Proof.** In the Boolean incidence basis d mod4 has degree at most k+1, so write d≡Q+2h mod4 with h Boolean of that degree. For any Boolean monomial A of degree ≤k−2,
    sum over {q=0} of A h = sum over the full cube of A(1+q)h = 0 mod2,
because the degree is at most 3k−1. Meanwhile the sum over {q=0} of A Q/2 is 1 mod2: for each choice of two fully active blocks, the remaining block has 2^(k−j)−1 nonfull completions, where j≤k−2 is the number of its bits already fixed to 1 by A. Each of the three choices is odd. Thus the spill set has exactly the mod-2 moments of the all-ones point. Adjoin that point (not in E, since q=1 there); its nonzero indicator is orthogonal to all Boolean polynomials of degree ≤k−2. The dual Reed–Muller code has minimum weight 2^(k−1); this also follows from the usual reduced-degree bound by splitting a Boolean polynomial into its two coordinate restrictions. A minimum spill together with the all-ones point must be a (k−1)-flat, by the binary minimum-word classification. This is a necessary support condition, not a claim every such flat lifts.

**Cubic witness.** The rows below are (mark,d value) in binary order with the three blocks as the three successive 3-bit chunks:
```js
const rows=[[7,31],[15,21],[23,21],[31,11],[39,21],[47,11],[55,11],[56,1],[57,1],[58,1],[59,1],[60,1],[61,1],[62,1],[71,19],[79,13],[87,13],[95,7],[103,13],[111,7],[119,7],[120,1],[121,1],[122,1],[123,1],[124,1],[125,1],[126,1],[135,17],[143,11],[151,11],[159,5],[167,11],[175,5],[183,5],[184,1],[185,1],[186,1],[187,1],[188,1],[189,1],[190,1],[199,5],[207,3],[215,3],[223,1],[231,3],[239,1],[247,1],[248,1],[249,1],[250,1],[251,1],[252,1],[253,1],[254,1],[263,17],[271,11],[279,11],[287,5],[295,11],[303,5],[311,5],[312,1],[313,1],[314,1],[315,1],[316,1],[317,1],[318,1],[327,5],[335,3],[343,3],[351,1],[359,3],[367,1],[375,1],[376,1],[377,1],[378,1],[379,1],[380,1],[381,1],[382,1],[391,7],[399,5],[407,5],[415,3],[423,5],[431,3],[439,3],[440,1],[441,1],[442,1],[443,1],[444,1],[445,1],[446,1],[448,5],[449,5],[450,5],[451,5],[452,5],[453,5],[454,5],[456,3],[457,3],[458,3],[459,3],[460,3],[461,3],[462,3],[464,3],[465,3],[466,3],[467,3],[468,3],[469,3],[470,3],[472,1],[473,1],[474,1],[475,1],[476,1],[477,1],[478,1],[480,3],[481,3],[482,3],[483,3],[484,3],[485,3],[486,3],[488,1],[489,1],[490,1],[491,1],[492,1],[493,1],[494,1],[496,1],[497,1],[498,1],[499,1],[500,1],[501,1],[502,1],[511,1],[63,2],[127,2],[447,2]];
const d=Array(512).fill(0);for(const [i,v] of rows)d[i]=v;
const pop=x=>x.toString(2).replaceAll("0","").length;
const q=x=>[7,56,448].filter(t=>(x&t)===t).length%2;
if(rows.length!==151||d[0]!==0||d.some((v,i)=>v%2!==q(i))||
String(d.map((v,i)=>v&&!q(i)?i:-1).filter(i=>i>=0))!=="63,127,447")throw Error("support");
for(let a=0;a<512;a++)if(d.reduce((s,v,x)=>s+v*(-1)**pop(x&a),0)%64)throw Error("Fourier");
```
The check certifies that 8d is an integer rational virtual character, because each Fourier coefficient is the corresponding Walsh sum divided by 64. The three spills complete the all-ones mark 511 to a plane. This proves exact sharpness at k=3 only, and remains a scalar comparison, not a projective Lean lift.
