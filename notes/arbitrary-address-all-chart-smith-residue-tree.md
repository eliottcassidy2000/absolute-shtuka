# The entire all-chart Smith obstruction is a residue-tree invariant

Let \(A\) be a finite set of distinct sites in a DVR \(R\) with uniformizer \(\pi\), and let \(L_t\) consist of the reports admitting an integral interpolant on every \(t\)-site chart. For arbitrary spacings, the full \(L_t/L_{|A|}\), not just its first layer or largest exponent, is determined by the marked edge valuations.

Put \(r=t-1\). The following recursion returns the \(n\) Smith exponents, including zeros:

1. A singleton returns \([0]\).
2. Partition \(A\) by residue modulo \(\pi\). For each cluster \(C\), choose a representative \(a_C\) and recurse on \((C-a_C)/\pi\).
3. To element \(j\) of the child's sorted list, starting with \(j=0\), add \(\max(0,j-r)\). Merge the resulting lists and sort.

In step 2 a single cluster still gets rescaled. Termination follows from the strict decrease of pair valuation depth inside any nonsingleton child. This merges the [equidistant staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/34cf95ac6a931394d96a5fe8969ea36291da5720/notes/multi-puncture-interpolation-residue-clusters.md), the [arithmetic progression formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48384881823c7b19bf4ac7599fbf25ec8a942cad/notes/equispaced-all-charts-smith-falling-factorial.md), and the [nonuniform two-puncture result](https://github.com/eliottcassidy2000/math/blob/5890d3ab27c3e5bf2f6c6a098dde2d8d046407d3/research/hardy-shtuka-two-mark-punctures-exact-obstruction.md). The machinery is the finite chart version of [Bhargava’s \(r\)-removed \(P\)-orderings](https://doi.org/10.1090/S0894-0347-09-00638-9); see also the [ultrametric greedoid framework](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v31i4p40/pdf/). Here is a direct proof using only distinct sites and the actual interpolation criterion.

## 1. Pick a greedy Newton order

After \(b_0,\ldots,b_{k-1}\), give an unused site \(x\) the score equal to the sum of its \((k-r)_+\) **smallest** incident valuations to those chosen sites. Choose a site minimizing the score, and call the chosen score \(e_k\). A tie can be broken arbitrarily. The score list is nondecreasing because adding one chosen site increases the number of terms summed by one once \(k\ge r\), and all valuations are nonnegative.

Set \(N_k(X)=\prod_{i<k}(X-b_i)\). We prove that \(N_k/\pi^{e_k}\) passes all \(t\)-charts. This is the key sufficiency assertion. It implies that the \(t\)-chart lattice is exactly
\[
 \bigoplus_{k=0}^{n-1} \pi^{-e_k}R\,N_k .
\]
Indeed, subtract already-verified lower Newton terms from a report polynomial. The residual vanishes at the \(k\) earlier sites and has value \(c_kN_k(b_k)\) at \(b_k\), where \(c_k\) is its coefficient on \(N_k\). Test a chart containing \(b_k\) and the \(\min(k,r)\) earlier sites whose distances have the **largest** valuations. Its leading divided difference is \(c_k\) times the product of the remaining distances and hence has valuation \(v(c_k)+e_k\). If the chart is smaller than \(t\), extend it and restrict back. Induction gives necessity on all coefficients. The global integral polynomials of degree \(<n\) are exactly \(\bigoplus_k RN_k\) by monicity, so the quotient has the stated Smith exponents.

## 2. Why the greedy basis passes all charts

Proceed by induction on maximum pair valuation. Split by the first residue digit. At an unused site in a cluster, earlier marks outside that cluster contribute only zero scores. The sum of \((k-r)_+\) smallest valuations consequently reduces to taking the sum of the \((j-r)_+\) smallest internal valuations, where \(j\) is the number already chosen in that cluster. Removing the common factor \(\pi\) in the distances decreases this sum by \((j-r)_+\), the same amount for each candidate in the cluster. Thus the order within each cluster is exactly a greedy order from its rescaled child; interleaving the clusters merges the shifted child score lists. They are all nondecreasing.

Fix \(N_k/\pi^{e_k}\) and a cluster \(C\) not already exhausted. The internal portion of \(N_k\) is its first \(j\)-site Newton polynomial. Let \(e'_j\) be the child's next score. After writing \(X=a_C+\pi Y\), the internal portion divided by \(\pi^{e'_j+(j-r)_+}\) is the child's \(j\)-th validated rational Newton polynomial multiplied by \(\pi^{\min(j,r)}\). For a chart of up to \(t\) sites, the order-\(i\) divided difference in the \(X\) coordinate divides the \(Y\) divided difference by \(\pi^i\). For \(i\le\min(j,r)\) the explicit factor pays this in full; for \(i>j\) the polynomial has degree too small and the difference vanishes. Thus the scaled internal portion passes the within-cluster tests. The global greedy score \(e_k\) is no larger than this cluster's shifted score; multiplying by the remaining nonnegative power of \(\pi\) and by the integral Newton factors outside the cluster preserves those tests. On an exhausted cluster the report is identically zero. Finally CRT across unit-separated clusters glues the integral remainders on each \(t\)-chart. This proves sufficiency and the basis theorem simultaneously. The induction starts at singleton charts or all unit-separated sites, where the same CRT gives exponents all zero.

## Consequences and replay

At a fixed prime one initial chart and one named chart for each later Newton pivot suffice to check all charts, as in the necessity step. This is \(n-t+1\) charts (not claimed minimal). No higher digits of the roots beyond their valuation tree enter the Smith list once the whole bank of \(t\)-site charts is imposed. This does *not* hold for arbitrary sparse banks such as the earlier two- and three-chart gluing examples. For the worst multiplier see also the independent [largest-exponent formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb0fc2152516817f7c72e1bad845eb5a6a5ebb70/notes/k-local-interpolation-sharp-gluing-loss.md).

For example, over \(\mathbb Z_3\), on \((0,1,9,27,81,6,12)\) all triple charts leave exactly exponents \((1,2,4)\) after ignoring zeros. The deeper branching is neither equidistant, an arithmetic progression, nor a nested one-outlier chain.

```js
function smithTree(A,p,t){
 if(A.length<=1)return A.map(()=>0);
 const C=new Map();
 for(const x of A){
   const r=((x%p)+p)%p;
   if(!C.has(r))C.set(r,[]);
   C.get(r).push((x-r)/p);
 }
 return [...C.values()].flatMap(S=>smithTree(S,p,t)
        .map((e,j)=>e+Math.max(0,j-t+1))).sort((a,b)=>a-b);
}
for(const [A,p,t,E] of [
 [[0,1,9,27,81,6,12],3,3,[1,2,4]],
 [[0,4,8,16,1],2,2,[2,5]],
 [[0,2,4,6,8],2,3,[1,2]],
 [[0,4,8,1,5,9],2,2,[2,2]]
]){
 const got=smithTree(A,p,t).filter(Boolean);
 if(String(got)!==String(E))throw Error([A,got,E]);
}
```

This is a complete local calculation for the all-chart scalar interpolation model, not the existence or comparison of global shtukas.
