# Delayed ramification jets give a nonadditive residue filtration: exact phase masks and rational-function decision

26 December 2026. Extend [the exact named residue-degree threshold](https://github.com/eliottcassidy2000/absolute-shtuka/commit/581ab69aa30a026c8e1c813af75a9bfced29fa97) to its optional delayed-jet chart. The new filtration can have actual holes: two low-degree residue functions may be separately accessible while their sum is not. This is a complete finite mask description in fixed coordinates, not a statement about global absolute shtuka descent.

The underlying M82773 source crosswalk is [here](https://github.com/eliottcassidy2000/absolute-shtuka/commit/90136dd39c76b50cdd3dd5efbdbb2935d86df254), including the distinction between a normalized restriction of a valuation and a bounded named-coordinate observer.

## 1. Delayed chart and exact cost for one leading monomial

Let k be any field, N>=2, e|D, f=D/e, M>=0. Embed k(U,V) in k(t,z) by
```
U=t^D, V=t^(DN)+t^(DN+MD+e)z,
W=V-U^N, Z=z^f.
```
Write c=Mf+1, g=Nf+c=(N+M)f+1 and w(l)=floor(l/N)+(l mod N). A named polynomial is measured in the original U,V total degree, not in U,W.

Group monomials of a named polynomial into weight slices l=i+Nj. Each slice has form t^(Dl) G_l(1+t^(MD+e)z). Let b be the vanishing order of G_l at X=1. Its first term is a scalar times t^(Dl+(MD+e)b) z^b. Since the allowed j lie in an interval and factoring out its smallest power of X does not change the vanishing order at 1, the necessary slice conditions at cap r are
```
l>=Nb,   w(l)+(N-1)b<=r.
```
Indeed, the j-span must be at least b and the largest allowed j is floor(l/N). Therefore the smallest exponent is <=floor(l/N)-b. The degree of its monomial is l-(N-1)j, at least w(l)+(N-1)b.

These conditions are also sufficient over every field: write a=l mod N, h=floor(l/N)-b and use
```
U^a V^h W^b.
```
Its leading coefficient is exactly z^b, order Dl+(MD+e)b, and original named degree a+h+Nb=w(l)+(N-1)b. In any polynomial the lowest-order contributions from different weight slices cannot cancel because tied slices have distinct b and z is transcendental. Thus the entire possible leading-coefficient space at any fixed order is the linear span of these available monomials. This is an exact characterization, not just the cost of one convenient lift.

## 2. Exact phase mask theorem for rational residues

For j>=0 and s in {0,...,N-1}, define the finite mask
```
S_(j,s)(r) = { i in [0,j] : Nfi+w(g(j-i)+s)<=r }.
```
**The nonzero residue image at named cap r consists exactly of the ratios A(Z)/B(Z) whose numerators and denominators have support in one common S_(j,s)(r), with 0 and j in their joint support.** Here A,B in k[Z], B!=0; zero is also attained. It suffices to take j<=floor(r/(Nf)). The ratio need not be written in reduced form. There is no assumed independence of separate numerator and denominator choices.

Proof: a nonzero residue must be a ratio of leading coefficients at equal t-order. Since f divides every difference of their b-exponents, let b0 be the smallest b across both and write b=b0+fi. Cancel the common z^b0. The corresponding weights have the form l_i=l0-ci. Subtract N b0 from every l_i; this retains the nonnegative weight constraint after b0 is removed and decreases degree by exactly N b0, by the w formula. Now the least b is zero and the largest is fj for some j. Hence l0>=gj. Reducing l0 by multiples of N only decreases the degree costs uniformly while retaining all weight inequalities until l0=gj+s with 0<=s<N. Substitution gives original degree cost Nfi+w(g(j-i)+s). This proves necessity.

Conversely for any such mask set l_i=gj+s-ci and b_i=fi. The monomial lift in section 1 gives elements with common order D(gj+s) and leading coefficients Z^i. Lift the coefficients of A and B by linear combinations of these very terms. Nonzero leading coefficients cannot cancel, and their quotient has the prescribed residue. This proves sufficiency, including the case of arbitrary characteristic.

### Reduced rational form: a finite linear algebra test

Given a coprime reduced pair A0,B0, neither jointly divisible by Z, let j0=max(deg A0,deg B0). For each j0<=j<=floor(r/(Nf)) and phase s, seek a polynomial C of degree j-j0, with first and last coefficients nonzero, such that both A0*C and B0*C vanish in the coordinate positions outside S_(j,s)(r). These are homogeneous linear constraints on the coefficients of C. A suitable C exists iff the solution space is not contained in the zero-constant hyperplane or the zero-top-coefficient hyperplane. The union of two proper linear hyperplanes cannot cover a vector space, even over F2. This gives an exact finite test for a specified rational function, with no hidden search through rational representations. The common multiplier cannot simply be ignored when masks have holes.

## 3. Closed first nonconstant threshold and slope

Write g=NQ+rho, 0<=rho<N. The least cap for ANY nonconstant residue, equivalently for Z itself, is
```
R1 = max(Nf,Q)                                      if rho=0;
R1 = min(max(Nf,Q+rho), max(Nf+N-rho,Q+1))             otherwise.
```
For j=1 the cap is min_s max(Nf+s,w(g+s)). Both costs rise with s inside the two pieces split at s=N-rho, so only s=0 and that junction need checking. Every j>=2 costs at least max(Nfj,ceil(gj/N)), which dominates max(Nf+N-1,ceil(g/N)) and thus R1. Hence no higher-height function can undercut the first generator. M=0 recovers the earlier R1=Nf.

More broadly let L=max(Nf,g/N). Any residue of reduced rational height j requires cap >=ceil(jL) (even a nonreduced lift cannot reduce the height). Every rational function of height <=j is attained by cap <=ceil(jL)+N-1, by taking s=0 and all i with w(g(j-i))<g(j-i)/N+N. If g is divisible by N, the formula is exact with no error: the complete image is the rational functions of height <=floor(r/L), because the cost at phase s=0 is affine in i and all heights up to that limit align. If not, internal phase spikes can matter.

## 4. Concrete nonadditivity, valid over every field

Choose N=3, f=1, M=4 and any D=e. Then g=8, Z=z and the first nonconstant cap is 4. The ratio W/(U^2 V^2) exposes Z at cap 4. At cap 6 the ratio W^2/(U V^5) exposes Z^2. But Z+Z^2 is not in the cap-6 image.

Indeed the reduced pair (Z+Z^2,1) needs all three support indices 0,1,2. Any common multiplier of positive degree would force j>=3, whose degree cost >=Nfj=9. At j=2 with cap 6 the top cost 6+s forces s=0. Costs for i=0,1,2 are respectively 6,7,6. The middle slot is absent. This is an exact failure of additivity of the bounded rational residue image, even though arbitrary field residues themselves form a field. The obstruction is the actual named-degree filter and phase mask, not the ramification index or an omitted normalized jet. At cap 7 all three align. This example also shows why replacing the mask by the maximal degree or by a scalar rank loses information.

## 5. Integer replay

The following verifies the slice formula by independently enumerating the j interval on 507,958 finite cases, checks the closed first threshold across 3,608 parameter triples and the two-sided full-height band at j=1..4 (14,432 checks). The algebraic proof covers arbitrary parameters and characteristic.

```js

const w=(N,l)=>Math.floor(l/N)+l%N;
let checks=0;
for(let N=2;N<=12;N++)for(let r=0;r<=32;r++)for(let l=0;l<=N*r;l++){
 let J=[];for(let j=0;N*j<=l;j++)if(l-(N-1)*j<=r)J.push(j);
 for(let b=0;b<=Math.floor(l/N)+1;b++){
  let actual=J.length>0&&J.at(-1)-J[0]>=b;
  let predict=l>=N*b&&w(N,l)+(N-1)*b<=r;if(actual!==predict)throw Error("slice");checks++;
 }
}
let rchecks=0;
for(let N=2;N<=12;N++)for(let f=1;f<=8;f++)for(let M=0;M<=40;M++){
 let g=(N+M)*f+1,Q=Math.floor(g/N),rho=g%N;
 let min=Math.max(N*f,Q+rho);if(rho)min=Math.min(min,Math.max(N*f+N-rho,Q+1));
 let brute=Math.min(...Array.from({length:N},(_,s)=>Math.max(N*f+s,w(N,g+s))));
 if(min!==brute)throw Error("threshold");
 for(let j=1;j<=4;j++){let cost=Math.min(...Array.from({length:N},(_,s)=>Math.max(...Array.from({length:j+1},(_,i)=>N*f*i+w(N,g*(j-i)+s)))));let lo=Math.ceil(j*Math.max(N*f,g/N)-1e-9);if(cost<lo||cost>lo+N-1)throw Error("bounds");rchecks++;}
}
console.log({checks,rchecks});

```

## Archive mechanism and scope

The [rational counter-chart degree bound](https://github.com/eliottcassidy2000/math/commit/3d6e511ea2901d9bc51b90cbde6b38834bce017d) retains numerator and denominator degrees before interpreting a common leading read. Its word-count estimate concerns a different Collatz model and is not used as a valuation theorem. The [residue-tree precision card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) distinguishes ordered precision data from a scalar degree. The [four-contact residue correction](https://github.com/eliottcassidy2000/math/commit/c903273138409deb2e3a962ebc4da6bf21a116d1) similarly requires alignment of multiple witnesses before reading one lower residue.

The finite masks compute the original named-degree filtration for the delayed local family. They do not compute a global absolute shtuka chart, and do not imply descent or any global valuation classification. Next: several delayed Newton terms, especially ties between independent residue variables, need a multigraded support-alignment test rather than one scalar f.
