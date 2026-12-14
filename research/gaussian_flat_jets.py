from fractions import Fraction
from math import comb, lcm
from functools import reduce

def check(m):
    n=m-1
    C=Fraction((2*n+1)*comb(2*n,n),2**(2*n))
    # i H_m(T/i): i^{1-(2j+1)} cancels the alternating sign.
    coeff=[C*comb(n,j)/(2*j+1) for j in range(m)]
    b=reduce(lcm,(x.denominator for x in coeff),1)
    assert b==2**(2*n-n.bit_count())
    for k in range(m):
        # (i+X)^(2j+1): factor i^(1-k) and collect the real coefficient.
        tau=sum(c*comb(2*j+1,k)*(-1)**j for j,c in enumerate(coeff) if 2*j+1>=k)
        assert tau==(1 if k==0 else 0),(m,k,tau)
    return b,2**n

for m in range(1,65):
    a,d=check(m)
    if m<=10:
        print(m,a,d)
print("64 exact Gaussian flat-jet checks")
