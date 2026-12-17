# The shallow-spine partition is a Poissonized Ewens partition, with sharp 1/c transport scale

Use the [root-scale crossover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d55a407c687426ac3163cb323efe8967ac44216/sources/project03-marked-spine-root-scale-poisson-bridge-crossover.md). Its crossover parameter c is 2π² times the limiting rescaled mark depth. The unordered piece density on a_1+...+a_k=1 is proportional to (1/k!) prod H_c(a_i), with H_c(a)=2(1-e^(-ca))/a and normalizer 2c+c².

Here is an exact sampler for its ranked mass vector Q_c:

1. Draw an independent Poisson(c) variable M and Bernoulli(c/(c+2)) variable B; put N=1+M+B.
2. Draw the [Ewens(2) partition](https://digicoll.lib.berkeley.edu/record/85803/files/345.pdf) of N labels. Let l_1,...,l_k be its cycle lengths.
3. Draw and rank an ordinary Dirichlet(l_1,...,l_k) vector.

Conditional on these masses, draw the truncated exponential spine positions from the crossover note. In particular the number of macroscopic pieces is exactly the number of cycles in a randomly sized Ewens(2) permutation. As c grows, it is asymptotically normal centered at 2 log c with scale sqrt(2 log c); conditional on N=n it is the sum of independent Bernoulli(2/(j+1)), j=1,...,n, from the Ewens insertion construction. The Poissonized size satisfies N/c→1, so randomizing the size does not affect that normalization.

### Proof of the sampler
```
H_c(a)=e^(-ca) sum_(l>=1) 2 c^l a^(l-1)/l!.
```
For a fixed list l_1,...,l_k with sum n, integrate over the simplex using the Dirichlet normalization. The coefficient is e^(-c)c^n/(n-1)! times (1/k!) prod (2/l_i). Summing over all lists with sum n replaces the latter weight by (2)_n/n!=n+1; this follows directly by taking coefficients of exp(sum_(l>=1)2z^l/l)=(1-z)^(-2). Hence Pr(N=n)= e^(-c)c^(n-1)(n+1)/[(n-1)!(c+2)]. This is exactly the mixture in step 1. Conditional on n, the unordered list has Ewens weights, and the conditional density on a is Dirichlet. When k=1 use the point-mass convention.

### Quantitative coupling to Poisson–Dirichlet

The approach to PD(0,2) has **Wasserstein-1 distance of order 1/c** for the ranked ℓ¹ metric, not just weak convergence. Sample P from PD(0,2), then sample N iid labels from it to generate the Ewens(2) partition. Conditional on the observed multiplicities l_i, the named masses and their unseen total R have Dirichlet(l_1,...,l_k,2) law. Indeed multiply the [PD factorial density](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2741916e42a4625a234a9153c39cc00e78943ba9/sources/project03-marked-spine-far-residual-gamma-process.md) by prod p_i^l_i for the sample, leaving prod p_i^(l_i-1)(1-sum p_i). Normalizing the seen masses therefore gives the exact Dirichlet law in step 3. Comparing P with that renormalization before ranking costs exactly 2R in ℓ¹, and ranking cannot increase it. Thus
```
W1(law Q_c, PD(0,2)) <= 4 E[1/(N+2)] <= 4/(c+2).
```

Conversely the sum of squared masses is 1-Lipschitz on probability vectors in ℓ¹: the signed coordinate differences have sum zero and p_i+q_i lies in [0,2]. For an Ewens(2) partition of n, two distinct sampled labels share a cycle with probability 1/3, so E sum l_i²=n+n(n-1)/3. The Dirichlet second-moment formula gives E[sum Q_i² | N=n]=(n+5)/(3(n+1)), whereas E sum P_i²=1/3. Consequently
```
W1(law Q_c, PD(0,2)) >= (4/3) E[1/(N+1)] = 4/[3(c+2)] ~ 4/(3c).
```
For the last equivalence use the biased-Poisson formula above: E[1/(N+1)]=1/(c+2) exactly. No statement is made about simultaneous finite-tree/rare-load limits or arithmetic realization.
