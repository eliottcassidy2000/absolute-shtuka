# Exact floor amplitude for prescribed positive face circulations

The [planar floor construction](https://github.com/eliottcassidy2000/math/blob/6945f93b82780cafa24b905e94d8c6e74bdefcf4/research/hadamard-planar-masked-floors-robust-face-circulation.md) uses a dual spanning tree to realize positive face circulations with polynomially bounded weights. The **minimum possible maximum absolute weight** for any prescribed nonnegative integral face circulations $c_f$ is exactly
$$
\left\lceil\max_{\varnothing\ne S\subseteq F_{\rm bounded}}
\frac{\sum_{f\in S}c_f}{|\partial S|}\right\rceil.
$$
Here $\partial S$ is the set of dual edges leaving $S$, counted with multiplicity. Dual loops never contribute. This is optimal for the specified circulations; it need not be optimal among every possible scheme for breaking matching ties.

Orient each primal edge once. A signed weight is equivalently a signed flow on the crossing dual edge, oriented so its divergence reads the specified face circulation. Route every bounded face's supply $c_f$ to the exterior face. With maximum absolute weight $C$, the sum of supplies in $S$ is at most $C|\partial S|$, proving necessity. Conversely add a super-source providing $c_f$ to each bounded face; replace every dual edge by two directed capacity-$C$ arcs. Every cut separating the source from the exterior has enough capacity exactly if the displayed cut inequalities hold. Integral max flow supplies a routing; taking net flow across the two directions gives the primal weights. This also describes a finite polynomial-time construction.

For an $a$-by-$b$ square face grid, every set of $s$ faces occupies at least $s/a$ rows and $s/b$ columns (take $a$ as row width). Each occupied row and column supplies two boundary edges, so $|\partial S|\ge2s(1/a+1/b)$. The whole rectangle attains equality. For constant face circulation $c$, the exact amplitude is therefore
$$
\left\lceil\frac{c\,ab}{2(a+b)}\right\rceil.
$$
With perturbation budget $h$ per edge, the linked safe choice is $c=4h+1$. A square $a=b=L$ thus needs only $\lceil(4h+1)L/4\rceil$ signed amplitude for this same prescribed circulation, rather than accumulating every face along one coordinate. To turn these signed tie-break weights into nonnegative floors, shift every allowed edge by the same constant; comparisons between matchings on the same named support are invariant under that shift. This is a planar finite matching result.
