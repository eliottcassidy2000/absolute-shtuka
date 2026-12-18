# Asymmetric cuts in the uncapped first-tail Witt slice

In the three original depth-three charts, take exponents 2≤e_i<p, raw cuts h_i≥0, heads x,y,u=x−y, and first tails z,w. Work in homogeneous Witt degree n (heads of weight 1, first tails of weight p). For i=x,y,u put r_i=ceil(h_i/e_i), b_i=max(0,ceil((h_i−(e_i−1)p)/e_i)), a_i=r_i−b_i. Put L=n−p−Σb_i. If n≥Σr_i−1, the exact dimension of the slice linear in z,w and independent of second tails is

    [n−Σr_i+1]_+ + [L−a_y+1]_+ + [L−a_x+1]_+ − min(a_u, |S|),

where S is the union modulo p of [0,L−a_y] and [a_x,L], with reversed intervals empty. At n=Σr_i−1 every feasible tail pair lifts uniquely, even though there is no head-only line.

**Proof.** Write H+Az+Bw. The separate charts require x^b_x y^r_y | A and x^r_x y^b_y | B. The top tail degree of the genuine shear is linear: its new tail reads A, its spectator tail reads A+B, and the Witt carry is a head term. The shear therefore forces
     
    A=x^b_x y^b_y u^b_u y^a_y F,
    B=x^b_x y^b_y u^b_u x^a_x G,
    deg F=L−a_y, deg G=L−a_x,
    u^a_u | y^a_y F+x^a_x G.

These are exact tail conditions because the first-tail monomial valuation has independent leading residues. Set y=1 and take jets at x=1. The two exponent ranges of the columns give precisely S. For 0≤t<a_u<p the t-th column entries binom(j,t) are polynomials in residue j of degree t with invertible leading coefficients. Hence the rank is min(a_u,|S|).

The opposed head gates restrict H to x^r_x y^r_y times the binary homogeneous forms of degree n−r_x−r_y. At the shear, cancel the actual carry term modulo u^r_u. Dehomogenizing at y=1, the factor x^r_x is a unit at x=1, and polynomials of degree at most n−r_x−r_y surject onto the r_u jets because n−r_x−r_y≥r_u−1. For r_u=0 there is nothing to cancel even if the head space is zero. The head kernel has dimension [n−Σr_i+1]_+. Thus the carry is retained, but it does not obstruct the head correction in this degree range.

For an asymmetric example take p=5, e=(2,2,2), h=(9,9,8), n=14. Then r=(5,5,4), b=(2,2,2), a=(3,3,2), L=3. The two constant tail coefficients give distinct residues 0 and 3, so the tail contribution vanishes and there is one head line. For h=(9,9,9), n=15, the same formula gives one head and one tail, as in the [equal-cut trichotomy](https://github.com/eliottcassidy2000/abstract-structures/blob/64fd05507a76e6e5ef44ea9ad23b6186c65a9beb/abstract-concepts/witt-first-tail-head-boundary-exact-prime-trichotomy.md).

A genuine layer below the head boundary occurs at p=5, e=(2,3,4), h=(15,16,17), n=18. Here r=(8,6,5), b=(5,2,1), and L=5. The two column intervals [0,1] and [3,5] have five columns but only four distinct residues modulo 5. Their rank is four, leaving one tail pair, which lifts uniquely. The head-only dimension is zero because Σr_i=19.

This applies without separate slot ceilings. Binding slot ceilings can invalidate the head surjectivity argument. Below n=Σr_i−1 the exact additional test is whether the carry jet lies in the image of the restricted head space; it is not determined by tail rank alone.
