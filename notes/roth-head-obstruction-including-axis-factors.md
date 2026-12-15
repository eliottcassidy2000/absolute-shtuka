# Even axis factors do not rescue the Roth head sector

The [common head-sector obstruction at the actual margins](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5492204f9fa6ea4d77a49ff33eb178a6d5250eb6/notes/roth-common-head-sector-is-blind-at-source-budgets.md) and the independent [actual-margin proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5db06fef34ba805ae8f9e0d86962d2f5f70446d5/research/roth-head-sector-nonvanishing-obstruction-actual-margins.md) assumed that both end coefficients of the binary form survive. That covers the irreducible-form Roth application, but the [intermediate source theorem](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M21204.lean#L14-L21) allows homogeneous forms only assumed squarefree. An end coefficient can vanish. The actual **point weights** from [M07083](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L120-L155) repair this apparent gap. The ordinary common head recursion still has zero evaluation over the rationals on the full input range of that step.

Write the integral homogeneous form as F=X^aY^bG with G not divisible by either axis. For the positive integer source point (x,y,F(x,y)), assume F(x,y)≠0 and put λ=log(min(x,y))/J>0. Because G(x,y) is a nonzero **integer**, it has absolute value at least one. Consequently

    τ_Z = log|F(x,y)|/J ≥ aτ_X+bτ_Y ≥ (a+b)λ.

Now take any graph grade D (X,Y grade one, Z grade deg F) in an ordinary polynomial of weight at most γ. Let c be its least Z exponent, so the graph image of that grade is F^c R with R homogeneous of degree D−c deg F. A term with Z exponent c has X,Y exponent sum exactly deg R; it therefore costs at least λ deg R + cτ_Z. For nonzero R, the sum of its two axis valuations is at most its homogeneous degree. Therefore every nonzero grade image Q obeys

    γ ≥ λ·deg R+cτ_Z
      ≥ λ( ord_X R + ord_Y R + c(a+b) )
       = λ( ord_X Q + ord_Y Q ).

This proves the needed weight lower bound *even when the cheap graph variable carries an axis factor*: the source's height of its evaluated value already pays for those factors. No squarefreeness is needed in this argument. It also works over any residue field where the reduced G retains both endpoints; an axis multiplicity may increase at a bad prime and is not bounded there by the same integral height argument.

Apply the inequality to the original two stages. Stage one lies below Kλ and requires Y^K after graph substitution, so it has zero graph image. Stage two therefore requires X^(3h)Y^(3h) and lies at or below 5hλ, strictly less than 6hλ. It too vanishes identically on the graph. This includes the integral kernel of the common matrix regardless of coefficient heights. It does not exclude head-shaped outputs generated using higher Witt relations, or compute the first higher-coordinate sector that supplies nonvanishing.

The distinction from the fixed-grid [mixed Newton code test](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md) is that here actual point heights put a lower bound on the weights before any change of chart. An abstract chart that makes Z cheaper independently can indeed violate the inequality; the source does not have that freedom.
