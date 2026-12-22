# Raw Project 03 Smith reflection and its binomial defect

The [sharp complete-packet loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/25131c926a8562016ef67eacde58e89a60ddb98a/research/shannon-project03-complete-packet-raw-sharp-precision.md) and [phase-bank frontier](https://github.com/eliottcassidy2000/math/blob/ef526de3e768239c2e599e71021fd352a97669d0/research/erdos-project03-complete-packet-optimal-phase-count-dp.md) give the largest Smith valuation. With exactly one raw phase per Fourier residue, the **whole Smith list** has a reflection law in binomial-unit degrees, and otherwise a bounded reflection defect. It can fail already at degree 3 for a three-mode packet.

Work over a characteristic-zero DVR containing a primitive Q-th root zeta. Take all Q modes, normalize away their common unit factor, and select one integer r per residue mod Q. Let D be the polynomial degree cap, L the raw slope (Q|L), and let the Smith valuations of the square raw map be e_0<=...<=e_(b-1), b=Q(D+1). Put W=v(Q)+D v(L) and B=max_{0<=j<=D} v(binom(D,j)). Then
```
|e_j+e_(b-1-j)-W| <= B  for every j.
```
In particular the sums equal W when all the binomial coefficients in row D are units: for example D<p or D=p^a-1 in residue characteristic p. There is no symmetry claim here for a tall bank with extra phases.

## Reversed adjoint

Let F=(zeta^(ri)) and R=diag(r). If rows are indexed by output coefficient t and columns by input j, the map is block upper triangular:
```
M[t,j] = binom(j,t) L^t R^(j-t) F,     0<=t<=j<=D.
```
The inverse blocks are binom(j,t) L^(-j) F^(-1) (-R)^(j-t), from substituting (Y-r)/L before inverse Fourier. Transpose, reverse both degree orders, and multiply by Q L^D. The resulting block is
```
binom(D-t,j-t) L^t (-R)^(j-t) * (Q F^(-T)).
```
But Q F^(-T) is the conjugate root matrix (replace zeta by its inverse); negate the Fourier index to recover F. The signs can be removed with unit degree scalars. Finally binom(D-t,j-t)=binom(j,t)*binom(D,j)/binom(D,t). Thus the reversed adjoint is integrally equivalent to T^(-1) M T, where T in degree t is the scalar binom(D,t). When these are units this has the same Smith list as M. In general right multiplication by T increases each sorted Smith valuation by an amount in [0,B], and left multiplication by T^(-1) decreases each by an amount in [0,B]. One way to see the monotonic bounds is to put each multiplication between the corresponding module lattice and its pi^B multiple and use the min-max characterization of elementary divisors. The Smith list of Q L^D M^(-T) is W-e_(b-1-j) in ascending order, which proves the claimed bound.

## First small failure

For p=3,Q=L=3,r=0,1,2 and D=3, with v(1-zeta)=1 the list is
```
0,0,0,2,3,3,5,6,6,7,8,8.
```
Its sum is 48 as required by the determinant. Pair sums vary from 7 to 9 rather than all equaling 8. Here the binomial defect bound is 2, so the example is not a claim of sharpness of B. The list follows from the following exact modular pivot replay. The field operations use zeta²=-1-zeta; the precision 3^20 is above every valuation reported. A minimal-valuation pivot divides all residual entries in the DVR, so its row/column elimination is legitimate.

```python
from math import comb
m=3**20
def sub(x,y): return ((x[0]-y[0])%m,(x[1]-y[1])%m)
def mul(x,y):
    a,b=x;c,d=y
    return ((a*c-b*d)%m,(a*d+b*c-b*d)%m)
def strip(x):
    a,b=x;k=0
    if (a,b)==(0,0): return (40,(0,0))
    while (a+b)%3==0:
        a,b=(2*a-b)//3,(a+b)//3
        k+=1
    return k,(a%m,b%m)
def divide(x,k):
    a,b=x
    for _ in range(k):
        assert (a+b)%3==0
        a,b=(2*a-b)//3,(a+b)//3
    return (a%m,b%m)
def inverse_unit(x):
    a,b=x
    c=pow((a*a-a*b+b*b)%m,-1,m)
    return ((a-b)*c%m,-b*c%m)
roots=((1,0),(0,1),(-1,-1))
A=[]
for t in range(4):
    for r in range(3):
        line=[]
        for j in range(4):
            z=comb(j,t)*3**t*r**(j-t) if j>=t else 0
            for i in range(3):
                a,b=roots[(r*i)%3]
                line.append((a*z%m,b*z%m))
        A.append(line)
s=[]
for k in range(12):
    v,i,j=min((strip(A[i][j])[0],i,j)
              for i in range(k,12) for j in range(k,12))
    A[k],A[i]=A[i],A[k]
    for row in A: row[k],row[j]=row[j],row[k]
    u=inverse_unit(divide(A[k][k],v))
    s.append(v)
    for i in range(k+1,12):
        q=mul(divide(A[i][k],v),u)
        for j in range(k+1,12): A[i][j]=sub(A[i][j],mul(q,A[k][j]))
        A[i][k]=(0,0)
assert s==[0,0,0,2,3,3,5,6,6,7,8,8]
```

This is a local raw reconstruction profile for a square phase bank; it neither proves absolute descent nor replaces the optimization of tall banks.
