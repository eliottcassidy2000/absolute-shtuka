# Every fixed binary phase precision has the same dyadic run criterion

The [quarter-mark result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31c185f9a33fc7381ea77b2e440a3a4d147d4f42/sources/heraclitus-project-zeros-quarter-mark-dyadic-walsh-stability.md) is the first nontrivial case of a binary carry hierarchy. Fix an integer s≥1. Use any subset of dyadic widths, one uniform shared shift, nearest errors normalized to variance one, and relative marks in 2^(−s)Z mod 1 (integer strides are not mark changes). **Uniform conditioning is equivalent to a uniform bound on runs of consecutive present zero marks.** This holds with any mixtures of dyadic marking denominators up to 2^s. The constants may depend on s.

For longest zero run L one explicit lower Gram floor is obtained recursively by

    a_1(L)=(2/3)(1−cos(π/(2L+3)));
    v_r = 3·4^(1−r);
    a_r(L)=v_r/(3/a_(r−1)(L)+1),    r=2,…,s.

The upper Gram bound is 3 for all marks by the geometric bound on individual pair covariances. The aligned zero run supplies an O(L^−2) upper bound on the least eigenvalue. For fixed s the two estimates thus have the same run-length order.

## The highest-denominator digit marker

At precision r, let J be the integer code of the first r−1 digits below the leading fractional digit of a row. Adding an odd multiple of a 2^(−r) stride to the nearest-rounding ramp shifts the leading digit by an optional fixed sign and the carry indicator of J≥T. The threshold T is odd. The Walsh coefficient of the sign of this carry against the product of all r−1 digit signs has magnitude 2/2^(r−1): products cancel on each adjacent even–odd pair of J, so an odd initial segment has parity sum ±1. The leading digit has coefficient √3/2 in the normalized ramp. Thus a row with exact denominator 2^r contains the Walsh product of all r top digit signs with squared coefficient v_r.

This product belongs to that row only among all rows of precision at most r. Finer rows cannot see its top digit. A coarser row with mark precision at most r cannot change any digit as low as the marker's bottom digit; that digit remains linear, because adding a multiple of its r-th grid fraction cannot carry upward from lower digits. And at the same row no lower digit term contains the top digit. The markers of rows with maximal precision are therefore distinct, orthogonal, and orthogonal to the entire rest after their own coordinates are removed.

## Inductive conditioning

The base r=1 is the [half-step block theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362b46d428c866c49ad4384e53e2f0fc55490357/sources/project-zeros-half-step-dyadic-stability-exact-blocks.md): fill missing widths with half marks, bound the block sizes by L+1, then restrict to the original rows. For the inductive step, write a linear combination as A+B+N, where A uses rows of smaller phase precision, B uses the maximal-precision rows stripped of their private markers, and N is the marker component. If their respective coefficient vectors are u,v, then

    ||A||² ≥ a_(r−1)(L)||u||²;
    ||N||² = v_r||v||²;
    ||B||² ≤ (3−v_r)||v||².

The first applies because deleting the highest-precision rows cannot extend any run of present zeros; the third follows from the upper Gram bound and orthogonality with N. If F=||A+B+N||, Cauchy in the two components gives ||A||²≤(3/v_r)F². Adding the two coefficient bounds yields the claimed recurrence. Necessity follows by restriction to each unshifted run.

The fixed-precision hypothesis is essential. Take a single common nonzero absolute offset h/2 at every width 2^i h. Its relative mark is 2^(−i−1), so none of the marks is zero, but their pairwise displacement is identically zero. The Gram is exactly that of the unshifted unstable ladder. Thus a count of nonzero marks has no uniform content if their denominators can grow with the ladder.

## Exact replay

On cells of the finest phase unit the Walsh product is constant. The centered ramp's linear slope integrates to zero against that product over the whole period, so the left endpoint sum below is exact for its coefficient. This tests 10,097 signed marker coefficients, including every other row in each tested bank, up to phase precision seven.

```js

const mod=(a,m)=>(a%m+m)%m;
const sign=x=>{let s=1;while(x){x&=x-1;s=-s;}return s;};
let state=17,tests=0;
for(let r=2;r<=7;r++)for(let trial=0;trial<180;trial++){
 const n=1+trial%6,R=1<<r,P=1<<(n+r-1);
 const marks=Array.from({length:n},()=>{state=(Math.imul(state,1664525)+1013904223)|0;return (state>>>10)&(R-1);});
 marks[trial%n]|=1;
 for(let i=0;i<n;i++)if(marks[i]&1){
  const pattern=(R-1)<<i;
  for(let j=0;j<n;j++){
   const width=R<<j,phase=(R/2-marks[j])<<j;let N=0;
   for(let x=0;x<P;x++)N+=sign(x&pattern)*(2*mod(x+phase,width)-width);
   if(i===j?Math.abs(N)*(R/2)!==P*width:N!==0)throw Error([r,trial,i,j,N]);
   tests++;
  }
 }
}
if(tests!==10097)throw Error("coverage");
console.log(tests);
```

The result extends a possible chart-level diagnostic for the [same-object comparison in M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54). It neither grants arbitrary phase moves nor recovers the missing cross-prime chart.
