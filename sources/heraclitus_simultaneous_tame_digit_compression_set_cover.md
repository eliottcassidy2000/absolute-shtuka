# Compressing tame places across all principal digits is set cover

The [one-principal-prime compression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f33cf21679da4b493f9f900ded275ebee3a37805/sources/two-anchor-tame-place-compression-all-precisions.md) needs at most r selected tame places for r common reserve exponents. The qualifier “one principal prime” is essential. For a finite list of s independent odd principal primes, selecting **tame constraints**, with the reserve itself fixed, realizes any finite set-cover instance already for **r=1**. This is the direction opposite to [choosing the reserve primes](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1734fe179709d04ee32d148f703d58e2a60fa99c/sources/two-anchor-reserve-selection-set-cover-and-single-prime-cost.md), where the places are fixed.

## Preserving all targets versus the whole tame kernel

For each intended principal prime p, let (H_p) be the finite group of p-primary tame characters in ((\mathbb Q_p/\mathbb Z_p)^r), and (K_p=\operatorname{Ann}(H_p)\subset\mathbb Z_p^r). Let (L_p\in(\mathbb Z_p^r)^*) be the principal log row in a fixed normalization, and write (L_p(K_p)=p^{h_p}\mathbb Z_p) when (L_p\ne0). Its image is exactly this ideal, and its reductions are the attainable principal targets at each finite depth.

If only the principal images matter, the exact compression test for a subset J is this: the p-primary characters of J must generate a group containing
`p^(−h_p) L_p mod integral characters`
for each requested p. Indeed they generate (H'_p\subset H_p), so (K'_p\supset K_p). Equality of the principal images holds iff (L_p(K'_p)\subset p^{h_p}\mathbb Z_p). This annihilation is exactly membership of the displayed character in (H'_p) by finite duality. The zero log row imposes no constraint. This test may need less than preserving the whole (K_p). It also makes precise that preservation means every finite depth, not a single bounded integer exponent serving all depths. The simultaneous finite-depth images factor across p because the finite exponent congruences at distinct exponent primes are assembled by CRT.

For full preservation of all s selected p-primary tame kernels, the union of the single-prime compressed sets has size at most rs; the same bound suffices for all principal images. This bound is sharp: give each p its own r distinct tame places with p-order coordinate characters imposing every coordinate (x_j=0\pmod p); let the log row at p sum all r coordinates. Removing any one of these private rows releases the principal digit at its p. CRT and Dirichlet realize the literal residues, just as in the one-prime construction. The bound concerns the selected primary components. Preserving additional tame primes' components may enlarge the required union.

## Literal one-reserve realization of any set system

Give universe elements distinct odd primes (p_i). For each supplied subset (S_j), take a distinct tame prime ℓ_j with ℓ_j≡1 mod (\prod_{i\in S_j}p_i), avoiding the p_i. Choose **one** reserve prime q such that:

* (q\equiv1+p_i\pmod{p_i^2}) for every i;
* q has multiplicative order exactly (\prod_{i\in S_j}p_i) modulo ℓ_j.

The local residues are units: cyclicity gives the tame choices, then CRT and [Dirichlet's theorem](https://arxiv.org/abs/0808.1408) give q. The mod-p_i tame comparison contributes no extra congruence, and a common negative sign cannot help there since q≡1. The exponent is constrained to be divisible by the product of those p_i covered by the retained places. At p_i the first principal digit is zero if the retained sets cover i, and completely free if they do not. So the selected places preserve all actual principal images, even just at their first digit, **iff** their named subsets cover the universe. With the full menu each required prime is covered; any map at deeper precision has the same image iff those first-digit obstructions are preserved. This is a realization theorem, not an assertion of an efficient unconditional prime finding algorithm.

## A concrete cyclic three-set instance

Use primary places 3,5,7, and tame places 31,71,43 with orders 15,35,21. Their available sets are {3,5}, {5,7}, {3,7}. The single reserve (q=226582231) has residues 4,6,8 at moduli 9,25,49 and residues 7,2,9 at 31,71,43 respectively. Every pair of tame tests preserves the three principal images. Every singleton fails; for instance keeping 31 misses the obstruction at 7, since exponents divisible by 15 can still give any first digit there. Trial division certifies q and direct multiplication verifies the local orders.

```js
const M=(a,m)=>(a%m+m)%m;
function root(l,n){for(let a=2n;a<l;a++){let v=1n,k=0n;do{v=v*a%l;k++;}while(v!==1n);if(k===n)return a;}}
function crt(rs){let x=0n,N=1n;for(const [a,p] of rs){let d=0n;while((x+N*d)%p!==a)d++;x+=N*d;N*=p;}return [x,N];}
function prime(q){if(q<2n||q%2n===0n)return q===2n;for(let p=3n;p*p<=q;p+=2n)if(q%p===0n)return false;return true;}
const rows=[[9n,4n],[25n,6n],[49n,8n],...[ [31n,15n],[71n,35n],[43n,21n] ].map(([l,k])=>[l,root(l,k)])];
const [R,M0]=crt(rows.map(([m,r])=>[r,m]));let q=R;while(!prime(q))q+=M0;
if(q!==226582231n)throw Error("prime witness");
if([31n,71n,43n].map(l=>{let r=1n,k=0;do{r=r*q%l;k++;}while(r!==1n);return k}).join()!=="15,35,21")throw Error("orders");
```

This compresses constraint data for a fixed two-anchor stabilizer. It gives neither a short rational witness nor geometric absolute-shtuka descent.
