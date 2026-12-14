# Exact finite tests for the marked Frobenius and Legendre gluing notes.
# No external dependencies. Run with Python 3.8+.
from itertools import product

def add(x,y,p):
    return ((x[0]+y[0])%p,(x[1]+y[1])%p)

def mul(x,y,p):
    return ((x[0]*y[0]-x[1]*y[1])%p,(x[0]*y[1]+x[1]*y[0])%p)

def frob(x):
    return mul(mul(x,x,3),x,3)

K=list(product(range(3),repeat=2))
zero=(0,0)
one=(1,0)
alpha=(0,1)
assert frob(alpha)!=(0,1)
v=((one,zero),(zero,alpha))
fv=tuple(tuple(frob(z) for z in row) for row in v)
assert fv not in [tuple(tuple(mul(c,z,3) for z in row) for row in v) for c in K]

def image_line_dim(t, w):
    image=tuple(tuple(add(mul(t[i*2],w[0][j],3),mul(t[i*2+1],w[1][j],3),3)
                      for j in range(2)) for i in range(2))
    return int(any(z!=zero for row in image for z in row))

pairs=0
for t in product(K,repeat=4):
    assert image_line_dim(t,v)==image_line_dim(tuple(map(frob,t)),v)
    pairs+=1

def prime(p):
    return p>=2 and all(p%q for q in range(2,1+int(p**0.5)))

sites=0
for p in range(3,102,2):
    if not prime(p):
        continue
    pp=p*p
    for t in range(2,p):
        base=pow(t,p,pp)
        coeff=pow(2*base*(base-1),-1,pp)
        for diag in [0,1,p-1]:
            # Gauge the line by any lift of a first-order diagonal term.
            slope=(p*coeff*pow(1+p*diag,-1,pp))%pp
            assert slope==p*pow(2*t*(t-1),-1,p)
            assert slope!=0
        sites+=1
assert pow(2*2*(2-1),-1,5)*5==20
print(f"{pairs} F9 comparison matrices; {sites} Legendre parameter sites")
