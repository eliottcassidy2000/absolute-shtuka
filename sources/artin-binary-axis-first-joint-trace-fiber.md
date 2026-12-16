# First joint trace fibers with a binary prime axis

Keep every mixed-conductor trace and rank at squarefree order m, and erase only the individual prime conductors. The [all-odd proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/209e6685001c5e09cd3fc8bd4d802f38b6f5c678/sources/artin-odd-prime-axis-first-joint-trace-fiber.md) extends to one binary prime axis, but at three or more axes one needs to replace the vanished zero location and handle a non-strict deletion inequality.

At order m=2 times a product of k−1 distinct odd primes, k≥3, the first full-active difference still has one +1 and one −1 on each axis. Its rank is the positive first moment of the product of the Laurent polynomials p−2+z+z⁻¹. Each first full-active fiber still has precisely two arrays of exact order m, and the number is one half the product of p(p−1). In particular at **order 30** the first joint rank is **17**, with **120** two-array fibers.

## Strictness with no binary zero

Use the additive integer decomposition into mean-zero coordinate rows from the all-odd proof. Convex majorization replaces each active row by a unit pair without increasing mass. To test strictness on an odd component, replace all the others first. There is a choice of their cells with sum zero: use +1 at the binary axis, −1 at a different odd axis, and zeros at all remaining odd axes. This is possible because k≥3. For the binary component itself, take zeros at every odd axis. At that zero shift any non-unit active row strictly loses absolute mass upon compression. Thus all minimizers are unit pairs. This also works for any smaller active set that either contains only odd axes or contains the binary axis plus at least two odd axes. The binary-plus-one case requires its own equality analysis, but its minimum value follows from non-strict majorization and is all that is needed below.

## No additional arrays in a first joint fiber

Take A=(sum of the unit pairs)_+. A difference on a proper nonempty subset S can subtract at most min A over the complementary labels, cell by cell. On the active S-grid that equals max(sum of the chosen rows on S minus k+|S|,0). Its total is **strictly** below the positive mass of that S-grid’s unit-pair sum by the all-plus cell (and no term increases). Non-strict majorization already bounds a difference on S below by the latter positive mass. Hence every partner must use all axes. The unique maximum k identifies the plus labels; varying just one coordinate while keeping the others fixed identifies its unique minus label. Hence the partner is unique, and reversing signs counts each fiber twice. These arrays project onto both binary labels since with k≥3 the other axes can supply at least two pluses. They project onto at least two labels on every odd axis as well. This proves exact order.

```js
const P=[2,3,5],g=[-1,1],h=[0,1,-1],j=[0,1,-1,0,0];
let T=0;for(const a of g)for(const b of h)for(const c of j)T+=Math.max(a+b+c,0);
if(T!==17||P.reduce((s,p)=>s*p*(p-1),1)/2!==120)throw Error('first full-active rank');
```

For contrast, with just 2 and q the binary axis has no zero and there is *no* other odd axis to cancel its ±1 when testing the one odd row. A non-unit row can then tie at the minimum. This is consistent with the [shared-offset exact fiber law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/28667cf8231493219f4a520e8a4fe17a796166c8/sources/artin-two-prime-shared-offset-trace-fibers.md).
