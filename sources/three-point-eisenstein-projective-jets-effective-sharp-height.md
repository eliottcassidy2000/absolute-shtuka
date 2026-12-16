# Effective sharp height for the Eisenstein projective jets

The [general split jet lattice](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a345b9b839dfb685022eb90c1954d7f97b156c7/sources/three-point-normalizer-exact-adelic-jet-lattice-basis-height.md) gave N^(1/2+o(1)) for algebraic slopes by the p-adic Subspace Theorem. For the original 7/349 branches one can remove ineffectivity entirely. The marked lattice is one Eisenstein ideal in fixed coordinates. The exact optimal common matrix comes from a bank of 57 tiny basis pairs, independent of precision. Its height H satisfies sqrt(N/2) ≤ H ≤ sqrt(3N), and the upper constant sqrt(3) is sharp along an unbounded precision sequence.

Let ω²+ω+1=0 and use Δ=(2−ω)^n (20+3ω)^m, of norm N=7^n·349^m. The local slope is (ω−1)/3 in each of the chosen embeddings, so a column (x,y) belongs to the jet lattice exactly when

    Δ divides 3x+(1−ω)y.

The factor 1−ω is coprime to Δ. Dividing by it converts the condition to Δ | (2+ω)x+y. This is an integral change of coordinates of determinant −1 from Z² onto Z[ω]. In particular write an element A+Dω of (Δ) as the column (D,A−2D). With Δ itself written as A+Dω, the basis Δ, ωΔ gives columns (D,A−2D) and (A−D,D−2A), with determinant of magnitude N. Every other valid basis is obtained by multiplying the two Eisenstein basis parameters by a unimodular integer matrix.

For any one of the three unit directions modulo sign, the normalized coordinate D has magnitude at most 2/sqrt(3) times sqrt(N). The other normalized coordinate A−2D has form 2sqrt(N) cos(θ+constant), where θ is the complex angle of the element. The three unit directions have arguments spaced by π/3 modulo π, so at most one has |cos|>sqrt(3)/2. The other two give a basis and prove H≤sqrt(3N). The lower bound is the determinant inequality for the max norm.

To see sharpness, at the angle of 2+ω the unnormalized lattice is Z×3Z, because the displayed columns are (1,0),(1,−3). Its norm is 3 and optimal H is 3. The optimal normalized height is continuous in angle: below we express it as the minimum of finitely many continuous basis heights. The arguments of powers of 2−ω are dense modulo π/3. Otherwise the ratio (2−ω)/(2−conjugate(ω)) would be a root of unity, impossible because its numerator and denominator have distinct prime ideals over 7. Holding m fixed and varying n therefore approaches the sharp angle indefinitely.

**Fixed search bank.** For a point (x,y) of height at most sqrt(3N), the norm of (2+ω)x+y is 3x²+3xy+y²≤21N. Thus each parameter z with (2+ω)x+y=Δz has Eisenstein norm at most 21. There are 42 candidates up to sign, and exactly 57 unordered pairs of them have determinant of magnitude one. Testing those pairs is exact for every modulus. For n=3,m=2 it gives H=9,707 with columns (7318,−9707) and (2389,2540), rather than a pinned scalar of height 2,582,326. The determinant is 41,777,743; the two columns agree with the original named slopes. The affine coefficient is not recovered at the reduced height: the projective freedom is essential.

The replay checks 192 depth pairs and the exact fixed menu. This arithmetic improvement is specific to the Eisenstein sector; it is not a global shtuka height theorem.

```js

const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const pow=(z,n)=>{let r=[1n,0n];while(n-->0)r=mul(r,z);return r};
const norm=([a,b])=>a*a-a*b+b*b, abs=x=>x<0n?-x:x;
const size=([x,y])=>abs(x)>abs(y)?abs(x):abs(y);
const roots=[];
for(let a=-6n;a<=6n;a++)for(let b=-6n;b<=6n;b++)if((a>0n||a===0n&&b>0n)&&norm([a,b])<=21n)roots.push([a,b]);
let pairs=[];
for(let i=0;i<roots.length;i++)for(let j=i+1;j<roots.length;j++)if(abs(roots[i][0]*roots[j][1]-roots[i][1]*roots[j][0])===1n)pairs.push([i,j]);
if(roots.length!==42||pairs.length!==57)throw Error("bank");
let ex;
for(let n=1;n<=16;n++)for(let m=1;m<=12;m++){
 const D=mul(pow([2n,-1n],n),pow([20n,3n],m)),N=norm(D);
 const vectors=roots.map(z=>{let [a,b]=mul(D,z);return [b,a-2n*b]});
 let H=null,pick;
 for(let [i,j] of pairs){let a=size(vectors[i]),b=size(vectors[j]),h=a>b?a:b;if(H===null||h<H){H=h;pick=[vectors[i],vectors[j]]}}
 let [[x,y],[u,v]]=pick;
 if(abs(x*v-y*u)!==N||H*H>3n*N||2n*H*H<N)throw Error("height");
 if(n===3&&m===2)ex={H:H.toString(),basis:pick.map(z=>z.map(String)),N:N.toString()};
}
console.log({cases:192,ex});

```
