# The sharp switch to increasing odd-prime order in the depth-three Witt gate

Use the exact-total count A_p and strict first-slot count R_p from the [depth-three prime-2 switch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md). The cutoff is ν≥1 and total degree e≥2ν. Unlike the prime-2 switch, this result compares **every pair of odd primes**, not just the minimum with a fixed designated prime.

Define E(ν)=⌊46ν/15⌋+δ(ν), where δ=2 for ν mod 15 in {0,1,…,8} and δ=3 otherwise, except δ(8)=3. Then:

* For every e≥E(ν), the ratios A_p/R_p are strictly increasing through the odd primes. In fact the comparison holds for all integers 3≤p and q≥p+2.
* For every 2ν≤e<E(ν), already A_5/R_5<A_3/R_3. Thus the line is sharp for increasing odd-prime order. This does not classify the minimizing odd prime below it.

For example, at ν=1,2,8,23 the thresholds are respectively 5,8,27,72. Above the existing prime-2 switch the all-prime ordering is therefore fully resolved. Near the midpoint one still has the [escaping minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b6e86699c8b285158b72adc5dc905d63f8963ff/sources/effective-ridout-near-midpoint-worst-prime-escapes.md); this theorem does not contradict that behavior.

## Pairwise slope and finite correction

Let D=A_q R_p−A_p R_q. Its top homogeneous part in (e,ν), with p,q fixed, is
```
p² q² (q−p) e⁴ ν² (e−ν)² · [pq(e−2ν)−2(p+q)ν] / 960.
```
For fixed distinct ordered bases this gives the proportional-degree crossover e/ν=2+2/p+2/q on the region e≥2ν. Thus among odd-prime pairs the last leading-order crossover is 3 versus 5, at 46/15. The leading form alone does not imply any finite correction, or uniformity as p and q vary.

For uniformity substitute p=3+z, q=p+2+w, e=E(ν)+x. The 15 moving residue families use ν=15y+r with r=1,…,15, replacing r=8 by r=23. They have 1,507 nonzero coefficients each, all positive. The singleton ν=8 has 232, also all positive. Hence D>0 throughout the upper region. For the lower region use only p=3,q=5 and set e=(2ν+(E(ν)−1)u)/(1+u). The degree of D in e for this pair is seven. Multiply by (1+u)^7 and expand. All nonzero coefficients are negative (79 in each moving family and eight in the singleton). The constant is negative, and the coefficient of u^7 at y=0 is negative, so the closed window including both endpoints is strict. This proves the comparison over real e inside each fixed lower window and in particular at every integer degree.

## Exact replay

The summation partitions the remainder into 0, a nonzero multiple of the base, and the remaining residues. The summand is the product of the one-slot counts in those three cases. No bound on the input degree or prime is used.

```python
import sympy as S
p,P,e,v,j,i,x,y,z,w,u = S.symbols('p P e v j i x y z w u')
n=e-i
c0=(i+1)*(n+1)*(1+i*p/2)*(1+n*p/2)
cm=(i+1)*n*S.summation((j+1+i*p/2)*(p-j+1+(n-1)*p/2),(j,1,p-1))
cu=(i+1)*n*(p-1)*S.summation((j+1+i*p/2)*(p-j+(n-1)*p/2),(j,0,p-1))
c=S.expand(c0+cm+cu)
A=S.expand(S.summation(c,(i,0,e)))
R=S.expand(S.summation(c,(i,0,v-1)))
D=S.Poly(S.expand(A.subs(p,P)*R-A*R.subs(p,P)),e,v)
top=sum(a*e**k*v**l for (k,l),a in D.terms() if k+l==9)
F=p**2*P**2*(P-p)*e**4*v**2*(e-v)**2*(p*P*(e-2*v)-2*(p+P)*v)/960
assert D.total_degree()==9 and S.expand(top-F)==0
D=D.as_expr()
odd=D.subs({p:3+z,P:5+z+w},simultaneous=True).expand()
fixed=S.Poly(D.subs({p:3,P:5}),e)
assert fixed.degree()==7
cases=[(15*y+r,46*y+(46*r)//15+(2 if r%15<=8 else 3),False)
       for r in range(1,16) if r!=8] + [(15*y+23,46*y+72,False),(8,27,True)]
for V,E,single in cases:
    hi=S.Poly(odd.subs({v:V,e:E+x},simultaneous=True),x,y,z,w)
    assert len(hi.terms())==(232 if single else 1507)
    assert min(hi.coeffs())>0 and hi.eval({x:0,y:0,z:0,w:0})>0
    a=2*V+(E-1)*u
    low=S.Poly(sum(fixed.nth(k).subs(v,V) * a**k*(1+u)**(7-k)
                   for k in range(8)),u,y)
    assert len(low.terms())==(8 if single else 79)
    assert max(low.coeffs())<0
    assert low.coeff_monomial(1)<0 and low.coeff_monomial(u**7)<0
```

The count concerns the released auxiliary-form dimension gate. It provides neither the comparison between places nor a global shtuka construction.


## The exact 5-versus-7 line and its delayed rounding class

The same proof works for the tail of primes starting at 5. Define E_5(ν)=⌊94ν/35⌋+δ_5, where δ_5=1 on residues {0,3,6,9,19,22,25} mod 35 and δ_5=2 elsewhere. Add residue 28 to the δ_5=1 list **only at ν≥378**. Then the ratios over all primes ≥5 increase strictly for e≥E_5(ν) (the inequality again holds for all integer bases q≥p+2, p≥5). For 2ν≤e<E_5(ν), already the pair 5,7 reverses. This is stronger than the [eventual pairwise rounding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b8d7d872b0e83b9240eb706b77c165afeff8c61/sources/effective-ridout-exact-eventual-three-five-seven-switches.md): it covers every cutoff, orders the whole prime tail, and locates the delayed rounding exactly. For instance the line is at e=923 for ν=343 but e=1016 for ν=378; the latter has shifted down one degree from the naive continuation of the earlier class.

For the proof reuse the code above with the following case list and change the upper and lower base substitutions to (5+z,7+z+w) and (5,7). All 35 moving cases have precisely the same coefficient counts as before, positive above and negative below. The ten fixed cutoffs likewise have 232 positive and 8 negative respectively.

```python
early = {0,3,6,9,19,22,25}
cases = [(35*y+r, 94*y+(94*r)//35+(1 if r%35 in early else 2),False)
         for r in range(1,36) if r!=28]
cases += [(378+35*y,1016+94*y,False)]
cases += [(28+35*j,77+94*j,True) for j in range(10)]
```
