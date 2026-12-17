# Six simultaneous logarithmic marks need exactly five grades in a three-pair pattern

The [four-prime rectangle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eea37ff9da02aff13989f826328de0af4e441b9c/sources/project03-prime-quadruplet-four-grade-logarithmic-rectangle.md) extends from 2×2 to 2×3. In the common first mixed-grade window, **six distinct odd prime marks admit a five-grade lift if and only if the primes split into three disjoint pairs with the same positive difference**. No four-grade lift is possible.

In particular, extend the archived quartet 101,103,107,109 with 131 and 137: the pairs (101,107), (103,109), (131,137) all have gap six. At truncation N=274 there is one integer jet on precisely the five grades **2, 8, 108, 110, 138**. The centered coefficient height for the six specified unit axis marks is 304 decimal digits. This is a lifting result for finite logarithmic marks, not a claim of global Frobenius compatibility.

## Sharp support classification

The [mixed-grade overlap law](https://github.com/eliottcassidy2000/math/blob/2250edba73bb4ce21f5f534c4892a350470f8d7d/research/project03-marked-mixed-grade-overlap-crt-witnesses.md) gives an axis at (j,j+p−1) with 2≤j≤N−2(p−1). Assume 2p_max≤N≤3(p_min−1). Lower and upper endpoints then belong to disjoint grade ranges, so all marked edges form a bipartite graph on the support grades, with six distinct edge lengths for the six primes. Four vertices support at most four edges. Five support at most six, and reaching six forces K_(2,3). On the side with two vertices, their label difference a creates the same gap between the two edge lengths at each of the other three vertices. This holds whether the two-vertex side is upper or lower.

Conversely suppose the primes are pairs (p_i,p_i+a). Choose lower grades 2 and 2+a, and upper grades 1+p_i+a, for i=1,2,3. The larger prime's edge starts at 2 and is admissible. For the smaller prime at lower grade 2+a,
       
    2+a+2(p_i−1) = 2p_i+a ≤ 2(p_i+a) ≤ N.

Thus all six axes are admissible in the same window. The [coordinatewise CRT](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eea37ff9da02aff13989f826328de0af4e441b9c/sources/project03-prime-quadruplet-four-grade-logarithmic-rectangle.md) then glues them with all other primary classes zero and no grades outside this edge union. The chosen axis starts are 8 for 101,103,131 and 2 for 107,109,137. Centering each coefficient modulo its independent clearing denominator gives the least coefficient sup-height in this *fully specified* class, not a minimum over all nonzero markings.

The common mechanism is a rectangular difference grid; the [marked integral lattice framing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/project03-wild-offset-tame-stride-splitting.md) is why using the same five labels matters rather than just matching six local indices.

## Exact witness replay

The CRT and verification recurrence are adapted from the four-prime source. This checks all 275 ordinary T-coefficients for integrality and prints the five nonzero U-coefficients.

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

const spec=[[101n,[8]],[103n,[8]],[107n,[2]],[109n,[2]],[131n,[8]],[137n,[2]]];const r=marked(274,spec);if(r.support.join()!=="2,8,108,110,138"||r.height!=="1085803985675705863358114421138417698432496311336023789568052457450469824952822934924548381846855243877168562384501609217943031751358218418394605561316415050826230172735581921493313313657296708735642599585485080199815756280036205270543613608628105753898883187162796887213284399590020218880000000000000000")throw Error("fixture");
console.log({support:r.support,height:r.height,coeff:r.support.map(j=>r.a[j])});
```
