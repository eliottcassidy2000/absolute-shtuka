# Sharp physical heights for the geometric quartet with one wrong report

Use the [geometric-quartet recovery criteria](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90e9ce0c78b3adf6b3024841845aea39c0546eab/sources/project03-geometric-four-root-two-extra-bit-noise-frontier.md) and the [exact adaptive read counts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92dc76ca93cdf5a70cc152abbc83e92277ef52c5/sources/project03-geometric-quartet-exact-feedback-one-error-frontier.md). Here the height of a strategy is the largest nonnegative time it ever queries. A strategy may access earlier times after seeing later reads.

With one wrong report and no erasures, the sharp height is **11, 7, 5** at zero, one, and at least two extra precision bits, respectively. These heights are attained simultaneously with the sharp adaptive read counts **9, 7, 6**. At clean precision and h flagged erasures, the sharp height is **4h+11**, still attainable in the optimal **9+h** adaptive reads. This does not impose strict chronological access.

## Lower bound: the full finite horizon is itself a fixed bank

If a strategy can use only times {0,…,H}, feed it a preassigned noisy report on that full set. Its adaptive transcript is determined by that report. Thus if the full H+1 rows fail the fixed fault condition, no adaptive strategy at that height can work. The cited fixed thresholds give H≥11,7,5 at the three stated regimes with no erasures, and H≥4h+11 at clean precision with h erasures. For the higher-bit endpoint the four-row kernel still implies the fixed minimum is at least six for one error, regardless of how many extra bits are available.

## Clean strategy with heterogeneity, including erasures

Read each of the four mod-4 time classes until it has supplied two unflagged responses. Among candidate integral coefficient vectors compatible with at most one wrong response, stop if all requested targets agree. Otherwise two differing targets cannot have agreeing values at **any** read in at least one mod-4 class. For if there is agreement in each class, select one agreeing read per class and use the clean criterion. As each class has two unflagged responses, differing targets must each attribute one error, on different reads in the same class. As before, every other candidate must attribute its error to that same class, or it would agree in target with both. Make one more successful query in this class. It is truthful, and separates all remaining target disagreements, since agreement there would supply a fourth common class. This argument does not assume literal equality among the different physical reports within one class.

Each class needs at most three successful times and at most h erased ones. There are h+3 available times per class inside {0,…,4h+11}, so choose any fresh time of the relevant class. This takes at most 9+h reads, and respects the sharp height.

## Extra bits without erasures

At one extra bit query times 0,…,5. The three-per-parity strategy in the cited adaptive proof asks for a fourth mod-8 class in the troubled parity, if needed. Take time 6 or 7 according to that parity. At two or more extra bits, the fixed six-time bank 0,…,5 already has distance three. Thus both endpoint comparisons are explicit within the cited heights. Extra-bit mixed faults with h>0 are not covered by the sharp-height conclusion here.

The physical height argument separates a read-count certificate from the existence of short, distinct representatives. It is about the specific geometric-root model rather than the Lean theorem.

## The same sharp heights are possible in chronological order

At clean precision sweep times upward, querying a class only while it has fewer than two successes. If h_0 erasures have occurred by the end of this stage, the stage finishes no later than the end of cycle h_0+1 (cycles start at 0). In any class, an unresolved second success could only take longer by consuming more than h_0 erasures. Once the transcript names its single undecided class, the first next time of that class is at latest in cycle h_0+2; every later erased retry adds one four-time cycle. Thus the chronological strategy still ends by cycle h+2, at latest time 4h+11. The zero-erasure extra-bit strategies are already chronological.
