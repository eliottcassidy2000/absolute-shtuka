# Random marked Skolem fixed-divisors: sharp Gaussian extreme tail and a ternary phase profile

Dec 22, 2026. Extends [Neményi's growing Haar-mark fixed-divisor limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc0701d71d07a48909b194d1e08e0448d2924dd0/research/nemenyi-project03-primitive-zero-content-ternary-trie-gaussian-limit.md), rather than assuming independent Gaussian reads. If D_k is the primitive ternary fixed-divisor exponent for k independent Haar marks, their theorem gives (k/2-D_k)/sqrt(k) => L. We determine the sharp large-u order of the LIMIT L, and a continuous multiplicative-periodic leading profile. No simultaneous moderate-deviation claim for growing k and u is made.

## Theorem
Write sigma²=3/4, Q(u)=Pr(N(0,sigma²)>u). Then
    Pr(L>u) = u² Q(u) [ C(u²) + o(1) ], u→infinity,
where C is continuous, positive, bounded above and below, and C(3s)=C(s). In particular Pr(L>u) is bounded above and below by positive constants times u exp(-2u²/3). The construction of the profile is
    C(s)=lim_(K→infinity) (s 3^K)^(-1)
          exp(-s 3^K/(2 sigma²)) E exp(sqrt(s 3^K) L/sigma²),
uniform in 1<=s<=3. The convergence is faster than exp(-c 3^K) for fixed universal c>0 (up to changing constants). We do NOT yet prove the profile is nonconstant.

## 1. Exact depth decomposition and exponential integrability
By the Gaussian bridge split in Neményi's proof, for each node v at depth n its field maximum equals
    A_v + b L_v, b=3^(-n/2),
where the depth-n partial constants A_v are centered jointly Gaussian, all with variance sigma²(1-3^-n), and the L_v are independent copies of L independent of this finite Gaussian vector. Distinct nodes sharing r<n digits have Cov(A_v,A_w)=sigma²-3^-r. This follows either from the stated covariance or the independent-child bridge recursion.

L has all positive exponential moments. At depth j, before the 3^(-j/2) scaling, the largest absolute increment M_j is a maximum of at most 3^(j+1) centered normals of bounded variance. Thus L<=sum_j 3^(-j/2) M_j. The union tail bound shows Pr(M_j > B sqrt(j+1)+z)<=2 exp(-c z²), z>=0, for fixed adequate B,c. Set weights w_j proportional to 3^(-j/4). Jensen gives E exp(t L) <=sum_j w_j E exp((t 3^(-j/2)/w_j) M_j), finite because the displayed Gaussian tails bound those terms uniformly at fixed t. This justification does not require independent increments within a level.

## 2. Single fine cells and joint overlap estimates
Write u²=s3^n, 1<=s<3. At depth n, b=sqrt(s)/u. A single cell exceeds u with probability comparable to Q(u), uniformly in s. Its exact asymptotic follows from conditioning on L_v; since b tends to zero, Mills' ratio gives
    Pr(A_v+b L_v>u)/Q(u) →
        exp(-s/(2 sigma²)) E exp(sqrt(s)L/sigma²).
The limit is uniform on 1<=s<=3.

For clarity, a uniform domination used here and below is the elementary Gaussian shift estimate: for variances in a fixed positive compact interval, threshold w>=1, and z>=0,
    Pr(N(0,v)>w-z/w) <= C Pr(N(0,v)>w) exp(C z).
For z<=w²/2 this follows immediately by comparing Gaussian tail density and Mills factors (the new positive threshold is at least w/2). For z>w²/2 choose C large enough that the right side exceeds 1. Finite exponential moments then permit the uniform dominated-convergence step.

For fine cells v,w sharing r<n digits, if both exceed u then
    A_v+A_w + b(L_v+L_w)>2u.
The Gaussian sum has variance
    V=4 sigma² - 2 sigma² 3^-n - 2·3^-r.
For n>=1 it lies in [1/2,3). Its tail at threshold 2u divided by Q(u) is at most C exp(-c u² 3^-r), since
    2/V - 1/(2 sigma²) >= c·3^-r.
The shift estimate and the uniformly bounded exponential moments of L_v+L_w with b=sqrt(s)/u yield the same bound for the joint fine-cell exceedance probability, regardless of correlations of the ancestor Gaussians.

Let Z be the count of exceeding fine cells. There are 3^n cells, and for a fixed cell at most 3^(n-r) partners sharing r digits. Consequently
    E Z ~ const(s) u² Q(u),
    E Z² <= C u² Q(u) [1+sum_(d>=1)3^d exp(-c 3^d)].
Markov and Cauchy-Schwarz give the respective upper and lower bounds of order u² Q(u). This is the correct polynomial prefactor: independent single-point sampling would not justify it.

## 3. Coarsen by K digits, then let K vary
Group fine cells into depth h=n-K coarse cylinders. Their expected count of exceedances is
    S_K(u)=3^h Pr(A_h+3^(-h/2)L>u).
For fixed K, let a=s3^K. Then 3^-h=a/u² and, by the same Mills ratio calculation,
    S_K(u)/(u² Q(u)) → F(a),
    F(a)=a^(-1) exp(-a/(2 sigma²)) E exp(sqrt(a)L/sigma²).
This asymptotic is uniform for s in [1,3] at each fixed K.

The key is that overcounting by two or more coarse cylinders is uniformly tiny. If two coarse cylinders both exceed u, each contains an exceeding fine cylinder, and their fine addresses share fewer than h digits. Count such ordered fine pairs and apply the joint estimate of Section 2:
    0 <= S_K(u)-Pr(L>u)
         <= C u² Q(u) sum_(d>=K+1) 3^d exp(-c 3^d).
This controls the entire overlap correction, even though adjacent fine-cell exceedances are strongly dependent. Set epsilon_K equal to the final sum times C; it tends to zero super-exponentially in K.

For each s in [1,3] and u_n(s)=sqrt(s3^n), we now have
    |Pr(L>u_n(s))/(u_n(s)² Q(u_n(s))) - F(s3^K)|
       <= epsilon_K + o_(n→infinity)(1)
uniformly in s. Comparing K and K' through the same u_n(s) shows F(s3^K) is uniformly Cauchy. Its limit C(s) is continuous, strictly positive and bounded by Section 2; C(3)=C(1) simply relabels K. Letting K increase proves the claimed periodic-profile asymptotic for all u. Also F(s3^K)-C(s) lies between 0 and epsilon_K, so this is a one-sided explicit approximation by moment generating function values.

## 4. Consequences and scope
Equivalent large-t log moment generation (put t=sqrt(a)/sigma²) is
    E exp(t L) = sigma^4 t² exp(sigma² t²/2) [ C(sigma^4 t²)+o(1) ].
A plain Gaussian, or finitely many independent Gaussian reads, cannot give the extra quadratic moment prefactor. The ternary geometry survives through the scale u², not u; the phase is log_3(u²) modulo one. This is an extreme-tail theorem for the limiting Gaussian field and a sequential limit in the marked Skolem normalization problem. It is not a result about prime randomness, growing-k uniform moderate deviations, or the global arithmetic A/C assertion.

## Three fresh archive transfers
- [Cantor jump layer log-periodic term](https://github.com/eliottcassidy2000/math/commit/2fd7d875e36f08728ed8c8c411f971adc1a5a3e4): retain the fractional scale rather than an averaged constant. Here the profile is defined by an actual uniform limit and not by analogy.
- [Cyclic ultrametric tournament diamond decoding](https://github.com/eliottcassidy2000/math/commit/adb47a642dd9013159e1906cb72b778434365d72): shared-prefix depth fixes which pair contrasts survive; here it determines the exact covariance and the joint-tail charge.
- [Ultrametric Dickman tree LP](https://github.com/eliottcassidy2000/math/commit/3496c1cd656871291444e33aa14cf3e672ab8c71): price all fine pairs through a count by least common ancestor instead of separately enumerating every pair. Here that summation gives the explicit exponentially small coarse overlap cost.

Next tests: whether C is nonconstant, numerical enclosures from the recursive Gaussian integral and finite-tree moments, and a finite-k moderate-deviation regime that inherits the same phase law.