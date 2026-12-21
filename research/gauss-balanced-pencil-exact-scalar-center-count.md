# Count the scalar centers at the balanced pencil boundary

[Euclid's balanced chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f061ccd821933603d5bfb3e49de65fbbde790e18/research/euclid-wild-pencil-balanced-scalar-ambiguity.md) reduces scalar-center shifts to $c(D-cI)=0$ over $R=\mathbb Z/p^h$. This gives a closed formula for **all** shifts, without diagonalizing $D$. Choose any diagonal entry $a$ of $D$, and put
$$d=\min(h,v_p(a)),\qquad t=\min_{\text{entries}}\bigl(h,v_p((D-aI)_{ij})\bigr).$$
With $q=\max(\lceil h/2\rceil,h-d,h-t)$, the valid centers, as shifts from the given center, are the union
$$
p^qR
\quad\cup\quad
\begin{cases}
a+p^{h-d}R,& 2d<h\ \text{and}\ t\ge h-d,\\
\varnothing,&\text{otherwise}.
\end{cases}
$$
The two sets are disjoint when both occur. There are exactly $p^{h-q}$ centers, plus $p^d$ if the second branch occurs. This remains valid for nondiagonal and nonsemisimple residual blocks.

For proof, write $s=v_p(c)<h$ for a nonzero shift. Because annihilation by $c$ is reduction modulo $p^{h-s}$, the equation asks for $D=cI$ modulo $p^{h-s}$. Equivalently $t\ge h-s$ and $c\equiv a\bmod p^{h-s}$. If $2s<h$, matching a nonzero leading digit forces $s=d$, and gives precisely the separated residue ball in the formula. If $2s\ge h$, then $c$ is zero modulo $p^{h-s}$, and the two conditions are just $d,t\ge h-s$. This gives the ball at zero, including the zero shift. The proof is invariant under changing the chosen diagonal entry even though the parameters in the formula are read from it.

For $D=0$ the count is $p^{\lfloor h/2\rfloor}$, recovering the nilpotent example. For $D=aI$ with $2v_p(a)<h$, there are two balls of equal size $p^{v_p(a)}$, one around each residual eigenvalue. But at fixed a, lowering the nonscalar depth t just below $h-d$ can eliminate the *whole* second ball. This differs from a delayed numerical invariant: at dimension 2k the same matrix genuinely admits the two charts. Adding the extra untouched direction removes this ambiguity for split updates, and the [nonsplit ideal calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4e8fc03fcbc9bc9fcf091943f2ab77d6ba3df1b/research/gauss-wild-pencil-nonsplit-perturbation-exact-smith-visibility.md) quantifies what may still be ambiguous to an observer.
