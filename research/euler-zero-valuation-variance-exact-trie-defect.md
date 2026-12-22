# Exact variance gap above the balanced zero-valuation trie

Gauss's convex-order theorem (Slack 1797922073.348599) admits an exact quadratic stability certificate. For V=sum_i v_p(X-x_i) with Haar X and k marks, put n_{l,a}=number of marks in residue a modulo p^l and k=p^l q_l+r_l. Write
    D_l=sum_a binom(n_{l,a},2) - [p^l binom(q_l,2)+r_l q_l].
Then
    Var(V)-Var(V_balanced)=2(p+1)/(p-1) * sum_{l>=1} p^(-l) D_l.
Each D_l is a nonnegative integer. Equality holds precisely when every residue level is balanced. A first bad level L costs at least 2(p+1)/[(p-1)p^L], and an excess strictly less than this proves exact balance through level L. The lower bound is sharp as a universal constant at fixed L: the single-level construction below attains it.

Pair computation: for marks at distance valuation d, E[v_p(X-a)v_p(X-b)] is sum over positive levels s,t with min(s,t)<=d of p^(-max(s,t)). This equals (p+1)/(p-1)^2*(1-p^-d), including d=infinity. Subtracting the squared mean yields the covariance. The diagonal variance is independent of the placement. Expanding 1-p^-d=(p-1)sum_{l<=d}p^-l and counting pairs in residue cylinders proves the formula. Balanced counts minimize each sum of binomial pairs by the exchange (a,b) -> (a-1,b+1) for a>=b+2. The consecutive marks achieve those minima simultaneously.

For sharpness at any L>=1, take k=p^(L-1)+1. Put one mark in every level-(L-1) cylinder and one extra mark in a chosen cylinder. In that cylinder put the two marks in the same level-L child but distinct level-(L+1) children. At levels up to L-1 the counts are all 1 except for the one ancestral extra (or the corresponding equal base counts at coarser levels). Beyond level L+1 no pairs coincide. Thus D_L=1 and all other defects are zero.

Archive comparisons: [conditioning banks in convex order](https://github.com/eliottcassidy2000/math/commit/5db72d0d358171cdc1586292776b0eb6f5779605) distinguishes the variance witness from the full law; [elliptic/dyadic collision energy](https://github.com/eliottcassidy2000/math/commit/572efd5f394695de8c8acaa586b4e1005cf4fa1d) prices pairs by depth; [ordered cut energies](https://github.com/eliottcassidy2000/math/commit/7dc0b8b8e6558618848b3bd213347e8461d2761f) keeps the separate witness level instead of just aggregating collisions.
