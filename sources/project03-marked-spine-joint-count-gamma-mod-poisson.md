# Joint mod-Poisson and Gamma law for the finite-radius marked spine

Use the radius convention with 2π² absorbed. Let K(u) count pieces already seen and R(u) be the unread mass of the marked PD(0,2) process. The [exact residual split](https://github.com/eliottcassidy2000/math/blob/ed61814400d9009bc887a07ecc94aaabbf73e3a7/research/project03-marked-pd-exact-finite-radius-residual.md) and the [Poissonized Ewens sampler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e96bcb264632d930b9a2be352549b99730831719/sources/project03-shallow-spine-poissonized-ewens-and-quantitative-pd.md) give a joint transform, not just separate marginal limits.

For z>0 and v>=0, let M_c be Poisson(c) and put
```
B(c,z)=c E[(2z)_(M_c+1)/(M_c+1)!],
```
where the parentheses denote a rising factorial. Then
```
E[z^K(u) exp(-v u R(u))]
 = exp(-(1+v)u)
   + integral_0^1 r exp(-(1+v)u r) B(u(1-r),z)/(1-r) dr.
```
Indeed, at positive observed mass s=1-r, the count-marked Janossy sum has total density B(us,z)/s. The factor 1/s is essential: it is the scale change from the simplex of mass 1 to that of mass s. The atom corresponds to no observed pieces.

A useful special case is z=1/2, for which B(c,1/2)=c:
```
E[2^(-K(u)) exp(-v u R(u))]
 = exp(-(1+v)u)
 + [1-(1+(1+v)u)exp(-(1+v)u)]/[u(1+v)^2].
```
In particular E[2^(-K(u))]=(1-exp(-u))/u.

Uniformly for z on compact positive intervals and v on compact nonnegative intervals, the large-u joint transform is
```
u^(2z-2)/[Γ(2z)(1+v)^2] ·
 {1 + [2(2z-1)(z-1/(1+v))]/u + O(u^-2)}.
```
To see this, use the gamma ratio at n=M_c+1:
```
(2z)_n/n! = n^(2z-1)/Γ(2z) · [1+z(2z-1)/n+O(n^-2)].
```
Expand about the Poisson mean; the offset of 1 and Poisson variance contribute a second z(2z-1)/c. Terms with |M_c-c|>c/2 are exponentially small; a Taylor expansion through cubic order on the central range, using the fourth centered moment O(c²), bounds the remainder by O(c^-2) relative. Thus B(c,z)=c^(2z)/Γ(2z) [1+2z(2z-1)/c+O(c^-2)]. Insert c=u(1-r), set y=ur, and use the integrals of ye^(-(1+v)y) and y²e^(-(1+v)y). The range y>u/2 is exponentially small, because B grows at most polynomially and B(c,z)=O(c) near zero. At z=1 this recovers the finite-radius Gamma correction; at v=0 it gives the count's mod-Poisson correction.

In particular, taking z=exp(w/sqrt(2log u)) and centering the count by 2log u gives **independent limits**: a standard normal for the seen count and Gamma(2,1) for the scaled unread load. The mixed 1/u term records that this independence is not exact at finite radius. This is within the already formed marked spine, not a finite-depth arithmetic claim.
