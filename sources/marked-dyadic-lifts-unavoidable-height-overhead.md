# A single dyadic mark can force superlinear integral gluing height

This is a quantitative converse to the [finite local test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2de2b05fd9c883c424f2e4394e867413a0cccdb2/sources/robust-integral-lattice-banks-effective-local-global-resultant-pencil.md). Existence of one good integral lift holds there. It does not imply height O(M) in the fixed comparison frame, even when the only prescribed congruence is modulo a power of two.

**Theorem.** Fix k≤m≤n with m≥k+1, and suppose the bank parameters pass the finite local feasibility test of that theorem. For arbitrarily large M=2^s there is a marked chart modulo M, good modulo 2, such that every good integral lift A satisfies
```
||A||∞ > c_m M (log M / log log M)^(1/m).
```
The same conclusion already holds for primitive integer pairs (k=1,m=n=2). In the primitive pair case the square-root exponent on the log ratio is a lower bound, not a claim of optimality.

## Proof

Fix an integer R≥1 and a single retained subset J of m columns. Give each offset tuple u∈[-R,R]^m a different odd prime p_u. Put P=product p_u and take the smallest power of two M>2P (in particular M≤4P). Fix any feasible binary bank. For the first row on J, choose its residues a_j by CRT in [0,2P): use its prescribed binary bits modulo 2 and impose a_j≡−Mu_j (mod p_u) for each u. Prescribe these a_j modulo M. In all other slots prescribe the entries of the binary bank itself, i.e. 0 or 1.

This prescription reduces to the feasible bank modulo 2. By the finite local test, it has an integral good lift preserving the entire chart. But any potential lift of height at most RM has first row on J of the form a+Mu, with u∈[-R,R]^m since 0≤a_j<M. At its assigned p_u that whole row vanishes, so the retained columns fail to generate even modulo p_u. This forbids every such lift in the same integral frame.

Take the first (2R+1)^m odd primes. The standard prime number theorem yields log M=Theta_m(R^m log R), which gives the stated lower bound. With no prime asymptotics, the identical construction already gives unbounded height divided by modulus.

## An exact primitive-pair example

For R=1 the nine primes 3,5,7,11,13,17,19,23,29, in lexicographic offset order, give M=8589934592 and the odd residues (3826094987,2831208575). The least possible infinity height is 13353774197, attained at (-13353774197,-5758726017). The following replay checks the CRT covering and proves minimality by searching all offsets with possible height below 2M:
```js
const M=8589934592n,a=3826094987n,b=2831208575n;
const p=[3n,5n,7n,11n,13n,17n,19n,23n,29n];
const abs=x=>x<0n?-x:x,gcd=(x,y)=>y?gcd(y,x%y):abs(x);
let j=0;
for(let u=-1n;u<=1n;u++)for(let v=-1n;v<=1n;v++){
  const q=p[j++];if((a+M*u)%q||(b+M*v)%q)throw Error("CRT cover");
}
let h=2n*M;
for(let u=-2n;u<=1n;u++)for(let v=-2n;v<=1n;v++){
  const x=a+M*u,y=b+M*v,t=abs(x)>abs(y)?abs(x):abs(y);
  if(gcd(x,y)===1n && t<h)h=t;
}
if(h!==13353774197n)throw Error("height");
```

## Structural dictionary

The local charts ask for rank at each prime. The marked height constraint asks for a common point in a finite search box. Encode the obstruction as a binary incidence matrix: rows are auxiliary primes, columns are candidate offset tuples, and an entry is one if that row's prime vetoes that tuple. A diagonal of ones already covers the entire menu, even though every individual prime admits plenty of other lifts. This is the same quantifier distinction as the finite-wheel [Prouhet witness](https://github.com/eliottcassidy2000/math/blob/39d7ecfa336e945fa372f45ccd0ebd03d1857085/research/littlewood-narcissistic-prouhet-exact-twin-wheel.md), but here it obstructs the height of a common integral comparison. The [rank-four lattice banks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bae344d0c784a2796f2dceb2d55ffd50db8d61e/sources/robust-integral-lattice-gluing-sharp-ranks-through-four.md) allow unmarked small representatives; the forced overhead comes from keeping the chart fixed, not rank alone.

This is a lower bound for the marked lattice model. It neither disproves an intrinsic height estimate on genuine auxiliary sections nor establishes a global Frobenius comparison.
