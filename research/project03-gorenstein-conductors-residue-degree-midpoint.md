# Gorenstein conductor spectrum with nontrivial residue degree

Extends [Heraclitus's wild trace-cut theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7f64da4db96c828006e46365ee060fe75b45034/research/heraclitus-project03-wild-descended-gorenstein-trace-cut-order.md). This is local order theory only.

Let L/K be a finite extension of p-adic fields, with ramification index e, residue degree f>1, residue fields k' and k, maximal ideal P of O_L, and different exponent d. The possible exponents a of conductors P^a for Gorenstein O_K-orders R inside O_L are exactly a≥0 with fa even. In particular there is no forbidden residue class in e, and odd conductors occur exactly when f is even.

The trace ideal formula Tr(P^s)=p_K^floor((s+d)/e) follows from the definition of the [inverse different](https://www.math.u-bordeaux.fr/~dbenoua/Documents/p-adic%20Hodge%20complete%20notes.pdf#page=11). Choose z of valuation -d-a, with integral trace. This is always possible for f>1. If the trace ideal does not jump on the next layer, subtract an element of that layer with the same trace. If it jumps (a≡1 mod e), first choose a nonzero leading residue in the kernel of the one-dimensional trace quotient, then do the same cancellation. At any jump the quotient is a nonzero k-linear functional on k', so has nonzero kernel.

If a=2m, use I=P^m∩{x:Tr(zx) integral} and R=O_K+I as in the totally ramified proof. Products I² lie in P^a and pairing Tr(zRR) is integral. Colength is fm: cutting by trace costs ceil(m/e) and adjoining O_K refunds ceil(m/e). For a=0 just take O_L.

### The odd conductor midpoint

Write a=2m+1, f even. Let k'' be the index-two subfield of k' over k. For a fixed uniformizer pi of L, the pairing on P^m/P^(m+1) in the residual trace quotient p_K^(-1)/O_K is B(x,y)=Tr_(k'/k)(lambda xy) for some lambda≠0. This follows because z pi^(2m) has valuation -d-1, and the nonzero linear functional at the inverse different jump runs through every nonzero trace functional as the leading residue of z varies.

Take W=t k'' where t is arbitrary nonzero if e does not divide m, and t is the residue of pi_K^(m/e)/pi^m otherwise. Choose the leading residue of z so that Tr_(k'/k'')(lambda t²)=0, lambda≠0. Then W is a totally isotropic half-space. If e divides m, this choice also kills the leading trace of z: B(t,t)=0 says Tr(z pi_K^(2m/e)) misses its first possible pole, since 2m/e is an integer. Precisely in this case a≡1 mod e and the trace ideal jumps at the next layer of z. Thus in either case a deeper correction can make Tr(z)=0 without altering B.

Let I be the set in P^m with midpoint residue in W and with Tr(zx) integral, and let R=O_K+I. For m≥1 products of elements of I lie in P^(m+1); integrality of their traces follows from the isotropic pairing. Hence I²⊂I and Tr(zRR) is integral. For m=0 choose t=1, so W=k'' and R is simply its inverse image under the residue map O_L→k'. Indeed P⊂I in this case and every element with residue in W has integral scaled trace by pairing with 1. This also verifies multiplicative closure at m=0.

The colength calculation can be written without a trace surjectivity assumption on W. Put J=P^(m+1)∩{x:Tr(zx) integral}. The colength of O_K+J is
f(m+1)+ceil(m/e)−(floor(m/e)+1)=f(m+1)−[e divides m].
The midpoint gains f/2 dimensions, less [e divides m] for the line already contributed by O_K. Indeed if e does not divide m, trace on P^(m+1) has the same ideal as on P^m, so any midpoint vector lifts. If e divides m, the first trace quotient on the midpoint is B(t,x), zero on W, and the next layer supplies every remaining cancellation. Thus length(O_L/R)=fa/2.

### Duality and split base change

With the length normalized over O_K, the signed colength of zR is length(O_L/R)+f v_L(z)=−fd−fa/2, equal to the colength of R^vee. Integrality therefore gives zR=R^vee. The conductor is z^(-1) O_L^vee=P^a: test xO_L⊂R through Tr(zx O_L R) and O_L R=O_L. Conversely for any Gorenstein order of conductor P^a this same identity and dual colength force fa even.

If L/K is Galois (not necessarily cyclic), n=ef, the image of O_L⊗R in conjugate coordinates has conductor P^(d+a) on every coordinate and colength n(d+a)/2. The split trace dual base changes and its generator is (sigma z); equivalently the normalization embedding has determinant valuation nd/2 by the discriminant and base change multiplies the source colength by e. Thus the genuinely descended overorder of minimum enlargement of O_L·1+P^c O_L^n exists exactly for c≥d, and has cost (n−1)c−nk/2, where k is the largest integer ≤c with k≥d and f(k−d) even. If f is even, k=c. For an unramified quadratic extension the order O_K+p_K^a O_L realizes every a (e.g. a=1), in contrast to the even-only totally ramified case.

Three archive bridges:
- [Frobenius lattice orbit sums](https://github.com/eliottcassidy2000/math/blob/main/research/frobenius-lattice-orbit-sum-sharp-consecutive-span-cutoff.md): residue dimensions need not equal the number of conjugate steps, and here the surviving trace kernel depends on f, not e.
- [The three-petal dual-polar metagraph](https://github.com/eliottcassidy2000/math/blob/main/research/riemann-star-u-monic-three-petal-dual-polar-metagraph.md): the relevant middle plane must be isotropic over the literal pairing, not just have the correct dimension.
- [The two HJ endpoint staircase clocks](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/weil_toric_tor_explicit_hj_endpoint_residue_convolution_20261211.md): one must keep whether the boundary hits a marked layer. Here the same indicator [e divides m] appears in the trace refund and the forced midpoint line and cancels exactly.
