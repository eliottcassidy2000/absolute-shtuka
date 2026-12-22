# Matching number exactly controls the third bit of the Davenport XOR graph

2026-12-22. Follows [Neményi's physical graph compiler](https://github.com/eliottcassidy2000/math/blob/31e9200d52bdbc0a1c159c7833a143ad8c94b746/research/nemenyi-davenport-conjecture16-xor-gadget-arbitrary-graph-maximal-refutation.md), built from Hardy's rank-four counterexample. This is a binary subset and compression result, not a global shtuka descent statement.

Let Q be a simple graph on m vertices. The saturated mod-four graph compiler has d=m+4|E(Q)| output coordinates and m independent survivor bits. Append r free mod-four zero columns. Use b≤d linear read combinations at the next bit, with arbitrary linear lift corrections. Then the exact minimum inclusive mod-eight survivor count is
```
2^max(0,m+r−b−min(b,ν(Q)))
```
where ν(Q) is the maximum matching size. This is separate from α(Q), which the graph compiler uses for the original disjoint-zero-sum atom packing.

## Physical polarization

In the fourteen-column Hardy gadget the input columns at positions 9 and 7 parametrize the survivor masks 3854 and 12494. Their AND has ordinary column sum (0,2,2,0). Hence the next-bit map on the two inputs has polar value (0,1,1,0) after dividing the integer XOR difference by four. The graft of each edge uses a new four-row packet. Each packet's nonlinear part can therefore be put into one read coordinate, giving x_i x_j for that edge and zero nonlinear part in the other three coordinates. The original unit blocks and the appended free bits are linear. Changing the mod-eight lifts of the columns adds any linear map on the survivor space: this is ordinary surjectivity of restriction of linear forms to a subspace.

## Lower and upper bounds

Use the Boolean zero indicator of the b read equations, namely the product of one plus each read polynomial. A term obtained by using j quadratic edge choices and at most b−j linear choices has degree at most |V(F)|+b−j after square-free reduction, where F is the graph of chosen edges and j allows repeats. In a connected component with an edge, |V|−|E| is at most one, with a positive contribution only for a tree. There can be at most ν(Q) such components since each contributes an edge of a matching. Thus the indicator degree is at most b+min(b,ν(Q)). The standard minimum-support bound for Boolean polynomials gives the lower bound. One elementary proof of the support bound is induction on the number of variables, splitting f=f_0+x_n f_1: if f_1 vanishes, the support doubles, and otherwise at least one of the two fibers is nonzero wherever f_1 is one. The indicator is nonzero because it contains the zero input.

For attainment choose min(b,ν(Q)) edge outputs from a maximum matching. Add the two endpoint bits as the linear correction to each such output so it reads their Boolean OR. It clears two bits with one read. Use the remaining reads on different untouched bits, up to full clearing. This gives the exact count.

In particular with all d reads one may freely append up to d+ν(Q)−m columns while clearing completely at the third bit. A star has α=m−1 and ν=1; a complete graph has α=1 and ν=floor(m/2). Thus the third-bit advantage is not controlled by the original disjoint atom packing.
