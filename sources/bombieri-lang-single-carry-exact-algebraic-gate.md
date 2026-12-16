# Exact intermediate single-carry gates before two carries fit

The [source-exact comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/098eb48c96907d738a9b58412f96b7ba06370320/sources/bombieri-lang-lean-size-marked-toric-carry-gates.md) gives the outer coefficient-gate limit (2^g−1)². Here is the full classification in the first degree range. Take X=t, Y=Ct^D with C a positive integer and 2≤D≤g<2D. Put H=2^g. A relation admitted by the individual algebraic-coefficient gate exists **iff C=uv for positive integers u,v≤H−1**. In particular at size 3 with D=2 or 3, the eligible numbers are the entries of the 7×7 multiplication table, not all integers through 49. C=47 fails even though C=49 passes.

## No nonlinear coefficient can rescue a large missing entry

For an admissible nonzero algebraic coefficient α, its primitive irreducible integer polynomial has degree ≤g and coefficient mass ≤H. This follows directly if its original admissibility identity is minimal, but in general the *mass of its factor need not be bounded by H*, so we avoid this inference. Instead work with the two original source polynomials for α and Cα and then use leading and constant coefficients of the primitive minimal polynomials only in divisibility: each endpoint coefficient of a primitive integer factor divides the corresponding endpoint coefficient of its integer multiple (by Gauss's lemma; remove factors of T first so both endpoints are nonzero). Those endpoints in the source identity have absolute value ≤H−1.

Let f be the primitive minimal polynomial of α, degree d, endpoints f_d and f_0. The primitive minimal polynomial of Cα is the primitive part of C^d f(T/C). Its content G divides |f_d|. Its constant coefficient has magnitude |f_0|C^d/G. Therefore C^d≤|f_d|·|const minpoly(Cα)|≤(H−1)². If C>H−1 this forces d=1. Thus any large ratio C arising from two admissible coefficients must come from rational coefficients, without a factor-height assertion.

Write α as ±a/b in lowest terms, a,b>0. Any source identity of mass ≤H for such a rational root implies a+b≤H: its primitive linear factor has endpoint coefficients b and a, which divide the leading and constant coefficients of the source identity after stripping T-powers. The converse is the linear identity itself. Now let v=gcd(C,b), b=vw and C=uv. The two reduced rational coefficients have numerators and denominators (a,vw) and (au,w). Their constraints give v≤H−1 and u≤H−1. Conversely for every such factorization use α=1/v and Cα=u. If C≤H−1 it already has the factorization 1·C.

## Apply to the source degree window

Sort the support of a vanished polynomial by powers of t. Distinct monomials with the same evaluation exponent satisfy i+D j=constant. If their j-indices differ by two or more, the lower j-index term has X-degree at least 2D, impossible when g<2D. Each block is therefore a singleton or a pair at consecutive Y-exponents. A nonzero relation has a nonzero pair, whose two coefficient magnitudes are in integer ratio C (the minus sign has no effect on admissibility). Conversely the admitted pair realizes Y/v−uX^D, already of degree D. This proves the full classification for the actual gate in this window, not the integer mass gate or sets where more than two equal-exponent terms can fit.

```js
const H=8,G=new Set();
for(let i=1;i<H;i++)for(let j=1;j<H;j++)G.add(i*j);
if(G.has(47)||!G.has(49)||G.size!==25)throw Error('size-three table');
```
