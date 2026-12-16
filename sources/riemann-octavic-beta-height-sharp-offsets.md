# Sharp height offsets for the reciprocal quotient beta

Write H for the octavic projective height in the return chart and beta=W+2/W. This sharpens the [reciprocal-quotient companion calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/996c38ca4bbfe1b10a2eb45fb149eaeff370cb9a/sources/riemann-octavic-reciprocal-quotient-companion-and-newton-ledger.md); it is complementary to the [sharp bounds in the unquotiented address W](https://github.com/eliottcassidy2000/absolute-shtuka/blob/062ad70fc4d6459066c708ab4d98b343a280b7c7/sources/octavic-reciprocal-chart-sharp-height-distortion-20261216.md).

The **optimal** lower and upper additive constants in H−h(beta) are respectively −(3/2)log 2 and log C, with C the following exact algebraic maximum:
```
    R(w) = (w + sqrt(w²+16+sqrt(18−8(w²−5/2)²)))/2,
    M(w) = (R(w) + sqrt(R(w)²−4))/2,
       C = max_{1<=w<=2} [2 M(w)²/w].
```
The rational interval replay below proves 10.15164 < C ≤ 10.15165. No statement about the generic arithmetic tuple-height bound or full shtuka is made.

## Finite places

For the sign-normalized quartic P_beta, the local spectral radius is max(|beta|,sqrt(|2|)). Divided by the usual factor max(1,|beta|), this is exactly 1 away from 2, and between sqrt(|2|) and 1 over 2. The total log correction is thus in [−(1/2)log 2,0].

## Lower archimedean offset and sharpness

The pair products are W² and 4/W²; thus the largest root modulus F is at least max(|W|,2/|W|), which is at least both sqrt(2) and |beta|/2. Therefore F/max(1,|beta|)≥1/2. Equality requires |W|=sqrt(2), equality in the triangle inequality for beta=W+2/W, and F=sqrt(2). The positive real W=sqrt(2) works: both reciprocal pairs are on their respective circles, since W and 2/W are in [0,4]. The negative conjugate does not, because Y+1/Y=W−2 lies outside [−2,2]. Hence global lower equality cannot occur: it would require every archimedean image of beta to be +2sqrt(2), impossible for an algebraic number with that minimal polynomial.

For sharpness approximate beta=2sqrt(2) by rational numbers with even numerators and odd denominators. Their dyadic correction is always −(1/2)log 2, and the real local ratio tends to 1/2. Every algebraic beta lifts to the chart by solving W²−beta W+2=0 and then the two reciprocal quadratics (their constants are nonzero).

## Upper offset on the quotient circle

The log spectral radius of a monic holomorphic polynomial family is subharmonic. Locally away from collisions it is the maximum of the log moduli of holomorphic roots; the same statement extends across isolated branch points by continuity/removable singularities. It also follows by a finite branched-cover maximum principle. Use this for P_beta inside the unit beta-disk. Outside, apply it in z=1/beta to z⁴P_{1/z}(T/z), a monic polynomial holomorphic also at z=0. Thus the maximum of F/max(1,|beta|) is attained on |beta|=1.

Write W=w exp(i theta). On this circle,
```
    1 = w² + 4/w² + 4 cos(2 theta),
    (Re W)² = (5w²−w⁴−4)/8,   1≤w≤2.
```
Swapping W and 2/W interchanges the two root-pair maxima, so it suffices to optimize the pair (2/W)Y², (2/W)Y⁻² over the entire range of w. At fixed w take the negative real part, because M(Y)+1/M(Y)=(|W|+|W−4|)/2 increases with |W−4|. Substituting the displayed real part gives exactly R(w) above. This proves the exact variational expression for C.

To approach the same maximum globally, approximate an optimizing beta on the unit circle by Gaussian rationals (a+ic)/b with b odd and a,c of opposite parity. These are dense in the complex plane, and at the unique dyadic prime of Q(i) their norm is one. The two archimedean embeddings give conjugate and hence equal ratios; all finite corrections vanish. Their global offsets approach log C.

## Integer replay of the decimal bracket

All approximations below are outward-rounded fixed-point integers. The loop verified the upper bound after 13,853 interval nodes. The lower bound uses w=1.39099. No floating-point root or sign decision enters the proof.

~~~js
const Q=10n**15n;
function isqrt(x){if(x<0n)throw Error("sqrt");if(x<2n)return x;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(1){const y=(z+x/z)/2n;if(y>=z)return z;z=y}}
const ce=(a,b)=>(a+b-1n)/b;
const sq=(x,up)=>up?ce(x*x,Q):x*x/Q;
const rt=(x,up)=>{const n=x*Q,t=isqrt(n);return up&&t*t<n?t+1n:t}
const abs=x=>x<0n?-x:x;
function bound(l,r,up){
 const a=sq(l,false), b=sq(r,true), c=5n*Q/2n;
 const d=up?(a>c?a-c:b<c?c-b:0n):(abs(a-c)>abs(b-c)?abs(a-c):abs(b-c));
 const D=18n*Q-8n*sq(d,!up);
 const E=(up?b:a)+16n*Q+rt(D>0n?D:0n,up);
 const rtE=rt(E,up);
 const R=up?ce(r+rtE,2n):(l+rtE)/2n;
 const disc=sq(R,up)-4n*Q;
 const z=rt(disc>0n?disc:0n,up);
 const M=up?ce(R+z,2n):(R+z)/2n;
 return up?ce(2n*M*M,l):2n*M*M/r;
}
const w=139099n*Q/100000n;
const lower=1015164n*Q/100000n, upper=1015165n*Q/100000n;
if(bound(w,w,false)<=lower)throw Error("lower");
let todo=[[Q,2n*Q]], count=0;
while(todo.length){
 let [l,r]=todo.pop();count++;
 if(bound(l,r,true)<=upper)continue;
 const m=(l+r)/2n;
 if(m===l)throw Error("unproved");
 todo.push([l,m],[m,r]);
}
console.log(count, String(lower), String(upper));
~~~
