# Sharp finite-window comparison in the original Artin pole

Use the actual assembly [P.M50667:149–165](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M50667.lean#L149-L165) and the [boundary-square split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ec210a5c25ae4600b09a8778bccd71f6700ff124/sources/artin-explicit-formula-pole-boundary-square-and-tail-energy.md). Let a=1/2−δ>0, H=Σ F_σ supported on [0,T], and g=|G|. Set E±=∫∫H(u)H(v)e^(±a|u−v|) du dv. The residue is R=(E+ + E−)/(2g), the moved pole-line integral including 1/(2π) is −E−/(2g), and their sum is P=E+/(2g).

## The antiperiodic comparison

For any real signed H, E−≥e^(−aT)E+. The difference kernel on |x|≤T is
```
e^(−a|x|) − e^(−a(T−|x|))
 = (1+e^(−aT)) Σ_(j∈Z) (−1)^j e^(−a|x+jT|).
```
For the signed periodization on the right, the antiperiodic Fourier frequencies are ω_k=(2k+1)π/T. Its coefficients are 2a/[T(a²+ω_k²)]>0: unfold the integral over one period, noting that the sign of a shift by T cancels the multiplier (−1)^j. The absolutely convergent series makes the difference energy a positive weighted sum of |∫ H(u)e^(iω_k u)du|². Therefore **P≤R/(1+e^(−aT))**. If H≥0, also **P≥R/2**, since e^(a|u−v|)≥cosh(a(u−v)). Both factors are sharp on nonnegative test functions: narrow packets at one point approach the lower ratio, and equal-mass packets at the two ends approach the upper ratio. A substitute that keeps only half the residue must revisit the downstream parameter choice; it does not automatically replace the proof's residue-minus-loss step.

## Sharp pole-line L² coefficient

The source [P.M35945:16–21](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M35945.lean#L16-L21) uses 8π uniformly to bound the (not yet divided by 2π) pole-line loss by the group sum of L² norms. At fixed a,T the exact coefficient is **2πa/(a²+κ²)**, with κ tan(κT/2)=a and 0<κ<π/T. Indeed for K(u,v)=e^(−a|u−v|), h(u)=cos(κ(u−T/2)) is strictly positive. It obeys h′(0)=a h(0), h′(T)=−a h(T). The same Robin conditions hold for Kh, and (−∂²+a²)Kh=2a h. Uniqueness by integration by parts gives Kh=2a h/(a²+κ²). The weighted elementary inequality 2|X(u)X(v)|≤X(u)²h(v)/h(u)+X(v)²h(u)/h(v) proves that eigenvalue is the sharp integral norm. The pole-line integral before normalization is −π E−/g and ||Σ F_σ||²≤g Σ||F_σ||². All F_σ equal to h on [0,T] and zero elsewhere attain equality and have bounded variation.

These isolated pole estimates leave the distinct [weighted logarithmic derivative](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M13286.lean#L90-L139) untouched. No Lean build or new Artin or absolute-shtuka proof is claimed.
