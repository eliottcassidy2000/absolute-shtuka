# The optimal one-edit Frobenius horizon jump at fixed initial rank

The [moving one-edit example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1234b0de305644ef720c9356cd60abf89f2f491e/research/gauss-frobenius-one-edit-maximal-horizon-jump.md) gives the largest jump for an even ambient rank and two initial directions. The exact general bound, for initial residue rank $k\ge2$ and ambient rank $r$, is
$$
\left\lfloor\frac{r-k+1}{2}\right\rfloor .
$$
It is attained for every even $r-k\ge2$ in the same transported-basis model. Sharpness for odd $r-k$ is not asserted.

Assume the two banks reach the same hull, and their residue generators differ by just one fixed direction before transport. If the faster bank closes after $t$ conjugates including the original, their $t$-th spans agree modulo the span of the $t$ transported edit vectors. That span has dimension at most $t$. Therefore the slower bank needs at most $t$ more steps, since each additional proper span grows by at least one. It also finishes by $r-k+1$ conjugates, by the initial rank and strict growth. The jump is at most $\min(t,r-k+1-t)$, hence the stated bound.

For sharpness put $r=2m+k-2$ with $m\ge2$. In the cyclically Frobenius-transported residue basis $e_0,\ldots,e_{r-1}$ take the bank spanned by $e_0,\ldots,e_{k-1}$ and edit only $e_{k-1}$ to $e_{k-1}+e_{m+k-2}$. Lift both banks and add $\pi^a O^r$ for any fixed $a\ge1$, as in the earlier construction. Both still have initial rank $k$ and the same full Smith vector relative to the common hull. Without the edit, each new conjugate gives just one new direction until the horizon $r-k+1=2m-1$. With the edit, the first $m$ conjugates of the unchanged generators give the consecutive axes $e_0,\ldots,e_{m+k-3}$. For $i=0,\ldots,m-2$ subtract the known $e_{i+k-1}$ from the $i$-th mixed generator to extract $e_{i+m+k-2}$. The last mixed generator then has one already extracted axis and contributes $e_{r-1}$. So the edited horizon is at most $m$. It cannot be less: the slower horizon $2m-1$ is at most twice the faster one by the first part. The jump is $m-1$, attaining the integer bound.

This is a local unramified transport result. It distinguishes one physical edit from the many distinct directions it can visit under iteration.
