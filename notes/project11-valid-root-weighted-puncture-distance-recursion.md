# Exact punctured distance for any odd-prime valid-root bank

Extend [Heraclitus's full-bank distance](https://github.com/eliottcassidy2000/math/blob/5127bf05382399d22b297ed60865fe998db771b1/research/heraclitus_cyclotomic_valid_root_read_fault_distance_20261215.md). In the supplied cyclic model R=(Z/p^n)[T]/(T^(p^a)−1), the legal substitutions are t=1+p^s u, s=max(1,n−a), with u mod p^(n−s). Let k count active Newton modes s j+v_p(j!)<n with j<p^a. On the visible quotient the p-torsion responses, after removing p^(n−1), are the evaluations of digit polynomials spanned by the first k Lucas monomials. We count support over the *visible quotient before puncturing*: distance zero means a lost class. Multiplication by a suitable power of p shows the least support over all nonzero classes equals the least over this p-torsion bank, also when punctured.

## A weighted digit-tree recursion

Let W_k(m) be the least weighted support of a nonzero combination of the first k digit monomials, for an arbitrary selected bank. A weight at a point can count distinct deeper lifts with the same top-torsion response. Extra ignored digits are summed into weights. W_1 is total weight; an empty polynomial space has minimum +∞.

Write k=A B+r with B=p^b, 1≤A≤p−1 and 0≤r≤B (if k is a pure power one may use r=B). Write an address as low digits v in [0,B) and highest active digit z in F_p. At each v sort the p coordinate weights m(v,z) in ascending order. Put c(v)=sum of the p−A+1 smallest, and z(v)=sum of the p−A smallest. Then
```
W_k(m) = min( min_v c(v), W_r(z) ).
```

Proof: a polynomial has degree ≤A in the top digit; its coefficients of degrees below A are arbitrary functions of v, while its leading coefficient belongs to the first r low-digit modes. This is just splitting the numerical monomial index at A B. If the leading coefficient vanishes identically, the polynomial can be localized to a single v; its degree there is ≤A−1, so at least the p−A+1 cheapest points must support it. That is attainable by choosing its roots at the other points. If the leading coefficient is nonzero, then in each v where it is nonzero the least cost is z(v), attained by placing A roots at the heaviest points and matching the prescribed leading coefficient. On other v all lower coefficients can vanish. These fiberwise choices are compatible because their coefficient functions are completely unrestricted. This proves both directions. Zero weights require no exception; if the recursion returns zero the omitted locations support an invisible nonzero class. For target distance Δ, first require c(v)≥Δ at every child, then recurse on z. Standard fixed-bank correction of e wrong symbols and h erasures requires Δ≥2e+h+1.

## Sharp budgets and replay

For k≤p, each substitution class modulo p behaves as one Reed–Solomon location with weight equal to its number of sampled lifts. Distance is the sum of the p−k+1 smallest weights. For higher k the recursion retains exactly the first shared condition across child fibers. For example at p=3 and k=5, use two low digits, with three branches v. Exact recovery needs five reads. One erasure needs six (two different top digits in each branch), and one wrong reply needs nine (all three in each). Those lower bounds are from the five-dimensional torsion code and the local conditions c(v)≥Δ. The regime k=5 is attained at n=6, a≥5, so these chosen residues have distinct available integer-root lifts. At p=3,k=6, attained at n=7,a≥6, the exact budgets for distance 1,2,3 are 6,9,15, by requiring the sum of the two smallest weights in each v to be ≥Δ; for Δ=3 use weights (1,2,2) per branch. This differs from merely picking another three ordinary evaluation points.

The following recursion was independently checked on all 512 subsets of a 3×3 digit grid for every k=1,…,6, against direct enumeration of all nonzero field words. It does not assert that every test-grid (k, digit-depth) is a parameter of the cyclic ring.
```js
function wd(p,k,m){if(k===1)return m.reduce((a,b)=>a+b,0);let B=1;while(B*p<k)B*=p;if(m.length>p*B){let q=Array(p*B).fill(0);m.forEach((v,i)=>q[i%(p*B)]+=v);m=q}let A=Math.floor(k/B),r=k%B;if(A===p){A=p-1;r=B}let z=[],c=[];for(let v=0;v<B;v++){let n=Array.from({length:p},(_,i)=>m[v+B*i]??0).sort((a,b)=>a-b);z[v]=n.slice(0,p-A).reduce((a,b)=>a+b,0);c[v]=z[v]+n[p-A]}return Math.min(...c,r?wd(p,r,z):Infinity)}
```

Only the *already visible* point-value quotient is protected. The entire point-invisible Fourier row from the pinned source remains invisible, and the actual released Lean chart has not been shown to supply these probe classes.
