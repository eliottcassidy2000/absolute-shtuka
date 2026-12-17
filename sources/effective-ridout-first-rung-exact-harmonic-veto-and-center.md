# An exact harmonic veto and sharper center on the first Witt rung

In the [exact first-rung compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4ddb68e5c888924a1db82309d8981506123eacb/sources/effective-ridout-first-rung-exact-two-prime-compiler.md), let e=2ν+1 and ν≥5. Write S=4ν+2 and F=A/R. For any real bases 2≤P<S<Q, the following is an **exact finite** test:
```
 2PQ/(P+Q) ≤ S     implies     F(Q)<F(P).
```
In particular, if the two bracketing primes are symmetric about S in ordinary distance, the larger always wins. This is a one-sided rule, not a claim that the smaller wins whenever the harmonic mean is larger than S. No search over primes or approximation to the real center is used in the veto. The real minimum itself satisfies
```
 p* = 4ν+2 + 21/(4ν) + O(ν^(-2)).
```
The earlier [half-step comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b49199367fbd8c0dd109b75b82092cf1780f08f0/sources/ramanujan-ridout-two-prime-bracket-and-half-step-center.md) left an error band on both sides. The veto removes the entire lower side, even for a nonlocal pair.

## Reflection polynomial

Use the exact scaled quartics a=12A and r=12R. Put
```
 U(x)=(1+x)^4 a(S/(1+x)),    V(x)=(1+x)^4 r(S/(1+x)).
```
The polynomial W(x)=U(x)V(−x)−U(−x)V(x) is odd and its degree-seven coefficient vanishes. For every integer ν≥5, all three coefficients of x,x³,x⁵ are strictly positive. The replay verifies their exact Newton expansions in ν−5: each coefficient is a polynomial of degree at most 18, since each input quartic coefficient has degree at most five and each power of S has degree at most four. The forward differences at 19 consecutive arguments thus certify the full integer ray, not a finite ν census.

For P>S/2 and P<S, choose x=S/P−1 in (0,1). Its reciprocal mirror Q0=S/(1−x) satisfies harmonic equality; positivity gives F(P)>F(Q0). The harmonic inequality gives Q≤Q0. The ratio is strictly decreasing up to its unique minimum, then increasing, and the minimum lies above S. Consequently F(Q)≤max(F(S),F(Q0))<F(P). If P≤S/2, use x=1: positivity gives F(S/2)>F(∞). By monotonicity F(P)≥F(S/2), and on Q≥S the ratio is less than max(F(S),F(∞)), both strictly below F(P). The same proof covers P=S/2.

## The next center coefficient

For D=a′r−ar′, the first-rung bracket gives a root in (S,S+1). Exact Newton extraction gives degree 12 for D(S) and degree 13 for D′(S). The respective leading coefficients are −6180270243840/12! and 15303526318080/13!. The derivative-coefficient degrees in the first-rung certificate give D″(S+u)=O(ν¹²) uniformly for 0≤u≤1. Taylor expansion about S, substituting the bracketed root, gives p*−S=−D(S)/D′(S)+O(ν⁻²). Indeed the bracket first bounds p*−S=O(1/ν), since D′ is uniformly of order ν¹³ there. Dividing the two leading coefficients yields 21/4.

Archive transfers: [pinwheel factor pairs](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/convex-pinwheel-seams-and-factor-pairs.md) suggest keeping the correct sum/product coordinates (the harmonic screen here is (P−S/2)(Q−S/2)≤S²/4); [adjacent-sum fiber pricing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/adjacent-sum-fiber-convex-pricing.md) separates one concealed comparison direction; [cold-word sieve marks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cold-prime-gap-word-affine-sieve-weights.md) distinguish an exact arithmetic screen from counting actual prime occurrences. Nothing in the veto bounds the distance to either bracketing prime or the [Cramér-equivalent discretization loss](https://github.com/eliottcassidy2000/math/blob/8f2706026ff8244414d91984587e5014efdb74c7/research/cramer-gap-equivalent-depth-three-witt-discretization.md), and it does not supply geometric comparison.

```js

function parts(e,v){let a=Array(5).fill(0n),r=a.slice();e=BigInt(e);v=BigInt(v);
for(let q=0n;q<=e;q++){let n=e-q,y=n-1n;let C=[12n,6n*e,3n*q*n,0n,0n].map(z=>z*(q+1n)*(n+1n));
let B=[-12n,-6n*(q+y+1n),10n-3n*q*y,3n*q+3n*y+6n,3n*q*y+3n*q+3n*y+2n];
for(let j=0;j<5;j++){C[j]+=B[j]*(q+1n)*n;a[j]+=C[j];if(q<v)r[j]+=C[j];}}
return [a,r];}
function val(c,p){return c.reduceRight((a,x)=>a*p+x,0n);}
function choose(n,k){return k===0||k===n?1n:choose(n-1,k-1)+choose(n-1,k)}
function deriv(a,r){let d=Array(7).fill(0n);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)d[i+j-1]+=BigInt(i-j)*a[i]*r[j];return d;}
function dif(vals){const cs=[];while(vals.length){cs.push(vals[0]);vals=vals.slice(1).map((x,i)=>x-vals[i]);}return cs;}

function mirror(v){
 const S=BigInt(4*v+2);
 function rev(c){return Array.from({length:5},(_,k)=>c.reduce((r,n,i)=>k+i>4?r:r+n*S**BigInt(i)*choose(4-i,k),0n));}
 const [a,b]=parts(2*v+1,v).map(rev);
 return [1,3,5,7].map(k=>a.reduce((z,w,i)=>i<=k&&k-i<5?z+2n*w*b[k-i]*((k-i)%2?-1n:1n):z,0n));
}
const obs=[0,1,2,3].map(i=>dif(Array.from({length:19},(_,k)=>mirror(k+5)[i])).map(n=>n<0n?"-":n>0n?"+":"0").join(""));
if(String(obs)!==String(["++++++++++++++00000","++++++++++++++00000","+++++++++++00000000","0000000000000000000"]))throw Error("mirror coefficient signs");
const leading=f=>dif(Array.from({length:17},(_,j)=>f(j+1))).map((x,k)=>[k,x]).filter(x=>x[1]).at(-1);
const D=v=>deriv(...parts(2*v+1,v));
const [d0,c0]=leading(v=>val(D(v),BigInt(4*v+2)));
const [d1,c1]=leading(v=>val(D(v).slice(1).map((x,i)=>x*BigInt(i+1)),BigInt(4*v+2)));
if(d0!==12||d1!==13||c0!==-6180270243840n||c1!==15303526318080n||-4n*13n*c0!==21n*c1)throw Error("center coefficient");

```
