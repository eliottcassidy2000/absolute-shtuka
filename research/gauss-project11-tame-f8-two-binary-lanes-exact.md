# A tame case where nonlinear packing cannot beat trace

For two unit-weight F₂ lanes in F₈ under full Frobenius, the exact strict cutoff of a Frobenius-invariant **arbitrary set retraction** for the full target register is **9**. The unrestricted marked packing cutoff is 7, whereas coordinatewise trace attains 9. Thus in this smallest nontrivial tame case, dropping additivity does not save a degree.

An invariant binary-valued fiber indicator has a unique reduced polynomial in x,y with exponents 0,…,7. Input invariance permutes the positive exponents by doubling modulo 7, preserving 0 separately. Coefficients are constant along each paired orbit. Binary values also mean f²=f; combining this condition with input invariance shows that each coefficient lies in F₂. So the complete possible indicator space at degree at most D has a basis of orbit sums whose highest total degree is ≤D.

At D=7 this gives 11 basis elements and exactly 128 indicators for each of the four pinned target values. No four indicators with the required pin restrictions partition the source grid. The following complete certificate tests pairs of disjoint indicators for (0,0), (0,1), then a disjoint one for (1,0), and checks whether the complement is an allowed fourth. Lower cutoffs are subsets of D=7.

```python
def mul(a,b):
    c=0
    while b:
        if b&1: c^=a
        b>>=1
        a<<=1
        if a&8: a^=11  # x^3+x+1
    return c
def power(a,n):
    c=1
    for _ in range(n): c=mul(c,a)
    return c
def step(k):
    return 0 if k==0 else 1+(2*k-1)%7
def basis(D):
    seen=set()
    ans=[]
    for i in range(8):
        for j in range(8):
            x,y=i,j
            orbit=[]
            while (x,y) not in seen:
                seen.add((x,y))
                orbit.append((x,y))
                x,y=step(x),step(y)
            if not orbit or max(x+y for x,y in orbit)>D: continue
            mask=0
            for a in range(8):
                for b in range(8):
                    z=0
                    for x,y in orbit: z^=mul(power(a,x),power(b,y))
                    assert z in (0,1)
                    mask |= z<<(8*a+b)
            ans.append(mask)
    return ans
def run(D):
    b=basis(D)
    L=[set() for _ in range(4)]
    for sel in range(1<<len(b)):
        mask=0
        for i,w in enumerate(b):
            if (sel>>i)&1: mask^=w
        p=[(mask>>i)&1 for i in (0,1,8,9)]
        if sum(p)==1: L[p.index(1)].add(mask)
    F=(1<<64)-1
    hit=any((F^(a|b|c)) in L[3]
            for a in L[0] for b in L[1] if not a&b
            for c in L[2] if not (a|b)&c)
    return len(b),list(map(len,L)),hit
assert run(7)==(11,[128]*4,False)
assert run(8)==(12,[256]*4,True)
```

For attainment, the normalized trace is x+x²+x⁴ and restricts to the identity on F₂ (three summands). Applying it to each coordinate gives all four point indicators in degree at most eight. This addresses the remaining tame factor of the [mixed-clock norm reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f095db901031eae88aab3c0d74e9a9fac80fa53a/research/gauss-project11-witt-norm-reduction-mixed-clocks.md) in one small but exact case.
