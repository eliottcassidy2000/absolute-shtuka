# The Witt blind-locus coding gap holds at every prime p≥7

The [weighted erasure blind-locus result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a3d3295bd1c95a0c20851b67369741b4b0381f2/notes/project11-weighted-witt-blind-locus-nonlinear-digit-saving.md) proves the one-digit nonlinear saving at 7 and at all primes at least 31. The omitted primes are 11,13,17,19,23,29. An eight-coordinate slice proves difference surjectivity analytically at all p≥17; a third-order inclusion–exclusion handles 13; a finite symmetry-reduced witness replay closes 11.

Put d=p−2 and D={x in (F_p^*)^d : Q(x)=0}, Q(x)=sum x_i²+3(sum x_i)². The conclusion at all these primes is D−D=F_p^d and p^(d−2)<|D|≤p^(d−1), hence d−1 nonlinear symbols versus d symbols for any fixed affine bank. This is about all-label recovery on the specified nonlinear guard, not the actual Lean equalizer.

## Common reduction and the analytic cases

For a proposed nonzero difference v, write c=(I+3J)v. It is nonzero since 1+3d=−5 in F_p. The midpoint y must satisfy
```
c·y=0,    Q(y)=−Q(v)/4,    y_i≠±v_i/2.
```
For p≥17, if c has at least two nonzero entries, free eight coordinates containing two of them; freeze all others away from their forbidden values. The affine linear constraint leaves seven variables, with quadratic rank at least six. Each forbidden single-coordinate equality inside this slice leaves six variables, with quadratic rank at least four: the unfactored forms on 8 and 7 variables are I+3J, both nonsingular, and restriction to a hyperplane drops rank by at most two. If c has only one nonzero entry, put that coordinate to zero (legal because the corresponding diagonal entry of (I+3J)^−1 is 8/5, so v_i≠0). Free eight other coordinates. With no linear constraint there, the bounds only improve.

For an affine quadratic equation in s variables of rank r, the relative deviation from p^(s−1) is at most (p−1)/p^(r/2) for even r and p^−((r−1)/2) for odd r. This follows by summing additive characters after completing squares: the nonzero character sum acquires the quadratic character of the frequency exactly for odd r. A nonzero linear term on the radical instead gives zero deviation. Apply the even-rank bounds for ranks at least six and four in the two situations above; the larger odd ranks give no worse estimates. The normalized lower bound after removing up to 16 forbidden hyperplanes is
```
1 − (p−1)/p³ − (16/p)(1+(p−1)/p²)
 = [p(p−17)(p+1)+17]/p³ > 0.
```

For p=13, if c has at least four nonzero entries, choose eight free coordinates including four of them. Pinning at most three coordinate exclusions still leaves a nonzero linear condition. With t∈{0,1,2,3} pinned coordinates the remaining I+3J_(8−t) is nonsingular, so rank on its affine hyperplane is at least 6−t. If c has support at most three, first fix the support to satisfy the linear condition while avoiding the forbidden values, and free eight outside it. For support one use the preceding zero argument. For support two or three choose all but two of its variables arbitrarily legally, then use one variable to solve for the other; at most four values of the first variable are forbidden. This unconstrained slice has at least as good relative estimates as the constrained one.

Treat each free coordinate as having exactly two forbidden values by adding a dummy exclusion if necessary. Intersections on distinct coordinates now occur in counts binom(8,t)2^t, and intersections involving two different forbidden values of the same coordinate are empty. Third-order Bonferroni, taking lower counts at even t and upper counts at odd t, gives the normalized lower bound
```
1−12/13³ − (16/13)(1+1/13²)
   + (112/13²)(1−12/13²) − (448/13³)(1+1/13)
 = 4357/13⁴ > 0.
```

## Exact replay at p=11 and size verification

Permuting coordinates and multiplying all coordinates by the same nonzero scalar preserve D and therefore its difference set. It suffices to check the lexicographically first sorted representative of each scalar orbit of a nonzero multiset of nine entries. There are 92,377 nonzero sorted vectors and 9,251 orbit representatives. Find a midpoint by picking entries other than one pivot inside their allowed sets, solve the linear condition for the pivot, and check the quadratic equation. The deterministic seeded search below returned a checked witness for every representative; it used 118,235 trials in total and at most 127 for one representative. The proof uses successful checked witnesses, not any probabilistic confidence.

~~~js
const p=11,d=9, mod=x=>(x%p+p)%p;
const inv=Array.from({length:p},(_,x)=>
 Array.from({length:p},(_,j)=>j).find(j=>x*j%p===1)??0);
let seed=0x63d347,n=0,total=0,worst=0;
const rng=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 return Math.floor(seed*k/4294967296);};
function verify(v){
 let s=v.reduce((a,b)=>a+b,0);
 let c=v.map(x=>mod(x+3*s));
 let target=mod(-3*(v.reduce((a,b)=>a+b*b,0)+3*s*s));
 let j=c.findIndex(Boolean);
 let a=v.map(x=>{let h=6*x%p;return Array.from({length:p},(_,i)=>i)
   .filter(y=>y!==h&&y!==mod(-h));});
 for(let k=1;k<=4096;k++){
   let h=0,s=0,z=0;
   for(let i=0;i<d;i++)if(i!==j){let y=a[i][rng(a[i].length)];
     h+=c[i]*y;s+=y;z+=y*y;}
   let y=mod(-h*inv[c[j]]);
   if(!a[j].includes(y))continue;
   s+=y;z+=y*y;
   if(mod(z+3*s*s)===target){n++;total+=k;worst=Math.max(worst,k);return;}
 }
 throw Error("missing witness "+v);
}
let v=Array(d).fill(0);
function go(i,l){
 if(i===d){
   if(v.every(x=>x===0))return;
   for(let k=2;k<p;k++){
     let w=v.map(x=>x*k%p).sort((a,b)=>a-b);
     let j=0;while(j<d&&w[j]===v[j])j++;
     if(j<d&&w[j]<v[j])return;
   }
   verify(v);return;
 }
 for(let a=l;a<p;a++){v[i]=a;go(i+1,a);}
}
go(0,0);console.log(n,total,worst);
~~~

For the nonlinear lower bound, on each remaining prime the exact size follows from counting sequences of nonzero residues by the pair (sum, sum of squares): start at (0,0), add (x,x²) for every x≠0 at each step, and sum the entries with second coordinate −3 times the first squared. The resulting sizes at 11,13,17,19,23,29 respectively are
```
91180320
57154847640
67818889053224208
115047977357845856016
674758650922758946957000676
40819609745385929468050578910653347724
```
Each lies strictly above p^(p−4) and at most p^(p−3). The already verified sizes and lower bounds at 7 and at p≥31 supply the other primes. Thus no prime in the stated p≥7 regime is left open.
