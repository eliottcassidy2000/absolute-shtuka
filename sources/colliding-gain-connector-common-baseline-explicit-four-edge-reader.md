# Read the defect, not the full terminal count

The [literal CRT connector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9bc6e9ec051bc38cfee5df957f0fe5dcc0df7c32/sources/colliding-gain-crt-connectors-and-literal-residue-stock.md) chooses each connector path modulus above the largest possible terminal count. If the bulk profile value is known, only the *defect modulo that path modulus* needs decoding. This can reduce edge cost while remaining in the same private-residue stock.

Take a theta source with path lengths \(1,2,3\), gain \(g_1\) and two possible gains \(\{g_2,h_2\}\), \(\{g_3,h_3\}\) for the length-two and length-three paths, respectively, with all five names distinct, and pinned first terminal. Write \(b=p-1,\ a=p-2\). By the [path profile law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a669032e0c3b720f1eb596f1558de8445db564f4/sources/colliding-gain-theta-exact-terminal-profile.md), the baseline is \(B=a(b^2-b+1)\). The entry at \(g_1\) is known zero, and the other two entries are in the two-point sets
\[
 F(g_2)\in\{B,B+(b^2-b+1)\},\qquad F(g_3)\in\{B,B-a\}.
\]
These are actual independently varying defects: a baseline reading at \(g_i\) places the corresponding defect at its supplied alternate name \(h_i\). The two recovered bits therefore determine the entire profile, with four possible literal source charts.

Attach one length-two path at \(g_2\) and one length-three path at \(g_3\), and none at the known-zero coordinate. Their moduli are \(a\) and \(b^2-b+1\), coprime because the second is 1 modulo \(a\). The two distinguishable residues at \(g_2\) differ by 1 modulo \(a\), and the two at \(g_3\) differ by \(-a\) modulo \(b^2-b+1\), which is nonzero. Thus already **five connector edges** read the two independently unknown defects from one count. The connector works even if the bulk value is treated as unknown in *total mass* once its common entry \(B\) is fixed for these candidates: the unprobed sum is recovered after subtraction as in the original construction.

Over \(p=13\), the six theta edges and five connector edges use exactly the eleven available private residue slots \(p-2\) at precision two. This certifies a same-prime short connector **for the stated two-defect codebook**, not injectivity on all independent entries in a large box. It specializes the rule: the single count need only distinguish residues of values the source can actually take; it need not encode all nonnegative integers up to its maximum.

Use, for example, names (1,2,4,3,5) in the order (g1,g2,h2,g3,h3) at p=13. Nonzero edge gains are possible for every selected path total. Together with the eleven private residue slots this gives four literal input charts and one common connector. No global height estimate follows.
