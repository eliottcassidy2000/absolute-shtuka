# Disjoint rank-five second-depth torsion: exact prime and physical budget

**Proved in the disjoint nonblind three-clock subclass, polygon size q>=2, rank five.** Extends [Littlewood's rank-seven third-depth minimum](https://github.com/eliottcassidy2000/math/blob/726742f2e9daf76e0819dade49616dda9418a2bf/research/littlewood-project03-seven-cycle-exact-minimum-prime-and-roots.md) and Euler's independent seven-cycle certificate. The simultaneous minima are p=2430237605701 and 900036 physical nonpivot roots, with q=2, h=6, m=450019, n=450025.

## Exclusion

Use the same incidence-polytope estimate: with half-length sum B, p^2 <= product l_i <= M(B) := a^(5-z)(a+1)^z for B=5a+z. The five disjoint cycles require B<=m-1 and h>=6 nonblind labels plus ground (five nonblind labels). Write p-1=Qmn with Q=tqh>=12, and m<=n. Consequently (m-1)^5 >= 5^5 p^2 and p>Q m^2 imply p>(25Q)^5. Since 325^5 exceeds the displayed witness, Q=12 is forced, so q=2,h=6,t=1. Coprimality makes m,n odd and prime to 3, and n>=m+2.

The continuous inequality fails at m=450008 even with n=m+2, hence fails at every smaller m: the logarithmic derivative of (m-1)^5/(12m(m+2)+1)^2 is positive for m>1 (bounded below by 5/(m-1)-2/m-2/(m+2)). Direct exact enumeration below the displayed witness leaves 17 coprime pairs, 12 rejected by M(m-1), five by base-2 Fermat. At the witness M(450017)<p^2<=M(450018), proving the minimum root count even for larger primes.

## Rank and CRT realization

Four rows b e_i - e_(i+1) with b=89954, and final row c=(-33119,-5952,-23758,-11454,90202), have determinant sum c_i b^(i-1)=p^2 and a unit four-minor on columns 2..5. Negative digit sum 74283 is at most 90202, hence the five cycle half-lengths are b,b,b,b,90202. Total 450018=m-1. Use disjoint blocks in the first two shores and the nonblind third-shore colors for signed unit contributions; unused traversals receive the blind label 0, as in the seven-cycle constructive proof. This is an exact symbolic CRT allocation, not explicit enumeration of the 900036 roots. The five nonblind colors plus blind fit h=6. Primality and the full-order generator 7 follow by factoring p-1=2^2*3*5^2*47*383*450019 and checking each prime factor.

## Replay
```js
const p=2430237605701n,m=450019n,n=450025n,B=450018n,b=89954n,c=[-33119n,-5952n,-23758n,-11454n,90202n];
const ok=x=>{if(!x)throw Error('check')};
function pow(a,k,n){let x=1n;while(k){if(k&1n)x=x*a%n;a=a*a%n;k>>=1n}return x}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function M(B){let a=B/5n,z=B%5n;return a**(5n-z)*(a+1n)**z}
ok(325n**5n>p);
let u=450008n;ok((u-1n)**5n<5n**5n*(12n*u*(u+2n)+1n)**2n);
let all=0,fail=0,com=0;
for(let a=u+1n;12n*a*(a+2n)+1n<p;a++)if(gcd(a,6n)===1n)for(let z=a+2n;12n*a*z+1n<p;z++)if(gcd(z,6n*a)===1n){
 all++;let P=12n*a*z+1n;if(M(a-1n)<P*P){fail++;continue}
 ok(pow(2n,P-1n,P)!==1n);com++;
}
ok(all===17&&fail===12&&com===5);
ok(p===12n*m*n+1n&&gcd(m,6n*n)===1n&&gcd(n,6n)===1n);
let f=[2n,3n,5n,47n,383n,450019n];
ok(p-1n===4n*3n*25n*47n*383n*450019n);
for(let x of f)for(let j=2n;j*j<=x;j++)ok(x%j!==0n);
ok(pow(7n,p-1n,p)===1n&&f.every(x=>pow(7n,(p-1n)/x,p)!==1n));
ok(c.reduce((s,x,i)=>s+x*b**BigInt(i),0n)===p*p);
ok(-c.slice(0,4).reduce((a,x)=>a+x,0n)<=c[4]&&4n*b+c[4]===B&&B===m-1n);
ok(M(B-1n)<p*p&&M(B)>=p*p);
```

## Three independent archive mechanisms
- [S266 fiber radix](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/session266_fiber_radix_20261111/radix/PROOF.md) distinguishes a named coefficient state from its scalar evaluation: here all-negative lower digits and a named final carry make the physical budget feasible.
- [S229 recursive tournament escape verifier](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/session229_combined_constructions_20261109/recursive/verify.py) uses an integer balanced occupancy function; here smoothing the five cycle lengths before testing the integer clock is the exact replacement for a loose real determinant bound.
- [Petersen norm 162 integral bases](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/slack_seminar_petersen_norm_unimodular_charts_20261211.md) separates rational rank from additional integral index. Here the four-minor equal to 1 certifies the entire p^2 is a single Smith channel rather than two p channels.

The overlapping planar-dual Laplacian case is not covered. No global shtuka construction claimed.
