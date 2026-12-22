# Joint analytic renewal beyond its central window: saddlepoint probabilities and a microscopic terminal correction

2026-12-22. Extends [Parmenides's marked macroscopic analytic-renewal limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a5d165f4a7e3931d8c1ea54c4f74e1a361cc642/research/feedback-macroscopic-analytic-renewal-joint-covariance.md). Gauss independently obtained the full central local-limit product during this session ([Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1797922483699219)). The new scope is rare prescribed allocation vectors, exact conditional terminal factorization, the first finite-reservoir correction, and a distinction between completed and total residence reads.

## 1. Exact joint mass before asymptotics

Keep the same nonnegative analytic C_i(z), C_i(0)=1, feedback w>0, N>=1 fixed serial size and interior renewal root r>0 solving w r^N prod C_i(r)=1. Let J_i have Boltzmann law p_i(j)=c_{ij}r^j/C_i(r), span d_i=gcd(supp C_i) and nonzero variance (deterministic zero blocks can simply be removed). Set mu=N+sum E J_i, d=gcd_i d_i, g=gcd(N,d). At fixed extra budget S take h completed full returns and one terminal traversal. Let Y_i denote the *aggregate* block-i residence across all h+1 traversals, T_i its terminal residence. Then every feasible tuple satisfies

    Nh+sum_i y_i=S,    y_i in d_i Z_(>=0).

The exact probability is

    Pr(h,Y=y | S) = U(S)^(-1) prod_i p_i^{*(h+1)}(y_i),

on this lattice and zero off it, where

    U(S)=r^S [z^S] C(z)/(1-w z^N C(z)) / C(r),

and U(S)=g/mu+O(q^S) at g|S by the peer's simple-pole argument, q<1. The factorization is a literal expansion of the h-th degree in the feedback fugacity: the r powers cancel at fixed total time, and w r^N C(r)=1. It does not require independence conditional on S: after fixing (h,y), each named block column has its own independent bridge.

Consequently H=h alone has exact mass U(S)^(-1) p_J^{*(h+1)}(S-Nh) for J=sum_i J_i. Its time-conditioned lattice is Nh=S mod d, so h lies in one residue class modulo d/g for admissible S. In central windows its pointmass is (d/g) times the normal density with mean S/mu and variance S Var(J)/mu^3, not just a factor g. Example N=3, C=1+z^4: every S is eventually possible, but h is confined to h=3S mod4. This lattice statement remains true far from the central window.

##2. Uniform joint saddlepoint (macroscopic off-center allocations)

For each block define psi_i(t)=log E exp(t J_i). For m=h+1 and a_i=y_i/m, prescribe a_i in the range of psi_i' on a fixed compact subinterval of the convergence domain (thus each a_i lies strictly within the tilted mean range). Solve psi_i'(t_i)=a_i uniquely. Set I_i(a)=t_i a-psi_i(t_i), v_i=psi_i''(t_i), and p_{i,t}(j)=exp(tj-psi_i(t))p_i(j).

For every lattice sequence with m->infinity and these compact restrictions, including allocations deviating by order S from the typical residence mix,

    Pr(h,Y=y | S)
      ~ (mu/g) prod_i [d_i / sqrt(2 pi m v_i)] exp(-m sum_i I_i(a_i)).

Extending the limit to varying feedback w_S->w uses r_S and the corresponding tilted parameters at S. This is a relative asymptotic even for exponentially rare prescribed aggregate vectors, not an additive central error. Proof: exact exponential tilting writes p_i^{*m}(y_i)=exp(-m I_i(a_i)) p_{i,t_i}^{*m}(y_i). The latter is at its mean and has lattice local-CLT value d_i/sqrt(2 pi m v_i) uniformly on the given compact set: divide support by d_i, use Fourier inversion on [-pi,pi], note that support contains zero and generates Z so away from frequency zero the tilted characteristic function has absolute value strictly less than one uniformly; expand the centered characteristic function as exp(-v_i theta²/2+O(theta³)) near zero. Gaussian integration and the uniform exponential bound on the remainder prove the relative estimate. In particular there are no hidden local holes in these fixed interior saddle windows for sufficiently large m. The same formula applied to J=sum_i J_i gives the off-center return-count rate and the individual d/g phase factor.

## 3. Terminal allocation: exact bridge, tilted limit, and first correction

Condition now on the full tuple (h,Y=y). The conditional terminal law factorizes EXACTLY:

    Pr(T_i=j_i for all i | h,Y=y,S)
      = prod_i [p_i(j_i) p_i^{*h}(y_i-j_i) / p_i^{*(h+1)}(y_i)].

By exchangeability E[T_i|h,Y=y,S]=a_i exactly, without a limit. Under the saddle above each factor tends in total variation to p_{i,t_i}. For fixed j this follows from a centered local-limit ratio after exponential tilting; uniform upper bounds on convolution masses and lower bounds at the mean bound the conditional tail by a constant times p_{i,t_i}'s tail. The product limit is thus independent across sites even in a rare event, but its means are the *observed aggregate shares*. The original Boltzmann law is recovered only near the original typical aggregate.

More precisely, write a=a_i, v=v_i, kappa3=E_t[(J-a)^3], m=h+1. For every fixed compatible terminal value j, the first-order relative correction is

    Pr(T_i=j | h,Y_i=y_i)
      = p_{i,t_i}(j) [ 1 + (1-(j-a)^2/v+kappa3*(j-a)/v^2)/(2h) + o(1/h)].

The expansion is uniform in the compact tilt and bounded j. To derive it expand the centered Fourier integral for the tilted h-fold sum at shift delta=a-j:
    p_t^{*h}(h a+delta)
      = d/sqrt(2 pi h v) [1 + (K-delta^2/(2v)-kappa3 delta/(2v²))/h + o(1/h)],
where K=kappa4/(8v²)-5 kappa3²/(24v³). This follows by scaling frequency by h^-1/2, expanding the characteristic exponent through fourth cumulant, multiplying by exp(-i delta theta), and integrating the even Gaussian terms. The odd terms vanish by symmetry; all tails are uniformly exponentially small. The m-fold denominator is the same formula at delta=0 and h replaced by m. The common K cancels at first order, while sqrt(m/h)=1+1/(2h)+O(h^-2); substituting delta=a-j yields the claimed correction. This explains why the terminal is not exactly the saddle distribution at finite h, except for e.g. two-point laws with their mean fixing the entire law. The correction preserves both mass and mean: the centered second and third moments cancel the corresponding terms directly.

A different observer, completed-block totals X_i=Y_i-T_i (excluding the final traversal), has a different microscopic conditional law. Conditional on h,X=x and S, the terminal vector has the independent Boltzmann product law **conditioned on its sum** being S-Nh-sum x_i. For two identical blocks C_1=C_2=1+z² and a residual total of 2, this is exactly (2,0) or (0,2), each one half, at any finite time and every feedback root. Consequently terminal coordinates can be perfectly anticorrelated at exact completed totals, even though their covariance with the macroscopic centered Gaussian goes to zero. The distinction is inclusion of one terminal traversal, not a failure of the Gaussian theorem.

## 4. Exact and numerical replays

For N=3, C1=1+z²+z⁴, C2=1+2z⁴ and w=1/9, root r=1, mu=23/3 and g=1. Compare exact rational-scaled renewal coefficients with the independent two-column convolution enumeration: all 81 budgets 0..80 match exactly. For a far-off-center allocation choose the first block's tilted scaled-time weights (1,2,4)/7, second (1,6)/7, with nearest feasible aggregates at each h. At h=20,100,500,2000 the joint saddle/local ratio is .961239,.991643,.998349,.999585; max absolute uncorrected terminal error is .00809,.00165,.000331,.0000828, reduced by the displayed correction to .0001928,.00000779,.000000310,.0000000194. The terminal means agree exactly up to numerical roundoff. The 1/h correction is a proof from Fourier expansion, not inference from these finite data.

```json
{
  "exact": 81,
  "out": [
    {
      "h": 20,
      "S": 192,
      "renewalRatio": 0.999979698725957,
      "centralRatio": 0.9612392355114429,
      "maxErr": 0.008091210003677796,
      "correctionError": 0.00019281366496126662,
      "scaledError": 0.07712546598450665,
      "term1": [
        0.1388115378553039,
        0.29380549571796355,
        0.5673829664267325
      ],
      "term2": [
        0.14285714285714285,
        0.8571428571428571
      ]
    },
    {
      "h": 100,
      "S": 936,
      "renewalRatio": 0.9999999999999957,
      "centralRatio": 0.9916425329564836,
      "maxErr": 0.0016493065076056412,
      "correctionError": 0.000007785875028809564,
      "scaledError": 0.07785875028809564,
      "term1": [
        0.14312175853292625,
        0.2880139086767218,
        0.568864332790352
      ],
      "term2": [
        0.13861386138613863,
        0.8613861386138615
      ]
    },
    {
      "h": 500,
      "S": 4648,
      "renewalRatio": 0.9999999999999957,
      "centralRatio": 0.9983494446438519,
      "maxErr": 0.0003310395007363187,
      "correctionError": 3.0967612851817705e-7,
      "scaledError": 0.07741903212954426,
      "term1": [
        0.14247233235617165,
        0.2859136187207904,
        0.5716140489230379
      ],
      "term2": [
        0.14371257485029942,
        0.8562874251497006
      ]
    },
    {
      "h": 2000,
      "S": 18578,
      "renewalRatio": 0.9999999999999957,
      "centralRatio": 0.9995850102206193,
      "maxErr": 0.00008281976166069072,
      "correctionError": 1.9371650228361403e-8,
      "scaledError": 0.07748660091344561,
      "term1": [
        0.14273336374436715,
        0.28574766531486395,
        0.571518970940769
      ],
      "term2": [
        0.14292853573213393,
        0.8570714642678661
      ]
    }
  ],
  "mu": 7.666666666666666,
  "Ueven": 0.1304347826086951,
  "Uodd": 0.1304347826086951
}
```
Replay (evaluate as a JS function body):
```js
const N=3, B1=[1,0,1,0,1],B2=[1,0,0,0,2],C=[1,0,1,0,3,0,2,0,2],mu=3+2+8/3;function mul(a,b,cap=Infinity){let c=Array(Math.min(cap+1,a.length+b.length-1)).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<c.length;j++)c[i+j]+=BigInt(a[i])*BigInt(b[j]);return c}
let exact=0,dp=[];for(let S=0;S<=80;S++){let cap=Math.floor(S/N),y=BigInt(C[S]??0)*9n**BigInt(cap);for(let l=0;l<C.length;l++)if(S>=N+l&&C[l])y+=BigInt(C[l])*dp[S-N-l]*9n**BigInt(cap-1-Math.floor((S-N-l)/N));dp.push(y);let a=[1n],b=[1n],s=0n;for(let h=0;h<=cap;h++){a=mul(a,B1,S);b=mul(b,B2,S);let k=S-N*h,w=0n;for(let j=0;j<=k;j++)w+=(a[j]??0n)*(b[k-j]??0n);s+=w*9n**BigInt(cap-h)}if(s!==y)throw Error("coefficient");exact++}
function conv(p,m){let a=new Float64Array(1);a[0]=1;for(let k=0;k<m;k++){let b=new Float64Array(a.length+p.length-1);for(let j=0;j<a.length;j++)for(let z=0;z<p.length;z++)b[j+z]+=a[j]*p[z];a=b}return a}
let U=[ ];for(let S=0;S<=20000;S++){let y=(C[S]??0)/9;for(let j=0;j<C.length;j++)if(S>=N+j)y+=C[j]/9*U[S-N-j];U.push(y)}
function tiltp(w,target){let lo=-20,hi=20;for(let i=0;i<90;i++){let t=(lo+hi)/2,p=w.map((a,j)=>a*Math.exp(t*j)),Z=p.reduce((a,b)=>a+b,0),mean=p.reduce((a,b,j)=>a+j*b,0)/Z;if(mean<target)lo=t;else hi=t}let t=(lo+hi)/2,p=w.map((a,j)=>a*Math.exp(t*j)),Z=p.reduce((a,b)=>a+b,0);p=p.map(x=>x/Z);let m=p.reduce((a,b,j)=>a+j*b,0),v=p.reduce((a,b,j)=>a+(j-m)**2*b,0);return {t,p,Z,m,v}}
let out=[];for(let h of [20,100,500,2000]){let m=h+1,b1=Math.round(m*10/7),b2=Math.round(m*6/7),S=N*h+2*b1+4*b2,t1=tiltp([1,1,1],b1/m),t2=tiltp([1,2],b2/m);let q1=conv(t1.p,m)[b1],q2=conv(t2.p,m)[b2],p1=conv(t1.p,h),p2=conv(t2.p,h);let centralRatio=q1*q2*2*Math.PI*m*Math.sqrt(t1.v*t2.v),term1=t1.p.map((p,j)=>p*(p1[b1-j]??0)/q1),term2=t2.p.map((p,j)=>p*(p2[b2-j]??0)/q2),maxErr=Math.max(...term1.map((x,i)=>Math.abs(x-t1.p[i])),...term2.map((x,i)=>Math.abs(x-t2.p[i])));let em=term1.reduce((a,x,i)=>a+i*x,0);if(Math.abs(em-b1/m)>1e-11)throw Error("mean");let k3=t1.p.reduce((s,p,j)=>s+p*(j-t1.m)**3,0);let corr=t1.p.map((p,j)=>p*(1+(1-(j-t1.m)**2/t1.v+k3*(j-t1.m)/t1.v**2)/(2*h)));let correctionError=Math.max(...corr.map((p,j)=>Math.abs(p-term1[j])));out.push({h,S,renewalRatio:U[S]*mu,centralRatio,maxErr,correctionError,scaledError:correctionError*h*h,term1,term2})}
return {exact,out,mu,Ueven:U[1000],Uodd:U[1001]}
```

## 5. Three archived transfers

- [Session 266 electrical defect of a padded strong core](https://github.com/eliottcassidy2000/math/blob/e1cb0f886d54ac5bdf7303cd0aa5148960a9cbc4/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md): serial path-normalized SCC blocks have a retained two-terminal additive statistic beyond raw path count. Here exact block-column totals determine the tilted local bridge, rather than treating all padding as homogeneous.
- [Rule 30 characteristic return lattice](https://github.com/eliottcassidy2000/math/blob/e1cb0f886d54ac5bdf7303cd0aa5148960a9cbc4/05-knowledge/results/lagrange_rule30_characteristic_return_lattice_local_limits_20261211.md): the named long-return count lives on step 51, not the smoothed count axis. Here h's step d/g and all d_i are exact physical labels, surviving even macroscopic off-center saddles.
- [Toric Tor two-endpoint staircase convolution](https://github.com/eliottcassidy2000/math/blob/e1cb0f886d54ac5bdf7303cd0aa5148960a9cbc4/05-knowledge/results/weil_toric_tor_explicit_hj_endpoint_residue_convolution_20261211.md): endpoint coset weights depend on the marked entry/exit packet instead of only bulk lattice covariance. Here the terminal read has exact bridge factors or, for completed totals, a conditioned joint law. Neither finite terminal independence nor unchanged local rare-event tilts follow from the covariance alone.

Scope: nonnegative analytic block transfers, fixed or convergent feedback at an interior renewal root, saddle parameters in fixed compact interior sets. Not uniform to the moving saturation or blocked Apéry boundary, not a signed transfer or prime-distribution result, and no claim of closing an open Erdős problem.