# Noisy residue reports: exact wrapped-uniform loss and bit budget

Use the [same-shift nonlinear innovation law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed53d56daed4d401aa10b93cf53005b0799635d7/sources/project-zeros-nonlinear-same-shift-rounding-innovations.md). Older signed errors would identify the common input U modulo L, the lcm of the old widths. A new marked width n has error
`X=((U−b) mod n)−n/2`.
Here instead the only old observation is `Y=(R+Z) mod L`, with `R=U mod L` and independently `Z` uniform on an interval of length d>0. A fixed translation of the noise interval just translates the read. Put `g=gcd(n,L)`, `r=d mod g` in [0,g), and `A=r(g−r)/d`.

**The posterior mean itself is uniform on a centered interval of width A** (point mass at zero when A=0). Consequently the exact optimal squared loss is
```
(n²−A²)/12.
```
If only one message with at most B possible values may be sent from Y, the exact minimal loss is
```
[n²−A²(1−1/B²)]/12.
```
This permits arbitrary preprocessing and arbitrary decoding, not just binning the raw residue. When noise is shorter than g, A=g−d. At any positive integral multiple of g the target is completely hidden by this report: indeed the full conditional law is then independent of Y. Predictability revives between those multiples: for example d=g leaves no explained variance but d=3g/2 leaves g²/432. This compares different uniform noise kernels, not an order claiming that added independent noise improves an existing report.

## Proof

Write the noise as uniform on [0,d]. Since R is uniform on its circle, Y is uniform on the same circle and the posterior is R=(Y−Z) mod L with Z still uniform on [0,d]. The innovation law gives E[X|R]=f_g(R−b), where `f_g(u)=(u mod g)−g/2`. Conditional expectation through R is legitimate: the report noise is independent of U. Thus E[X|Y=y] is the sliding average of f_g over the interval [y−b−d,y−b]. After removing complete periods, its derivative is r/d on length g−r and (r−g)/d on length r. Its two linear branches each traverse the same image interval of width r(g−r)/d. Uniform input on the circle therefore gives a uniform image law, centered since X is centered. When r=0, R mod g is uniform given Y, and the uniform discrete fresh lift at the target remains independent; hence the full target distribution given Y is its unconditional distribution.

For the B-message result let M=E[X|Y]. Subtracting the full-information risk leaves exactly the mean squared distortion of representing M by B decoder values. For any choice of decoder values the nearest output is optimal, so randomization does not help. On a uniform interval, the nearest-output cells are intervals. A cell of length a contributes a³/(12A) when represented by its midpoint. Jensen's inequality minimizes the sum over at most B cells at equal lengths A/B. Therefore the extra loss is A²/(12B²), attained by reporting the bin of M. A noiseless dyadic predecessor with one bit leaves fraction 13/16 of the raw next-rung variance, compared with 3/4 using the full continuous predecessor. With d=g/2 and one bit, the fraction is 61/64.

## Exact arithmetic replay

Work in integer eighths and integrate the square of the posterior mean over its linear pieces. Let J be the difference of the two endpoint antiderivative values, multiplied by two: `J=2d E[X|Y]`. The integer check below evaluates its area exactly after clearing denominators.

```js
const mod=(x,g)=>(x%g+g)%g, sq=x=>BigInt(x)*BigInt(x);let n=0;
for(let g=8;g<=136;g+=8)for(let d=1;d<=63;d++)for(const b of [0,2,14,49]){
 const r=mod(d,g), B=[0,g,mod(b,g),mod(b+d,g)].sort((a,b)=>a-b);
 const J=x=>{const v=mod(x-b,g),w=mod(x-b-d,g);return BigInt(v*(v-g)-w*(w-g));};
 let S=0n;
 for(let i=1;i<B.length;i++){const l=B[i-1],h=B[i],u=J(l),v=J(h);S+=BigInt(h-l)*(u*u+u*v+v*v);}
 if(S!==BigInt(g)*sq(r)*sq(g-r))throw Error([g,d,b]);
 n++;
}
if(n!==4284)throw Error("coverage");
```

## Source boundary

The [same-object comparison in M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L58) compares named floor maps on one input distribution. The lossy report above is a quantitative test **if** a common shifted residue model is supplied. It is not asserted to occur in that file or to identify one input law across primes. It differs from the [named integer lift ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/c820fc44508702aeecbaf7156881eeed80df3270/abstract-concepts/fermat-arbitrary-width-prefix-carry-quadratic-transform.md), which constrains the lifts themselves rather than an observer's ability to predict the next marked error.
