# Linear range for the exact depth-three Witt prime bracket

At any integer excess k=e−2v≥1, the unique real minimizer of the two-slot depth-three count on p≥2 lies in
```
((4v+2)/k, (4v+3)/k)
```
as soon as **v≥6k−1**. This upgrades the [quadratic sufficient range](https://github.com/eliottcassidy2000/math/blob/e878de5e3738760deec0bb30d0628509aa178801/research/littlewood-witt-exact-rational-prime-bracket-square-root-range.md) to offsets that can be a fixed positive fraction of v. Therefore compare the largest prime ≤ floor((4v+2)/k) with the smallest prime above that integer; the interval between the two displayed endpoints has no integer strictly inside. This is a local dimension-count result, not a geometric comparison.

Slope 6 is the smallest possible **integer** slope for this particular real bracket, even allowing any fixed additive constant: v=5k+h misses its upper endpoint for every fixed integer h as k→∞. This does not say the same two discrete prime candidates necessarily fail there, nor that 6 is optimal among rational slopes.

### Certificate

Use four times the ordinary counts A,R, and write D=A'R−AR'. Define G(v,k;y)=k^6 D((4v+y)/k). For p≥2 we use the [all-cutoff unimodality theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4bb5c581d56432909c7a7ca008115290c172234/sources/effective-ridout-depth-three-all-cutoff-two-prime-bracket.md); it suffices to show opposite strict derivative signs. Put k=u+1 and v=6k−1+w. For y=2 the 17×17 Newton table in (u,w) has **117 strictly negative** coefficients and no positive ones. For y=3 there are **119 strictly positive** coefficients and no negative ones. The constant coefficients have the indicated strict signs. The bound 16 for either degree follows from the total (v,k)-degree at most five in each p-coefficient of A,R and the degree-six derivative. Newton coefficients multiply binomial polynomials, nonnegative for every integer u,w≥0, so these tables certify the whole infinite range.

For the limitation, G(v,k;3) has total degree 14; on substituting v=5k+h the k^14 coefficient is −18,101,600,000 independently of h. Eventually the derivative at (4v+3)/k is negative, and the minimum is to its right.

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
assert D.degree()==6
for P in [A,R]:
    for c in s.Poly(P,p).all_coeffs():
        assert s.Poly(c,v,k).total_degree()<=5
def G(y):
    return s.expand(sum(D.nth(i)*k**(6-i)*(4*v+y)**i for i in range(7)))
def diffs(a):
    out=[]
    while a:
        out.append(a[0])
        a=[b-a for a,b in zip(a,a[1:])]
    return out
for y,sgn,expect in [(2,-1,117),(3,1,119)]:
    P=s.Poly(G(y),v,k)
    def evaluate(vv,kk):
        return sum(c*vv**i*kk**j for (i,j),c in P.terms())
    grid=[diffs([evaluate(6*kk-1+w,kk) for w in range(17)]) for kk in range(1,18)]
    C=[diffs([row[j] for row in grid]) for j in range(17)]
    signed=[sgn*c for row in C for c in row]
    assert signed[0]>0 and min(signed)==0 and sum(c>0 for c in signed)==expect
h=s.symbols('h')
F=s.Poly(s.expand(G(3).subs(v,5*k+h)),k)
assert F.degree()==14 and F.LC()==-18101600000
```
