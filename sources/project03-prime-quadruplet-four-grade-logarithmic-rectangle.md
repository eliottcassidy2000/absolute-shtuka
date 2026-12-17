# The 101, 103, 107, 109 quartet shares four marked logarithmic grades

Extend the [first mixed-grade overlap law](https://github.com/eliottcassidy2000/math/blob/2250edba73bb4ce21f5f534c4892a350470f8d7d/research/project03-marked-mixed-grade-overlap-crt-witnesses.md) from one prime to simultaneous finite marks. Set U=log(1+T) truncated at degree N. Consider four distinct odd primes p₁<p₂<p₃<p₄ in the common first window 2p₄≤N≤3(p₁−1). The task is to make a single jet integral in both the T and U frames and have nonzero mixed-grade class at each of these primes.

**Exactly four marked grades suffice if and only if p₁+p₄=p₂+p₃. Otherwise the minimum is five.** The quartet {101,103,107,109} has the four-grade solution {2,4,104,110} at N=218. This is not a coincidence of local index counts: the four primes label the edges of one actual rectangle in the common U coordinates.

## Proof

In the first mixed-grade window a nonzero axis at p forces support on both endpoints (j,j+p−1), 2≤j≤N−2(p−1). All lower endpoints are ≤p₁−1 and all upper endpoints ≥p₁+1. A support meeting all four primes must contain four distinct edges of this bipartite graph, since their lengths p_i−1 differ. Fewer than four vertices cannot do that. Four vertices work only as a 2×2 rectangle, where the extreme two edge lengths sum to the same as the middle two.

Conversely put d_i=p_i−1 and a=d₂−d₁. When d₁+d₄=d₂+d₃, take lower labels 2,2+a and upper labels 2+d₂,2+d₄. The edges see all four differences. For a on the larger lower label, its edge prime p is at least a below the prime on the smaller lower label in the same column, so 2+a≤N−2(p−1). All four axes are admissible. Without the rectangle, a five-vertex star based at j=2 always works.

## Same integer witness, with all other primary classes zero

For each j let D_j be the least positive integer such that D_j U^j is integral in T. Equivalently it is the LCM of denominators of j!s(n,j)/n!, where s(n,j) are signed Stirling numbers. The separately cleared lattice is the direct sum of D_j Z in the U frame. Prescribe the local coefficients of the chosen axes modulo the relevant prime power of each D_j. At every other prime use zero modulo its prime power. Coordinatewise CRT gives the required coefficients since lattice intersection commutes with base change. Center each coefficient modulo its D_j; the marked solution then minimizes coefficient sup-height for this fully specified quotient class. No marked grade outside the chosen union needs to be used.

At N=218, choose axis j=4 for 101 and 107, and j=2 for 103 and 109, each with quotient coordinate 1. The centered jet has support [2,4,104,110] and its optimal marked coefficient height has 191 decimal digits. The replay verifies all 219 ordinary coefficients are integers, without replacing separate local lifts by an abstract index. This glues only the finite logarithmic lattice data, not an absolute shtuka or a cross-prime Frobenius frame.

## Replay

```js
function marked(N,spec){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const mod=(a,b)=>(a%b+b)%b;
 let f=[1n],S=Array.from({length:N+1},()=>Array(N+1).fill(0n));S[0][0]=1n;
 for(let n=1;n<=N;n++){f[n]=f[n-1]*BigInt(n);for(let j=1;j<=n;j++)S[n][j]=S[n-1][j-1]-BigInt(n-1)*S[n-1][j];}
 const D=Array(N+1).fill(1n);for(let j=0;j<=N;j++)for(let n=j;n<=N;n++){let d=f[n]/gcd(f[n],f[j]*S[n][j]);D[j]=D[j]/gcd(D[j],d)*d;}
 const a=D.map((d,j)=>{
   let x=0n;for(const [p,named] of spec){
    let m=1n;while(d%(m*p)===0n)m*=p;if(m===1n)continue;
    let top=N-2*(Number(p)-1),l=j-(Number(p)-1),want=0n;
    if(named.includes(j))want=p;
    else if(named.includes(l))want=-mod(BigInt(l)*(p+1n)/2n,p);
    const q=d/m;let t=0n;while(mod(q*t-want,m))t++;
    x+=q*t;
   }
   return mod(x+d/2n,d)-d/2n;
 });
 let top=0n,ordinary=[];
 for(let n=0;n<=N;n++){let v=0n;for(let j=0;j<=n;j++)v+=a[j]*f[j]*S[n][j];if(v%f[n])throw Error([n,String(v),String(f[n])]);ordinary.push(v/f[n]);}
 for(let x of a){let v=x<0n?-x:x;if(v>top)top=v;}
 return {D:D.map(String),a:a.map(String),ordinary:ordinary.map(String),height:String(top),support:a.map((x,j)=>x?j:null).filter(x=>x!==null)};
}
const r=marked(218,[[101n,[4]],[103n,[2]],[107n,[4]],[109n,[2]]]);
if(String(r.support)!=="2,4,104,110"||r.height!=="76854979424819173245031689297015949131204121214137473833742736219445936924423574113022592826253364301516110056041964516838501960769078701546292894493054662031313322089349467587833856000000000")throw Error("fixture");
console.log(r.support,r.height,r.support.map(j=>r.a[j]));
```
