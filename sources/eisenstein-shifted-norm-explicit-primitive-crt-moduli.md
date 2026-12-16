# Explicit shifted-norm obstructions without a least-prime search

The [one-fresh-prime obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b124e5f3341c215a8958a8f714ba40607e86cb15/sources/eisenstein-shifted-norm-variable-prime-unbounded-height.md) uses Dirichlet and Linnik to keep the new rational modulus prime. If we instead permit an unfactored product of new *split* prime powers, the same norm obstruction has a deterministic construction by finite-field norms, CRT and gcd alone. **No prime in an arithmetic progression has to be found, and no factorization of the constructed modulus is needed to certify that it has split support.** The tradeoff is that the number of new primes is not fixed.

Fix the original marked ideal of norm M, the kernel mark (2ω,1), and the determinant magnitude N. Given any B, assign one distinct odd inert prime p>B+3 not dividing M to each positive Eisenstein norm s≤B and sign ε. We will set N=M·Norm(a+bω). At p² require
```
Norm(a+bω) ≡ (p−6ε)/(Ms) mod p².
```
The right side is a unit. The norm on the residue field F_(p²) is onto F_p*, since it is the (p+1)-st power in its cyclic group. A nonzero solution mod p lifts to any prescribed unit value mod p²: the two partial derivatives 2a−b and 2b−a cannot both vanish there because p≠3. Thus choose a,b residues at every p². Separately set (a,b)=(1,0) mod 6 and modulo the primes dividing M.

## A primitive lift with a height bound

Let Q be the product of these pairwise coprime moduli, and choose the least nonnegative CRT residues a,b₀ below Q. Here a≥1. Let V be the largest divisor of a coprime to Q, obtained by repeatedly dividing by gcd(a,Q) until that gcd is one; no factorization is needed. Choose k in [0,V−1] so that b₀+Qk≡1 mod V (use k=0 if V=1), and put b=b₀+Q(k+V). A prime dividing both a and Q cannot divide b, because the corresponding local norm is a unit. All other prime factors of a divide V, so gcd(a,b)=1. The ranges are a<Q and Q≤b<2Q²+Q.

If an inert prime divided Norm(a+bω), it would divide both coordinates, contradicting primitivity. The ramified prime 3 was excluded in the initial CRT conditions. The modulus added to M therefore has only split prime factors, and each occurs in just one of the two ideal branches: if both conjugate primes divided the generator, the rational prime would divide both coordinates. The original branches are unchanged since the added norm is prime to M.

For every targeted s and ε, the shifted value Ns+6ε now has odd inert valuation. The exact height test [H≥N·sqrt(s)/7 for the shell in use](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2051044ff3e117a78a3f6591a8078897657af90c/sources/three-point-eisenstein-two-sided-inert-prime-shell-grid.md) forces H>N·sqrt(B)/7. A determinant-N matrix still exists: as in the one-prime construction, the basis u=1, v=k+2ω can satisfy the named ideal by one rational CRT on k because at every split prime power exactly one branch is used.

The construction has N=O_M(Q⁴), and N≫_M Q², so it produces growing moduli with log N=O_M(log Q). With the same inert-prime allocation and Eisenstein norm counting as in the linked one-prime result, log Q=O(B·sqrt(log B)); this recovers its log-scale height lower bound without Linnik, at the cost of losing the single new prime. The exact finite construction does not use the asymptotic estimates at all.

## Example and replay

At M=1 the following example excludes every shell through 13, both signs. Its main point is the certificates, not that the produced modulus is small. Its split-prime support follows from primitivity and the mod-3 test even without factoring the output.

```js
const md=(a,p)=>(a%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const pw=(a,n,p)=>{let r=1n;for(;n;n>>=1n,a=a*a%p)if(n&1n)r=r*a%p;return r;};
function inverse(a,m){let [x,y,s,t]=[md(a,m),m,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[s,t]=[t,s-q*t]}if(x!==1n)throw Error("inverse");return md(s,m);}
const norm=(x,y)=>x*x-x*y+y*y;
const B=13,M=1n,E=[];
const S=[1n,3n,4n,7n,9n,12n,13n];const P=[17n,23n,29n,41n,47n,53n,59n,71n,83n,89n,101n,107n,113n,131n];
let a=1n,b=0n,Q=6n;
for(const s of S)for(const sign of [-1n,1n]){
 const p=P[E.length],m=p*p,c=md((p-6n*sign)*inverse(M*s,m),m);
 let x=0n,y=0n,ok=false;
 for(x=0n;x<p&&!ok;x++)for(y=0n;y<p;y++)if(md(norm(x,y)-c,p)===0n){ok=true;break;}
 if(!ok)throw Error("local norm");x--;
 const d=(c-norm(x,y))/p;
 if(md(2n*x-y,p)!==0n)x+=p*md(d*inverse(2n*x-y,p),p);
 else y+=p*md(d*inverse(2n*y-x,p),p);
 a+=Q*md((x-a)*inverse(Q,m),m);b+=Q*md((y-b)*inverse(Q,m),m);Q*=m;
 E.push([s,sign,p]);
}
// Avoid common prime factors without a factorization of a:
// strip all shared factors of a and Q, then use the remaining whole divisor.
let V=a;for(let g;(g=gcd(V,Q))!==1n;)V/=g;
const k=V===1n?0n:md((1n-b)*inverse(Q,V),V);
b+=Q*(k+V);
const n=norm(a,b);
if(gcd(a,b)!==1n||n%3n!==1n)throw Error("primitive");
for(const [s,e,p] of E)if(md(M*n*s+6n*e,p*p)!==p)throw Error("witness");
console.log({a:String(a),b:String(b),Q:String(Q),n:String(n)});
```

This still varies the marked split support. It says nothing about unbounded height on the fixed 7/349 rail or about the determinant-2N repair.
