# Explicit integer center for the escaping depth-three Witt prime

This sharpens the [two-prime continuous bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09010ff9a886586d2b6243b50ad723818ef5aa7b/sources/effective-ridout-midpoint-prime-bracket-curvature.md). A [parallel calculation](https://github.com/eliottcassidy2000/math/blob/00332f6c781ac66588544e7f87c9f3f45c148fe6/research/witt-depth-three-continuous-worst-prime-center-and-two-prime-reduction.md) finds the constant shift with an unsigned error; the next coefficient below fixes the rounding. For each fixed integer k≥1 and sufficiently large cutoff v, at total e=2v+k the exact worst prime is one of **the greatest prime ≤ floor((4v+2)/k) and the least prime > floor((4v+2)/k)**. Compare the two exact ratios, with no need to solve a stationary polynomial or estimate prime gaps. In particular the non-strict inequality matters when k divides 4v+2 and the quotient is prime.

The real minimizing base admits the expansion
```
p* = (4v+2)/k + (71k−8)/(12kv) + O_k(v^−2).
```
The correction has positive sign for every k. Once it is less than 1/k, the stationary point is strictly between floor((4v+2)/k) and the next integer. The first rung has a uniform [small-cutoff certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/34ee5362b17f8d1a87c6daf9ba86f01bb46e67ca/sources/effective-ridout-near-midpoint-two-prime-exact-reduction.md); the statement here is eventual for each fixed k.

### Derivative proof

With four times the grouped counts use D=A'R−AR'. Its constant term vanishes. The leading coefficients in v at p-degrees 1 through 6 are respectively
```
−(8/3)v^6, −(4/3)v^7, −(96/5)v^7,
−(116/15)v^8, −(16/15)v^9, (4k/15)v^8.
```
For fixed positive k this gives the sign pattern −−−−−+ eventually. Since R has positive leading coefficients in v at every p-degree, R>0 for p>0 eventually. Dividing D by p^6 yields a strictly increasing function from negative infinity to a positive limit. Thus A/R decreases and then increases on the entire positive axis, not merely below its infinite-prime limit.

Set G(v,y)=k^6 D(v,(4v+y)/k). Its degree in v is 13, with v^13 coefficient (4096k/15)(y−2). At y=2 the v^12 coefficient equals −(4096k/15)(71k−8)/12. After dividing by v^13, the root near 2 is simple at 1/v=0; Taylor expansion (or the implicit function theorem) gives y=2+(71k−8)/(12v)+O_k(v^−2), proving the claim. These coefficient identities use the residue-zero / nonzero-multiple / other-remainder split of the depth-three gate.

### Symbolic replay

```python
import sympy as s
p,v,q,j,y,k=s.symbols('p v q j y k')
e=2*v+k
n=e-q
b=1+(n-1)*p/2
c0=(q+1)*(n+1)*(1+q*p/2)*(1+n*p/2)
cm=(q+1)*n*s.summation((j+1+q*p/2)*(b+p-j),(j,1,p-1))
cu=(q+1)*n*(p-1)*s.summation((j+1+q*p/2)*(b+p-1-j),(j,0,p-1))
c=s.expand(4*(c0+cm+cu))
A=s.expand(s.summation(c,(q,0,e)))
R=s.expand(s.summation(c,(q,0,v-1)))
D=s.Poly(s.expand(s.diff(A,p)*R-A*s.diff(R,p)),p)

D=s.Poly(s.expand(s.diff(A,p)*R-A*s.diff(R,p)),p)
assert D.degree()==6 and D.nth(0)==0
for i,d,num in [(1,6,-40),(2,7,-20),(3,7,-288),(4,8,-116),(5,9,-16),(6,8,4*k)]:
    P=s.Poly(D.nth(i),v)
    assert P.degree()==d and s.expand(15*P.LC()-num)==0
assert [s.Poly(s.Poly(R,p).nth(i),v).LC() for i in range(5)]==[2,2,s.Rational(5,6),s.Rational(4,3),s.Rational(8,15)]
G=s.Poly(s.expand(sum(D.nth(i)*k**(6-i)*(4*v+y)**i for i in range(7))),v)
assert G.degree()==13 and s.expand(15*G.nth(13)-4096*k*(y-2))==0
assert s.expand(180*G.nth(12).subs(y,2)+4096*k*(71*k-8))==0
```

This addresses discrete selection in a local dimension test, not geometry or descent.
