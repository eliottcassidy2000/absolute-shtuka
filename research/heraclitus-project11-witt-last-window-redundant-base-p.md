# The last Witt alias window counts redundant base-p addresses

This combines [Gauss's uniform-barrier family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dda1cffb75add004fb4770a09481b5ebc061ad69/research/gauss-project11-witt-successor-residue-uniform-barriers.md) with [Lagrange's last-window theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cec64eb3af9b30872159ab3130a999c54b5045a6/research/lagrange-witt-alias-kruskal-repunits.md). When the common field has degree e>1 rather than one, the final window is not linear. The excess is a bounded-digit count with repeated base-p places, and it admits a much smaller, depth-independent generating function.

Take f<g, e=gcd(f,g), g mod f=e, e<f, and a=p^f−1, b=p^g−1, d=p^e−1. Use one Witt lane with integer weights 1,p,...,H for H a power of p. The first permanently correct strict cutoff is

    N_* = 1 + d(H−1)/(p−1) + (a+b−d)H.

At cutoff N=N_*−1−r with 0≤r<H, the surplus dimension over the common-field operators is exactly

    [z^r] 1 / ((1−z) ∏_(j=0)^(e−1) (1−z^(p^j))).

In particular at common degree two, writing q=floor(r/p), it is (q+1)(r+1)−p q(q+1)/2. At common degree one it reduces to r+1.

**Proof.** In the uniform-barrier family a positive noncanonical coordinate (exponent>d) has first-drop slack b−d in its unweighted coordinate. For a terminal vector whose least noncanonical coordinate weight is t, the largest possible terminal cutoff is

    d Σ w + (a−d) Σ_(w≥t) w + (b−d)t.

This is realized by filling coordinates of weight at least t with exponent a and lower coordinates with exponent d. For the geometric weights the t-dependent part is linear, with positive slope b−d−(a−d)/(p−1); its maximum is at t=H. From t=H/p to H the increase is [(p−1)b−a−(p−2)d]H/p ≥ (b−a)H/p ≥ H. Thus in the last H cutoffs only the top coordinate can be noncanonical. It must have exponent exactly a, since decreasing it by one loses H. The remaining coordinates are canonical, exponents from 0 to d, and the vector is terminal exactly when its missing lower weight from the all-d canonical vector is at most r. It is admitted by the strict cutoff automatically, since the top escape slack is (b−d)H>r.

Write each lower missing exponent as e ordinary base-p digits. If H=p^h, the lower missing weight is then Σ_(j=0)^(e−1) p^j n_j with each n_j independently in [0,H−1]; the h digits of n_j come from digit j in each lower slot. For r<H the upper cut on n_j is redundant. Counting the vectors with total ≤r gives the coefficient formula, where the factor 1/(1−z) carries unused weight. This shows why a common field of degree higher than one changes the slope: the lower addresses are redundant, not a single base-p register.

Enumerating terminal vectors reproduced these integer profiles:
- (p,f,g;e,H)=(2,4,6;2,8): N_*=622, excess 1,2,4,6,9,12,16,20.
- (2,6,9;3,4): N_*=2290, excess 1,2,4,6.
- (3,4,6;2,9): N_*=7233, excess 1,2,3,5,7,9,12,15,18.
- (3,2,3;1,9): N_*=297, excess 1,2,3,4,5,6,7,8,9.

This describes excess coefficient-operator overlap under finite truncation. It does not identify a geometric point retraction or provide integral gluing.

**Extension to every incomparable pair.** An independent [contemporaneous top-coordinate theorem by Neményi](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e16e2e13dcfbdf309e94995327a5a6a667f342bd/research/nemenyi-project11-witt-one-lane-all-field-pair-last-window.md) obtains exactly the same bounded-digit count and cutoff without the successor-residue hypothesis. Apply the digit-factorization argument above to his count: the depth-independent coefficient formula thus holds for all f<g with f not dividing g. The top surviving exponent need not be a in that broader family. A direct residue-edge sweep followed by terminal-vector enumeration also checked the non-successor pair F_(2^6)/F_(2^10), H=4, with first permanent cutoff 4342 and backward surplus 1,2,4,6. The same generating function depends on the two field degrees only through e (once inside the final window). Its coefficients are a polynomial on each residue class modulo p^(e−1): the denominator divides (1−z^(p^(e−1)))^(e+1), giving polynomial sequences of degree at most e. Its leading growth is r^e/(e!·p^(e(e−1)/2)), either by the weighted-simplex lattice count or the pole at 1; other roots of unity have pole order at most e.
