# Odd-prime unit tournament realization at every order n>=6

2026-12-22. Extends the [six-state ternary unit interval theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73fb0e7fb2933ce166b6d769b6a8f2f86fc530e5/research/euler-six-state-ternary-unit-interval-realization.md) and the [signed tournament realization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f6add5785436eb5849209b3e161abd661beb6f3/research/nemenyi-project03-signed-tournament-impulse-variance-realization.md). The ordinary integer fixture can retain every physical arc as a unit at both the local ternary prime and the private root-address prime.

## Theorem
Let n>=6 and q>2 be prime. Over F_q the interval-tournament matrix with diagonal equal to d, unit forward chain and every backward skip in F_q^* realizes every monic characteristic polynomial whose top two nonleading coefficients are those of (T-d)^n.

Consequently over the ring of rationals integral at a finite set S of odd primes, let a monic target P and diagonal entries d_1,...,d_n have matching first two trace sums. Suppose at each q in S the diagonals all have a common residue d(q). Then one may realize P exactly on the same full marked tournament, with every arc a q-unit for every q in S. If the input data are integers, every arc may be integral. The diagonal is not required to be nonzero. Choosing all residues by CRT and solving the polynomial coefficients introduces no prime denominators in the marked arcs.

## Proof over the field
Shift d to zero. The top two nonleading coefficients are then both zero. The determinant is a polynomial in interval weights: a selected directed interval cycle of length h has factor minus its backward arc; each unused vertex has factor T. Only disjoint intervals multiply. There are n-h+1 intervals of length h. Solve the coefficients in ascending h=3,...,n-1: at each step the sum of the current interval weights is prescribed, because the coefficient of T^(n-h) has contribution minus their sum and otherwise depends only on shorter intervals. Whenever there are >=2 variables, any element of F_q is a sum of that many nonzero values: for two pick the first avoiding zero and the desired sum, and for more fix the extras to one. This covers every coefficient except the constant, which must eventually be solved by the single full-length interval.

The key guard is the rail of length h=n-3 (four intervals). If n>=7, the only possible other interval filling its complement has length three and exists precisely for the first and the fourth interval. Thus the constant contribution from this rail is
```
a * alpha + d * beta,
```
where a,d are the first and fourth weights on the rail and alpha,beta are the (already fixed) nonzero weights of the complementary triangles. The two interior weights can pay any required rail sum, so a and d can be any units independently. Holding d fixed while varying a changes the constant through at least two values. Avoid the one undesired value (which would make the eventual full interval weight zero). The two later rails of lengths n-2 and n-1 never contribute to the constant: they leave fewer than three uncovered vertices, and those singleton factors T vanish at zero. Thus the final weight is guaranteed nonzero, with no further obstruction.

For n=6 the same rail consists of the four triangles; its constant interaction is a*d. Varying a holding d nonzero still gives >=2 possibilities, and the two remaining weights pay the sum. This reproduces the six-state result uniformly over every odd prime. For q=2 all arc weights would be forced to one, so the unrestricted target surjectivity fails. The difference is an actual two-versus-three alphabet effect rather than a change of graph shape.

## Lift
For each q reduce the intended diagonal, shift the target by d(q), use the field construction, and shift back. Keep all but the last backward weight on each gap fixed to representatives of their simultaneous CRT residues. Over the integer ring, solve the last weight of each rail from the actual coefficient, ascending lengths. The leading response is -1, so every solved weight has its prescribed reduction, is a unit at every q, and the last full arc is nonzero at every q. This triangular lift makes no bound on archimedean edge sizes. Arbitrary higher precision target lifting within the chart uses the same rule.

## Application to the optimal signed family
For centered trace-zero G, H=3^t, P=F^m, mean mu=1-Hg_1/R belongs to 1+3 Z_(3). When V>0, the variance V=mH²*((1-1/R)g_1²-2g_2) belongs to 9Z_(3). Choose diagonal deviations +/-3x_1,...,+/-3x_4 with sum x_i²=V/18: choose a denominator prime to 3 and apply the integral four-square theorem to numerator times denominator, then divide back. This gives rational diagonals integral at 3 and all congruent to 1. (If V=0 simply take all diagonals equal to mu.) The theorem therefore upgrades every nonnegative-variance optimal chart's signed tournament realization to a genuine 3-unit arc system.

In the centered order-54 fixture with g_2=-90, deviations +/-84,+/-15,+/-3 and 48 zeros give the required variance 14580 and all diagonal residues 1. Exact lift finds 1378 backward units, 1327 of residue 1 and 51 of residue 2, plus 53 unit forward arcs. Compare the [one-hot equality chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/017a22b3ce03a0202240c68a22f23e492c3dbaab/research/hardy-signed-tournament-variance-exact-five-six-threshold.md): G low-to-high [41,5,-10,10,0,0,1], mean 1, V=0. Taking every diagonal equal to 1 permits CRT at BOTH 3 and 5 and in fact at every prescribed finite set of odd primes. Exact integer replay at 3 and 5 finds all 1378 backward arcs units at both primes, 25 negative, and characteristic F^9 exactly. Thus even at the private prime where precisely one characteristic root is a nonunit, every off-diagonal physical arc is a unit: that spectral nonunit is a collective cancellation, not an individual failed edge. Endpoint resolvent and all initial-state observability remain unchanged by construction.

## Three archive transfers
- [May two-model staircase/strip architecture](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94) distinguishes fixed path tilings from arbitrary tournaments. Here a gap rail is a different partition of that same staircase, indexed by interval length; its coefficient constraints have unit pivots.
- [March S116n32 {2,3,6} two-triangle shore investigation](https://github.com/eliottcassidy2000/math/commit/849cff3df53ee1ebdc1bb61dfbe145323a0836a4) finds the first disjoint triangular interaction. Keeping the two endpoint weights distinct is exactly the constant guard at every larger order, with triangle plus length-(n-3) interval replacing the pair of triangles.
- [Ternary coordinate voltage tree determinant filter](https://github.com/eliottcassidy2000/math/commit/da7a49847ef8fa794b02e9c118d1fb39cbad7eda) separates full-star selection from partial selection by a phase average. Here the determinant also selects whole cycles, and the residue unit choices guard against cancellation of the final full interval. No tree census is transferred as a tournament spectrum.

## Exact replay
9,801 exhaustive mod-3 target polynomials at orders 6 through 10, 372 further field targets through order 36 at primes 3,5,7,11, and both integer order-54 fixtures. The proof is uniform, not a finite extrapolation.
~~~js
const mod=(x,p)=>((x%p)+p)%p;
function mul(a,b,p=null){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return p?c.map(x=>mod(x,p)):c}
function char(M,p=null){let D=[[1n]];for(let k=0;k<M.length;k++){let a=mul(D[k],[-M[k][k],1n],p);for(let i=0;i<k-1;i++)if(M[k][i])for(let j=0;j<D[i].length;j++)a[j]-=M[k][i]*D[i][j];D.push(p?a.map(x=>mod(x,p)):a)}return D.at(-1)}
function matrix(d){let n=d.length,M=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++){M[i][i]=d[i];if(i<n-1)M[i][i+1]=1n}return M}
function pay(m,s,p){let a=Array(m).fill(1n);let v=mod(s-BigInt(m-2),p);for(let x=1n;x<p;x++){let y=mod(v-x,p);if(y){a[m-2]=x;a[m-1]=y;return a}}throw Error("pay")}
function unitChart(P,p){let n=P.length-1,M=matrix(Array(n).fill(0n));if(P[n-1]||P[n-2])throw Error("not centered");
for(let g=2;g<n-1;g++){let m=n-g,s=mod(char(M,p)[n-g-1]-P[n-g-1],p);if(g===n-4){
let found=false;for(let a=1n;a<p&&!found;a++)for(let d=1n;d<p&&!found;d++){let [b,c]=pay(2,s-a-d,p);let vals=[a,b,c,d];for(let i=0;i<4;i++)M[i+g][i]=vals[i];if(char(M,p)[0]!==P[0])found=true}if(!found)throw Error("guard");
}else{let v=pay(m,s,p);for(let i=0;i<m;i++)M[i+g][i]=v[i]}}
M[n-1][0]=mod(char(M,p)[0]-P[0],p);if(!M[n-1][0]||char(M,p).some((x,i)=>x!==P[i]))throw Error("last");
return M}
function lift(P,diag,p){let n=diag.length,zero=unitChart(P.map(x=>mod(x,p)),p),M=matrix(diag);
for(let g=2;g<n;g++){let m=n-g,s=char(M)[n-g-1]-P[n-g-1];for(let i=0;i<m-1;i++){M[i+g][i]=zero[i+g][i];s-=M[i+g][i]}M[n-1][m-1]=s;if(mod(s,p)!==zero[n-1][m-1])throw Error("lift");}
if(char(M).some((x,i)=>x!==P[i]))throw Error("char");for(let j=0;j<n;j++)for(let i=0;i<j-1;i++)if(!mod(M[j][i],p))throw Error("unit");
return M}
let count=0;for(let n=6;n<=10;n++){let lim=3**(n-2);for(let s=0;s<lim;s++){let q=s,P=Array(n+1).fill(0n);P[n]=1n;for(let i=0;i<n-2;i++){P[i]=BigInt(q%3);q=Math.floor(q/3)}unitChart(P,3n);count++}}
let random=0;for(let p of [3n,5n,7n,11n])for(let n=6;n<=36;n++)for(let j=0;j<3;j++){let P=Array(n+1).fill(0n);P[n]=1n;for(let i=0;i<n-2;i++)P[i]=mod(BigInt(i*i+3*j*i+29*j+5),p);unitChart(P,p);random++}
let F=[3133n,25833n,-6951n,4300n,-795n,-6n,1n],Q=[1n];for(let i=0;i<9;i++)Q=mul(Q,F);
let S=Array(55).fill(0n),X=[1n];for(let i=0;i<=54;i++){for(let j=0;j<X.length;j++)S[j]+=Q[i]*X[j];X=mul(X,[1n,1n])}
let ds=Array(54).fill(0n);ds[0]=84n;ds[53]=-84n;ds[1]=15n;ds[2]=-15n;ds[3]=3n;ds[4]=-3n;let M=lift(S,ds,3n);for(let i=0;i<54;i++)M[i][i]++;
if(char(M).some((x,i)=>x!==Q[i]))throw Error("unshift");
let cnt=[0,0,0],max=0n;for(let i=0;i<54;i++)for(let j=0;j<i-1;j++){cnt[Number(mod(M[i][j],3n))]++;let x=M[i][j];if(x<0n)x=-x;if(x>max)max=x}console.log({count,random,fixtureBackwardResidues:cnt,maxDigits:String(max).length})
~~~
For the private-prime fixture use the helper definitions from the first block (up to but not including its test loops), then run:
~~~js
function crt(a,b){for(let x=a;x<15n;x+=3n)if(x%5n===b)return x;throw Error("CRT")}
const G=[41n,5n,-10n,10n,0n,0n,1n];
let F=[0n];let X=[1n];for(let i=0;i<=6;i++){while(F.length<X.length)F.push(0n);for(let j=0;j<X.length;j++)F[j]+=G[i]*3n**BigInt(6-i)*X[j];X=mul(X,[-1n,1n])}
let S=[1n];for(let i=0;i<9;i++)S=mul(S,F);let P=Array(55).fill(0n);X=[1n];for(let i=0;i<=54;i++){for(let j=0;j<X.length;j++)P[j]+=S[i]*X[j];X=mul(X,[1n,1n])}
let residues=[3n,5n].map(p=>unitChart(P.map(x=>mod(x,p)),p)),M=matrix(Array(54).fill(0n));
for(let g=2;g<54;g++){let m=54-g,s=char(M)[54-g-1]-P[54-g-1];for(let i=0;i<m-1;i++){M[i+g][i]=crt(residues[0][i+g][i],residues[1][i+g][i]);s-=M[i+g][i]}M[53][m-1]=s;for(let p of [3n,5n])if(!mod(s,p))throw Error("CRT unit")}
for(let i=0;i<54;i++)M[i][i]++;
if(char(M).some((x,i)=>x!==S[i]))throw Error("CRT char");
let counts=[0,0],neg=0;for(let i=0;i<54;i++)for(let j=0;j<i-1;j++){if(M[i][j]%3n!==0n)counts[0]++;if(M[i][j]%5n!==0n)counts[1]++;if(M[i][j]<0n)neg++};console.log({counts,neg})
~~~

Not a proof of general Skolem or the global A/C inequality.
