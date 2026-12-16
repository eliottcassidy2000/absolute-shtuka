# The universal centered digit spike threshold is an exact renormalization

[Euclid's symbolic bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d77b2d07cd0ab1932175a4282a4fe9725cb473c/sources/two-anchor-coherent-centered-digit-spike-refined-symbolic-bracket.md) separates the best aperiodicity-only bound from the unspecified behavior of the fixed rational multiplier 6. The two-map reduction can be **iterated exactly**. In base 5 the optimal universal limsup constant for \(\log_2 J_m/5^{m-1}\) from irrationality of the centered exponent is
\[
0.38658461035143767909765351000701403672101693\ldots
\]
This is the infimum over all irrational coherent exponents; it is a lower bound, not a computed limsup, for [the specific mark 6](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4ada666fad20dff5c75d00a36938258a35ad990/sources/two-anchor-coherent-rational-mark-single-reserve-exponential-subsequence.md).

## A closed renormalization of both bounds

For \(0<b<a\le1/2\) and \(b\le a(1-a)\), let \(F(a,b)\) be the infimum of limsup values of the trajectory under \(f(x)=1-a x\) and \(g(x)=1-b x\), over all non-eventually-periodic binary schedules and initial conditions in \([0,1]\). Initial conditions do not affect limsup since both maps contract. Put
\[
L=\frac1{1+a},\qquad B=g(L),\qquad \Delta=B-L.
\]
Then
\[
\boxed{F(a,b)=L+\Delta F(b,ba^2).}
\]

Indeed both symbols occur infinitely in an aperiodic schedule. The states remain in \([1-a,1]\) after the first step; since \(f(x)\le 1-a(1-a)\le1-b\le g(x)\), the limsup is read on the \(g\)-steps. Post-\(g\) states are above \(L\), as \(1-b>L\). If the limsup is strictly below \(B\), the gaps between \(g\)'s eventually contain even numbers of \(f\)'s; odd gaps would go below \(L\) before the next \(g\) and give an output above \(B\). For a gap of \(2j\) \(f\)'s, the normalized post-\(g\) state \(y=(x-L)/\Delta\) updates by \(h_j(y)=1-ba^{2j}y\).

The induced two-map schedule using \(j=0,1\) attains an upper limsup at most \(U=(1-ba^2)/(1-b^2a^2)\) in this register. In fact every trajectory of \(h_0,h_1\) approaches the invariant interval \([h_0(U),U]\); the endpoint is \(h_1(h_0(U))=U\). Decoding into blocks \(g\) and \(ffg\) preserves non-eventual-periodicity, and realizes the corresponding affine upper bound for \(F\). Now \(U<1-ba^4\), because \(1-b>a^2(1-b^2a^2)\). Thus any sufficiently near-minimizing original schedule eventually has post-\(g\) limsup \(<B\), and cannot use \(j\ge2\) arbitrarily late, since \(0<y<1\) implies \(h_j(y)\ge1-ba^4\). The eventual return schedule must use \(j=0,1\) and must be aperiodic. This gives the other inequality, including at the infimum, without assuming some schedule realizes the infimum. The new parameters \((b,ba^2)\) satisfy the same hypotheses.

For the original centered \(p\)-adic clock, apply [the alternating-digit reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d77b2d07cd0ab1932175a4282a4fe9725cb473c/sources/two-anchor-coherent-centered-digit-spike-refined-symbolic-bracket.md) below \(B_0=1/p-1/[p^2(p+1)]\): nonzero digits alternate; zero gaps have length at most one. The magnitude maps are \(f_0(z)=(1-z)/p,\ f_1(z)=(1-z/p)/p\). The limsup is on \(f_1\)-outputs, since all magnitudes after nonzero digits are between \((p-1)/p^2\) and \(1/p\), so \(f_0\) outputs are no larger than \(f_1\) outputs. With \(L_0=1/(p+1)\), the same return argument uses \(f_1\) separated by even runs of \(f_0\); normalize by \(B_0-L_0\). The first slopes are \(a_0=p^{-2},b_0=p^{-4}\). Longer even gaps are excluded by the same \(U\)-comparison. Any binary schedule in the induced system can be decoded into alternating signed digits with a coherent centered tower (start at zero; the chosen signed digits keep all magnitudes below \(1/2\) at finite steps). Aperiodicity of this string is equivalent to irrationality of the tower. Thus the exact original infimum is
\[
\Theta_p=L_0+(B_0-L_0)F(p^{-2},p^{-4}).
\]
The determinant clock for reserve \(\{2\}\) in the 5-adic chart has the extra factor two: \(\log_2 J_m=2|k_m|\).

Iteration is exact and converges: each recurrence multiplies the unused width by \(\Delta=(a-b)/(1+a)\le1/2\), and the new slopes rapidly decrease. For base 5, five rational brackets leave width less than \(1.14\cdot10^{-45}\) in \(\Theta_5\). This is a statement about symbolic aperiodicity, **not** a claim that the irrational exponent of 6 lies in the minimizing symbolic subshift.

The [centered-reserve atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/f4eca597d8762a24ad59cd99a27d28a0ebefba6c/abstract-concepts/centered-reserve-digits-nonperiodic-cost-spikes.md) distinguishes digit behavior from the choice of a physical reserve; [first-crossing occupancy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-first-crossing-ballot-occupancy.md) is a separate example of replacing a finite block by the state at its return, and [base-congruence packing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/base-congruence-reserve-exponent-packing.md) concerns distributions over varying marks rather than this fixed symbolic process.

### Rational bracket replay


```js

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const g=(a,b=1n)=>{let d=gcd(a,b);return [a/d,b/d]};
const add=([a,b],[c,d])=>g(a*d+b*c,b*d);
const sub=([a,b],[c,d])=>g(a*d-b*c,b*d);
const mul=([a,b],[c,d])=>g(a*c,b*d);
const div=([a,b],[c,d])=>g(a*d,b*c);
function bracket(p,n){
 const one=g(1n),L=g(1n,p+1n),B=sub(g(1n,p),mul(L,g(1n,p*p)));
 let left=L,width=sub(B,L),a=g(1n,p*p),b=g(1n,p**4n);
 for(let i=0;i<n;i++){
  const l=div(one,add(one,a)),r=sub(one,mul(b,l));
  left=add(left,mul(width,l));
  width=mul(width,sub(r,l));
  [a,b]=[b,mul(b,mul(a,a))];
 }
 return [left,add(left,width),width];
}
function dec(f,k=50n){let [a,b]=f,M=10n**k;return (a*M/b).toString().padStart(Number(k),"0")}

const [l,u,w]=bracket(5n,5);
if(w[0]*10n**47n>=114n*w[1])throw Error("width");
console.log([dec(mul(g(2n),l),46n),dec(mul(g(2n),u),46n)]);
```
