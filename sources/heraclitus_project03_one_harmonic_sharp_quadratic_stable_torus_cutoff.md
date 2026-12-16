# Project 03 stable threshold: a sharp quadratic bound for one linear harmonic

**Source crosswalk.** The reading edition's [stable threshold walk](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/047631f8f9d7279aa479579e60ac30e918137ed5/Guides/SkolemPositivity.md#how-the-cutoff-for-stable-classes-is-proved) identifies original [P.M74638 / w450960](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M74638.lean#L89-L126). It invokes [P.M42140 / w636754](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M42140.lean#L21-L40) to avoid roots of an eliminant, and [P.M15772 / w285871](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M15772.lean#L193-L215) to transfer eventual torus nonnegativity back to that root cutoff. The following is a direct ordinary proof for a restricted integral chart, not a replacement of general elimination, a Lean build, or a decision result for critical classes.

## Exact scalar test and sharp uniform height dependence

Consider a single circle harmonic
~~~
Λ(x,z) = ax+b + 2 Re((u x+v) z),     |z|=1,
~~~
where a,b are integers and u,v Gaussian integers. Write H≥1 for the largest absolute value of the six integer coordinates. If Λ is eventually nonnegative on the whole circle as x increases, it is nonnegative on the whole circle for every
~~~
x ≥ (2+4√2) H².
~~~
The constant is optimal (asymptotic limsup, indeed the least constant valid at all integer heights). The **exact condition at any x** is both ax+b≥0 and
~~~
(a²−4|u|²) x² + (2ab−8 Re(u conjugate(v))) x + b²−4|v|² ≥ 0.
~~~
Thus for this chart one can directly isolate two real roots and choose the last actual sign transition. It is important not to use only the squared inequality, nor to demand that an identically zero polynomial have no roots.

The minimum over the circle is ax+b−2|ux+v|. Eventual nonnegativity forces a≥2|u|. For strict inequality a²−4|u|² is a positive integer, so the slope gap is at least 1/(a+2|u|)≥1/(2H). The triangle inequality gives
~~~
ax+b − 2|ux+v| ≥ x/(2H) − (1+2√2)H  (x≥0).
~~~
For a=2|u|>0, the integer a is even. The quadratic vanishes at leading order and the remaining linear coefficient is a multiple of 4. Eventual nonnegativity forces it nonnegative. If it is positive, the last possible sign threshold from the squared test is at most 8H²/4=2H²; if zero, the constant must be nonnegative. The unsquared sign ax+b≥0 is guaranteed for x≥H. Finally if a=|u|=0 the condition is independent of x.

The quadratic order and constant cannot be improved: take positive Pell solutions a²−8c²=1, for example a+c√8=(3+√8)^j, and set H=a, b=−a, u=c(1+i), v=a(1+i). The two complex directions coincide, so on x≥0 the exact torus minimum is linear with root
~~~
R = H(1+2√2)(H+2√2c).
~~~
Then R/H²→2+4√2. This example has strict leading positivity, so the near-tie of an integral slope and the modulus of a Gaussian slope is the source of the quadratic loss, not multiplicity of a sign-changing root.

## What transfers to an actual count-six recurrence

Take the non-torsion λ=(3+4i)/5. For every such chart the integer diagonal u_m=5^m Λ(m,λ^m) has characteristic polynomial dividing
~~~
(X−5)² (X²−6X+25)² .
~~~
Indeed it is the sum of a linear polynomial times 5^m and the conjugate linear terms times (3±4i)^m. The powers of λ are dense: a root of unity would have algebraic-integer trace λ+λ^−1, but that trace is 6/5. So nonnegativity for **all** m in the two-index evaluation 5^m Λ(x,λ^m) is exactly torus nonnegativity, by continuity. The Pell lower examples therefore are genuine sharp tests of the *stable two-index interface*. They are not a claim of a last negative diagonal occurrence at that height: at a specified integer x=m the necessary unfavorable phase need not occur. The original stage separating the dominant part from smaller terms still needs its sign threshold whenever such terms are present.

### Exact arithmetic control

For each Pell example x=R the symbolic square condition is exact, and bracketing its last crossing with integer evaluations requires no floating point. In the following, the ratio tends to the claimed constant, but the replay uses only its exact quadratic and sign. H begins 3,17,99,577.

~~~js
let h=1n,c=0n;
for(let i=0;i<18;i++){
 [h,c]=[3n*h+8n*c,h+3n*c];
 if(h*h-8n*c*c!==1n)throw "Pell";
 const f=x=>x*x-(2n*h*h+16n*c*h)*x-7n*h*h;
 let a=0n,b=8n*h*h+h;
 if(f(a)>=0n||f(b)<0n)throw "bracket";
 while(b-a>1n){const m=(a+b)/2n;if(f(m)>=0n)b=m;else a=m;}
 if(f(b)<0n||f(b-1n)>=0n||h*b-h<0n)throw "last root";
}
~~~

The broader six-parameter computability path in guide #999 concerns *critical negativity* via [P.M51448 / w634150](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51448.lean#L308-L334). It is complementary, not implied here: eventual nonnegativity on the two-index torus is exactly the premise of the stable route, and can fail in critical families.
