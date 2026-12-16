# One common label across CRT: the mixed-modulus classification

The [valuation-cutoff charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e252f304fbc27465fe734d477b3d8f326ca7051/sources/bombieri-lang-binary-donor-unipotent-prime-cutoff.md) and [unit-gain charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7e59f37fd99f03b6cdaa4d97fd13ca7b32d1203/sources/bombieri-lang-binary-donor-modular-backward-seam-classification.md) count separate fibers. Here we require the *same binary labels* at both parts of a modulus, rather than multiplying the local label counts. Fix a full tournament of order n≥5, gain B≥3, and modulus Q coprime to B. Write Q=UW with all primes of U dividing B−1, and gcd(W,B−1)=1. Assume U,W>1 and, if B is odd, v₂(B−1)≥2; the latter holds in the Lean chart B=(2^g−1)². Let s count pure endpoints and k count backward seams (at most one).

The complete mixed list consists of zero, the s pure endpoint cuts (each label is 1 on the endpoint's incident edges and 0 elsewhere), and the following additional possibilities:

| condition | extra labels |
| --- | --- |
| U=2 and W divides B+1 | the n−s remaining one-vertex stars |
| U=2 and W divides B²+1 | the backward seam if present, with return label 0 |
| U=3 and W divides B²+B+1 | the backward seam if present, with return label 1 |

In the seam rows the edges S→interior and interior→T have label 1 and the interior labels are all zero; T→S is the return. Each label in the list has exactly gcd(U,B−1) scalar lifts modulo Q. The three extra rows do not overlap, since W is odd and coprime to B(B−1), and the three polynomials have no common prime there. In particular independently allowed exceptional fibers generally disappear when the same label has to survive in both frames.

## Proof

On W, the complete classification is the rational baseline of constants and pure-endpoint cuts, with complements, plus either the arbitrary one-vertex stars and their complements or a backward seam and its complement when the corresponding exceptional polynomial allows it. The labels read off directly from x_v=Bx_u−(B−1)ε in the unit-gain proof.

On any p dividing U the reduction is z_v−z_u=ε. Zero and pure endpoint cuts lift at every precision at those primes. The all-one pattern cannot even reduce on a transitive triangle, since 1+1≠1. A complemented star has all-one edges on the n−1 unmarked vertices, so also fails. A complemented seam has label zero from S to every interior vertex, forcing their scalars equal in the additive reduction, yet it has label one between those interior vertices. Thus no complemented patterns pass.

An uncomplemented star with a mixed in/out marked vertex can pass at p=2 by XOR. At odd p it cannot pass: all unmarked vertices have one common scalar, and the two arrow directions require opposite nonzero differences. At precision 4 it fails for the same reason (B≡1 mod 4 by hypothesis in this case). Hence only U=2 supports a nonpure star. For the seam, a directed triangle S→interior→T→S has label sum 2+δ, where δ is the return label. Its additive reduction is possible only at p dividing 2+δ. For δ=0, mod 2 the label is the two-endpoint XOR cut, and mod 4 it fails. For δ=1, mod 3 the cyclic three-shore partition works, and mod 9 it fails: on the three-cycle the equation (B³−1)z=−B(B²+B+1) has left side divisible by 9 and right side divisible only by 3. These conditions are sufficient for U as specified, and exclude every additional prime or higher exponent.

For an admissible label, the homogeneous differences of lifts over any such Q are precisely the constant scalars killed by B−1. A transitive face enforces that condition at one vertex, and unit transport on the full graph forces the same scalar everywhere. This gives the multiplicity without multiplying independent label choices. The replay independently checked 11,264 board/modulus combinations over all five-vertex orientations.

```js

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let cases=0;
for(let n=5;n<=5;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){
 let E=Array.from({length:n},()=>Array(n).fill(false)),O=Array(n).fill(0),i=0,arcs=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let [a,b]=(m>>i++)&1?[v,u]:[u,v];E[a][b]=true;O[a]++;arcs.push([a,b])}
 let s=O.filter(d=>d===0||d===n-1).length,k=arcs.filter(([v,u])=>O[u]===n-2&&O[v]===1).length;
 for(let [B,q] of [[9,20],[9,40],[9,52],[9,14],[9,70],[25,21],[25,63],[25,42],[49,150],[225,226],[225,452]]){
 if(gcd(q,B)!==1)throw Error('bad case');
 const md=x=>(x%q+q)%q;
 let inv=1;while(md(B*inv)!==1)inv++;
 let count=0;
 for(let r=0;r<q;r++){
   const v=Array(n).fill(0);v[0]=r;
   const go=(i)=>{
     if(i===n){count++;return}
     for(let b=0;b<2;b++){
       v[i]=E[0][i]?md(B*(r+b)):md(inv*r-b);
       if(Array.from({length:i-1},(_,j)=>j+1).every(j=>{
         let d=E[j][i]?md(B*v[j]-v[i]):md(B*v[i]-v[j]);return d===0||d===md(-B)
       }))go(i+1);
     }
   };
   go(1);
 }
 let u=1,w=q,g;while((g=gcd(w,B-1))>1){w/=g;u*=g}
let extra= u===2&&((B+1)%w===0)?n-s:0;
if(u===2&&(B*B+1)%w===0||u===3&&(B*B+B+1)%w===0)extra+=k;
const expected=gcd(u,B-1)*(1+s+extra);
 if(k>1||count!==expected)throw Error(JSON.stringify({n,m,B,q,count,expected,k}));
 cases++;
 }
}
console.log(cases);

```
