# Two-prime reduction one step above the depth-three Witt midpoint

Let v be the strict first-slot cutoff, e=2v+1, and let A and R be the total and strict-sublevel counts of the [depth-three gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md). Prior work [shows a moving minimizer p/v→4](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md). At this rung we can reduce the exact discrete minimization to **two primes**, uniformly in v:

* For v≥5, compare the largest prime below 4v+2 with the smallest prime above it. No other prime minimizes. Compare the original ratios by cross multiplication, retaining both in case of equality.
* For v=1,2,3,4 the unique winners are 7,11,17,19.
* There is no bounded additive prime-search window around 4v+2 that works for every v. For any fixed radius B, choose distinct odd primes q_j, one for every integer |j|≤B. The congruences 4v+2+j≡0 (mod q_j) have a common residue class. At sufficiently large v in it all those entries are composite. This does not contradict the exact two-candidate reduction.

## Why the two primes suffice

Extend the grouped counts polynomially to real p>0, without treating real p as a Witt base. Each coefficient of R in p is positive at v≥1 (the replay also certifies this); the derivative of A/R has numerator D=A'R−AR'. In p, D has zero constant term, strictly negative coefficients in degrees 1 through 5, and a strictly positive coefficient in degree 6. Dividing by p^6 makes it strictly increasing for p>0, from negative infinity to a positive limit. Thus there is a unique real minimizing base, with strict decrease on its left and strict increase on its right.

At v≥5 the derivative is negative at 4v+2 and positive at 4v+3. Both sides are proved by coefficient signs after shifting v to start at 1 or 5. The integer 4v+2 is composite, and there is no integer strictly between the two derivative checks. This places the optimal prime among the stated two candidates, independently of prime gaps and without an asymptotic error on the prime choice. Comparing the leading v^13 coefficients in D(4v+c,v) gives a nonzero positive multiple of c−2, so the real minimizer is 4v+2+O(1/v), from above. This last estimate is not needed to choose the two primes.

## Exact coefficient certificate

The code uses four times the ordinary counts, since the one-slot count times two has integer coefficients. The grouped count for q fixes the quotient of the first slot by p², separating remainder zero, a nonzero multiple of p, and all other remainders. The degree in p is at most four and that in v at most five for each count: the summed expression has total degree at most four in q and e. The derivative cross-product has degree at most six in p after its top terms cancel, and degree at most ten in v. After substituting a linear function of v for p, degree at most sixteen suffices. Forward differences in the nonnegative shifted variable are coefficients in the binomial basis; checking their signs proves the inequalities on every integer v in range. The derivative sign in p then holds on the positive real axis for each such v.

```python
import sympy as s
p,v,q,j,y=s.symbols('p v q j y')
e=2*v+1
n=e-q
b=1+(n-1)*p/2
c0=(q+1)*(n+1)*(1+q*p/2)*(1+n*p/2)
cm=(q+1)*n*s.summation((j+1+q*p/2)*(b+p-j),(j,1,p-1))
cu=(q+1)*n*(p-1)*s.summation((j+1+q*p/2)*(b+p-1-j),(j,0,p-1))
c=s.expand(4*(c0+cm+cu))
A=s.expand(s.summation(c,(q,0,e)))
R=s.expand(s.summation(c,(q,0,v-1)))
D=s.Poly(s.expand(s.diff(A,p)*R-A*s.diff(R,p)),p)
def diff_coeff(poly,start,degree):
    arr=[poly.subs(v,start+i) for i in range(degree+1)]
    out=[]
    while arr:
        out.append(arr[0])
        arr=[b-a for a,b in zip(arr,arr[1:])]
    return out
def sign(poly,start,degree,sgn):
    a=diff_coeff(poly,start,degree)
    assert sgn*a[0]>0 and all(sgn*z>=0 for z in a)
for pdeg in range(5):
    sign(s.Poly(R,p).nth(pdeg),1,5,1)
assert D.degree()==6 and D.nth(0)==0
for pdeg in range(1,7):
    sign(D.nth(pdeg),1,10,1 if pdeg==6 else -1)
F=D.as_expr()
sign(F.subs(p,4*v+2),1,16,-1)
sign(F.subs(p,4*v+3),5,16,1)
g=s.Poly(s.expand(F.subs(p,4*v+y)),v)
assert g.degree()==13
lead=s.Poly(g.nth(13),y)
assert lead.degree()==1 and lead.nth(1)>0 and lead.eval(2)==0
for z,b,c,w in [(1,7,11,7),(2,11,13,11),(3,13,17,17),(4,19,23,19)]:
    assert F.subs({p:b,v:z})<0<F.subs({p:c,v:z})
    candidate=lambda b: (A/R).subs({p:b,v:z})
    assert candidate(w)<candidate(b+c-w)
```

## Archive cross-checks

* [Mondrian residual cycles](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/filtered-cycle-residual-code-mondrian.md): cancellation exposes a second deciding expression; here it is the differentiated ratio after the highest degree cancels.
* [Short Pell reflections](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/pell-short-reflection-relations-and-disjoint-dyadic-banks.md): exact local candidate reduction is different from a uniform location bound. Here a moving arithmetic obstruction makes every fixed additive window fail.
* [First-drop versus first-join frontiers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/first-drop-first-join-ferrers-frontiers.md): the real turning point is not an admissible witness. Keep the two first admissible hits and compare their exact receipts. No dynamics equivalence or geometric shtuka comparison is asserted.

This covers e=2v+1 at depth three. It does not establish unimodality on other rungs or transport between the local prime models.
