# Project03: arbitrary-depth cluster minors and exact three-point factorial discount

2026-12-22. Complements [Euler's all-depth unit-rank recursion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e51a2cd86bf624384ff378a4ae78e82ddbcf4db2/research/euler-project03-arbitrary-depth-pascal-trie-unit-rank.md) and [Shannon's sparse-first-digit second factorial bands](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fe4ef7d2dca2df134e0812b8648386d34d91b96/research/shannon-project03-sparse-first-digit-all-second-factorial-bands.md). This is a deep-cluster rather than sparse-residue theorem, with no upper bound on d or factorial depth.

Work with matrix B_(i,j)=binom(j,i) beta^(j-i), 0<=i<d, distinct nonnegative integer addresses j in S, beta a p-adic unit. Unit row and column scaling removes beta. Let L=floor(log_p(d-1)), Q=p^L, d>=2. For a chosen subset T of r distinct columns let W(T)=sum_{x<y in T} v_p(y-x). As usual the r-th determinantal valuation of the full bank minimizes over T and r rows.

## 1. Exact r-minors in a common Q-cluster, r up to top digit + 1

If all addresses in T are congruent mod Q and (r-1)Q<=d-1, the minimum r-minor valuation over rows on these columns is exactly

    W(T) - L binom(r,2).

Proof. Translate by the minimum address using the integral triangular binomial shift matrix, invertible over Z_p (its inverse uses integer generalized binomials). The translated nodes are Q times integers t_j. Use polynomial rows g_i(U)=binom(Q U,i) with rational coefficients. Every coefficient is p-integral: for i>=1,

    g_i(U)=(-1)^(i-1) (Q U/i) prod_{1<=k<i}(1-Q U/k),

and v_p(k)<=L for all k<=d-1. Hence all row minors divide the Vandermonde in the t_j in the integral polynomial ring (as alternating polynomials); their evaluations have valuation >=sum v_p(t_y-t_x)=W(T)-L binom(r,2).

For rows i=kQ, 0<=k<r, the same formula reduces mod p to binom(U,k) AS POLYNOMIALS, not just functions: all product factors with k' not divisible by Q become 1, and those with k'=lQ give 1-U/l. Here k<p, so all l and k are units and the sign agrees mod p. These r reduced rows of consecutive degrees have determinant equal to the t-Vandermonde times a unit prod 1/k!. Dividing the integral determinant polynomial by the monic Vandermonde preserves this constant unit reduction, hence the displayed lower bound is attained regardless of how close the t_j are. QED.

In particular, if the whole bank lies in one Q-cluster, this gives all initial determinantal valuations up through r=1+floor((d-1)/Q), by minimizing W over the chosen subset.

## 2. Arbitrary two columns at arbitrary depth

For any x<y, h=y-x, the minimum two-minor value is

    max(0,v_p(h)-L).

Translate x to zero as above; only minors using the constant row can be nonzero, and the minimum is min_{1<=i<d} v_p binom(h,i). If i<=h, use binom(h,i)=(h/i)binom(h-1,i-1) to bound below by max(0,v_p(h)-L); zero entries cause no problem. Put k=min(v_p(h),L), i=p^k<=min(h,d-1). Lucas on h-1 whose first k digits are p-1 proves that binom(h-1,i-1) is a unit and attains the bound.

## 3. Exact three-column discount even when the top digit is one

Let d>=3, and let three chosen addresses be congruent modulo p^(L+1) (one digit deeper than a Q-cluster). Their minimum 3-minor valuation is exactly W(T)-M where

    M = 3L       if d-1>=2Q;
        3L-1     if Q+Q/p<=d-1<2Q;
        3L-2     if Q<=d-1<Q+Q/p.

For L=0, only the first case occurs.

Proof. Translate the least of the three nodes to zero, and write the other two as x,y. Every nonzero determinant uses row0, so the remaining row pair i<j gives

    binom(x,i) binom(y,j) - binom(y,i) binom(x,j).

Factor the two rows using F_i(X)=prod_{1<=k<i}(1-X/k). Up to sign the determinant is

    (xy/(ij)) F_i(x) F_i(y) [G(y)-G(x)],
    G(X)=prod_{i<=k<j}(1-X/k).

All F_i(x),F_i(y) are units since v_p(x),v_p(y)>L. Put A=max_{i<=k<j}v_p(k). The divided difference (G(y)-G(x))/(y-x) has linear contribution -sum_{i<=k<j}1/k of valuation at least -A. A degree ell>=2 coefficient of G has valuation at least -ell A, while its divided difference receives at least (ell-1)(L+1), so its valuation is strictly greater than -A. Thus the lower bound on the determinant is

    W(T) - [v_p(i)+v_p(j)+A].

It attains that bound whenever the largest valuation A in [i,j) occurs once (the leading harmonic term then cannot cancel).

Maximize the bracket:
* if d-1>=2Q, take i=Q,j=2Q. For L>=1 this case requires p>=3; both endpoint valuations are L and Q is the unique maximum in [Q,2Q), hence M=3L. For L=0, i=1,j=2 works.
* if Q+Q/p<=d-1<2Q, Q is the only possible endpoint with valuation L, so the bracket is <=3L-1. Take i=Q,j=Q+Q/p; the unique maximum is Q.
* if d-1<Q+Q/p, the only valuation-L integer is Q. If j=Q, the interval maximum is <=L-1 and v_p(i)<=L-1. If i=Q<j, then v_p(j)<=L-2 (if such j exists); if neither endpoint is Q their valuations are <=L-1. All cases give <=3L-2. Take i=(p-1)Q/p,j=Q; the unique maximum in the interval is i of valuation L-1.

This proves exact W-M; it is independent of deeper collision locations except through the ordinary pairwise valuation sum W. In particular a deep bank has exact first three Smith determinantal quantities at **every depth**. For d=5,p=2,L=2 the triple discount is 4; at d=7 it is 5, even though both depths have the same L.

Independent literal BigInt determinant replay, translating the least column to 0:

```js
function check(){
let seed=12345;const rand=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)%n;
function val(x,p){if(!x)return Infinity;if(x<0n)x=-x;let t=0;while(x%p===0n){t++;x/=p}return t}
function bin(x,d){let a=[1n];for(let i=1;i<d;i++)a.push(a[i-1]*(x+1n-BigInt(i))/BigInt(i));return a}
let count=0;for(let P of [2,3,5,7])for(let t=0;t<150;t++){
let d=3+rand(70),L=0,Q=1;while(Q*P<=d-1){Q*=P;L++}
let M=(d-1>=2*Q)?3*L:(d-1>=Q+Q/P)?3*L-1:3*L-2;
let p=BigInt(P),s=L+1+rand(3),a=p**BigInt(s)*BigInt(1+rand(5)),b=a+p**BigInt(s)*BigInt(1+rand(5));
let A=bin(a,d),B=bin(b,d),v=Infinity;
for(let i=1;i<d;i++)for(let j=i+1;j<d;j++)v=Math.min(v,val(A[i]*B[j]-A[j]*B[i],p));
let expected=val(a,p)+val(b,p)+val(b-a,p)-M;if(v!==expected)throw Error(JSON.stringify({P,d,L,s,a:String(a),b:String(b),v,expected,M}));count++
}
return count}

if(check()!==600)throw Error("triple count")
```

## Three archived mechanisms

* [Erdős 885 square-root grid Vandermonde test](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/05-knowledge/results/shannon_erdos885_vandermonde_square_root_grid_20261211.md) keeps the determinant of a cluster rather than just the diameter. Here the p-adic Vandermonde valuation is the exact base charge.
* [Harmonic unequal-jet Ferrers inverse](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/05-knowledge/results/harmonic_unequal_multinode_jet_smith_ferrers_inverse_20261210.md) distinguishes missing Smith orders from a scalar rank; here the triple factorial discount varies even with the same leading digit.
* [Thue–Morse Mersenne higher binomial digits](https://github.com/eliottcassidy2000/math/blob/dba52210f48b7f0c4d85c6029a4b635ee8533ef5/05-knowledge/results/gauss_thue_morse_mersenne_face_higher_carry_digits_20261212.md) factors signed binomial rows and discards only those factors proved to be units at the specified precision. We use the same product identity to isolate the unique leading harmonic term.

These calculations are for a single unit root and the actual integral matrix. They neither imply arbitrary-depth full Smith formula for mixed shallow clusters nor a geometric descent or proof of absolute shtuka.
