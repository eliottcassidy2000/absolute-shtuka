# The Polynomial Values unit-frame argument admits a sharp coupled affine chart

The [#1147 reading-edition passage](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Edition/P/Arithmetic/J/JacobianHeightEstimate.lean#L259-L299) uses two added coordinates x+1 and y+1 so every finite place has two unit-valued coordinates with an invertible tangent minor. The original code is [project-07 M34555](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-07/src/P/M34555.lean#L253-L293); [lines 109–136](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-07/src/P/M34555.lean#L109-L136) contain `w634368`, `w608367` and `v812463` for unit-or-successor, the identity-gradient minor and the shifted graph frame. The [original specialization](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-07/src/P/M05948.lean#L8-L10) calls the resulting Jacobian estimate. The source's last step only needs the selected logarithmic determinant to have p-adic absolute value one, not for the underlying gradient matrix to be the identity.

## A coupled replacement and its sharp coefficient height

Keep original coordinates x,y. Add two affine integer coordinates
`f=1+2x+3y` and `g=1+3x+4y`. At every rational prime p and every residue point, some pair among {x,y,f,g} has unit values and unit gradient determinant.

- If both x,y are units, use them. If both are zero modulo p, use f,g: both values are 1, with determinant −1.
- If x alone is a unit, at p=2 use f, which is 1 and has odd y derivative. At p=3 use g, which is 1 and has nonzero y derivative. At p≥5 both y derivatives are units and the restricted values 1+2x and 1+3x cannot both vanish.
- If y alone is a unit, at p=2 use g and at p=3 use f. At p≥5 both x derivatives are units and 1+3y and 1+4y cannot both vanish.

For selected coordinates F_i,F_j the tangent logarithmic determinant is det(∇F_i,∇F_j)/(F_i F_j). Thus the finite-place contribution again vanishes. The choice works as stated for integral coordinates; it is not a claim for arbitrary rational points with denominators.

Two auxiliary affine coordinates are necessary already at the origin modulo 2; the original coordinates have no unit values there. In any universal two-coordinate library their constant values are ±1 and their gradient determinant is ±1: evaluate at the origin modulo every prime. Normalize the constant signs to +1. The maximum absolute linear coefficient of a genuinely coupled library (not a signed permutation) is **at least 4**. In fact among those of coefficient bound 4 there are exactly 8 signed permutation matrices and 16 coupled matrices, the latter given by row and column permutations and column sign changes of the displayed example. The finite check below proves the lower bound and exhaustiveness by testing only p=2,3,5,7,11. The earlier case proof makes that finite-screen output sufficient, since every surviving candidate is obtained by symmetries of the unit-frame property.

```python
from itertools import combinations, product
def check(A,p):
 a,b,c,d=A
 for x,y in product(range(p),repeat=2):
  F=[(x,1,0),(y,0,1),(1+a*x+b*y,a,b),(1+c*x+d*y,c,d)]
  if not any(v%p and w%p and (r*s-t*u)%p
      for (v,r,t),(w,u,s) in combinations(F,2)):
   return False
 return True
M=(2,3,3,4)
orbit=set()
for q in [(2,3,3,4),(3,4,2,3),(3,2,4,3),(4,3,3,2)]:
 a,b,c,d=q
 for u,v in product([-1,1], repeat=2): orbit.add((u*a,v*b,u*c,v*d))
signed_perms={(a,0,0,b) for a,b in product([-1,1],repeat=2)} | {
 (0,a,b,0) for a,b in product([-1,1],repeat=2)}
good={A for A in product(range(-4,5),repeat=4)
      if abs(A[0]*A[3]-A[1]*A[2])==1
      and all(check(A,p) for p in [2,3,5,7,11])}
assert good==orbit|signed_perms and len(orbit)==16
assert all(max(map(abs,A))==4 for A in orbit)
```

The two extra functions still have degree one, so this replacement does not increase their degree sum. It can increase coefficient-height costs and is not proposed as a better constant than the unit shifts. What it shows is that the source cancellation is a **residue-dependent unit basis** property rather than a product of two coordinatewise choices. No replacement is claimed in the released Lean build. No imported height theorem or geometric descent follows from the basis cover alone.
