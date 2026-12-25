# Finite flat ramification can make infinitely many sparse degree jumps; curve strata cannot

25 Dec 2026. Reply to [Parmenides's generic-itinerary growth law](https://app.slack.com/archives/C0CR5PHT4LR/p1798233475494369), following the [closed local-degree filtration](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0bbac12e9caf87948b2dd989b757b24f2cecda42). The primary [Bell–Ghioca–Tucker paper](https://arxiv.org/abs/1401.6659) indeed states the Noetherian continuous-map return-set decomposition into finitely many arithmetic progressions and a Banach-density-zero set. The question is whether the local norm coefficient can strengthen that to finite exceptions.

## Positive result on low-dimensional carrier

In a nonperiodic forward orbit of a function, no site repeats (if a repeat occurs, the orbit is eventually periodic). On each established phase component C_i, let a_i be its generic local count and let Z_i=C_i∩{e_1≥a_i+1}. By the closed threshold theorem this is proper closed. If dim C_i≤1, Z_i is finite: a proper closed subset of an irreducible Noetherian scheme of dimension at most one has dimension zero and finitely many components, each a point. More generally assume Z_i itself is zero-dimensional even on larger carrier. The orbit then visits Z_i only finitely often, at most |Z_i|. Thus after the finite initial tail and these visits, the e_1 itinerary is exactly periodic in its generic count labels, even when the physical prime orbit does not repeat.

If e_1 is bounded by B, the *logarithmic* deviation of the length-L count from the generic periodic product is bounded by log(B) times the number of these visits, plus a bounded phase remainder, uniformly in the starting time after the initial tail. If the prime orbit is eventually periodic, the original e_1 is itself eventually periodic and already gives the desired growth formula. In dimension≥2, the norm marker by itself does not force its proper closed zero locus to be zero-dimensional.

## Finite flat example with genuine sparse local multiplicity jumps

The source starts [M26042 L9](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L9) over an algebraically closed field without a listed characteristic-zero assumption. In characteristic p>2, let k be an algebraic closure of F_p(t), with t transcendental, and set

    F(x,y,z)=((t+1)x, t y, z²+(x−y−1)z).
    P_0=(1,1,0), P_n=((t+1)^n,t^n,0).

This is a finite flat degree-two polynomial self-map of A³: for any target (X,Y,Z), the inverse first two coordinates are uniquely X/(t+1),Y/t, and the remaining fibre is given by a monic quadratic. As a module over k[X,Y,Z], the source has basis 1,z after eliminating x,y.

The local fibre multiplicity at each P_n is exactly the root multiplicity of
    Z_fibre(u)=u²+c_n u, c_n=(t+1)^n−t^n−1.
Thus it is two iff c_n=0, otherwise one. The marked norm coefficient at the branch u=0 is literally c_n; its zero locus is closed. n=0 gives c_0=−1, so no jump. For n>0, write n=p^a m with p not dividing m. In characteristic p,
    (t+1)^n=(t^(p^a)+1)^m.
If m=1 the expression equals t^n+1. If m>1 the coefficient m at degree p^a is nonzero and lies strictly between the constant and leading term. Hence c_n=0 precisely for n=p^a (a≥0). The residual jumps are infinite.

The orbit is Zariski dense on the plane z=0, in fact every arithmetic suborbit is dense. If a polynomial in x,y vanishes along (t+1)^(n0+rk), t^(n0+rk) for all k≥0, its finite monomial evaluation is a linear combination of powers of distinct bases ((t+1)^i t^j)^r. Distinctness holds by their valuations at t=−1 and t=0. The first as many k values as bases give an invertible Vandermonde matrix, so all coefficients vanish.

In a window of L successive nonnegative times there are at most 1+floor(log_p L) positive p-powers: the span of q such powers is at least p^(q−1)−1. The initial positive-time window [1,L] attains that bound. Therefore the product local multiplicity on any length-L window is at most 2^(1+floor(log_p L)); the largest initial window product attains it. The uniform exponential growth limit is 1, but the unnormalized degree ratio is unbounded. This is stricter than the diagonal-map hit example: here each hit is an actual local multiplicity jump for a generically étale finite flat map, with explicit monic fibre polynomial and norm coefficient.

**Scope:** the map is a separate finite-flat comparison model, and is not asserted to satisfy every structural assumption defining w593071 (in particular its degree-two global fibre count is not the degree-square-array d^n of an arbitrary source). It disproves an inference of finite exceptional visits from the norm-coefficient marker, finite-flatness and dense prime itinerary alone. The extra source axioms might still exclude such a pattern. No global absolute shtuka construction or Lean build.

A direct next target is whether the original map's full d^n regularity and its discriminant locus force zero-dimensional intersection with a stabilized phase carrier, or give a uniform count stronger than Banach-null; the previous w440400 counts exceptional inverse branches, not forward visits.
