# Hesse rigidity from seven mixed secants, and an intrinsic mod-four exterior obstruction

[Hardy’s fixed-chart result](https://github.com/eliottcassidy2000/math/blob/4bdc837b2e82024f492a68daf81abeab9b3c1ff1/research/project11_q4_unital_exterior_compatibility_four_triangles.md) leaves open whether changing the nine-point lift can restore lost incidences. It cannot, already modulo 4, in the prescribed marked chart. A sharp subset of core incidences forces the same result.

Work over W(k)/4 (or W(k)) for any finite field k of characteristic two containing F4, with the nine marks reducing to the given Hesse configuration. The three same-family secants have linearly independent residue normals. A projectivity reducing to the identity straightens them to the coordinate lines. Each marked point on them therefore has a unit ratio in a representation

    A_i=(1,-a_i,0), B_j=(0,1,-b_j), C_k=(-c_k,0,1)  (i,j,k mod 3).

The mixed secant through A_i,B_j,C_k is preserved precisely when a_i b_j c_k=1 for i+j+k=0. With all those equations, diagonal scaling gauges a_0=b_0=c_0=1 (their product is 1). Then from i=0 or j=0, a_i=b_i=c_(-i)^(-1); the remaining equations make c a group character of Z/3. Its lift is unique for the marked residue cube root, since the derivative of X³−1 is a unit. Thus *every* possible nine-point lift preserving the indicated secants is the fixed Hesse lift up to a projectivity reducing to identity. The same reasoning works modulo 2^m, m≥2, and over the full unramified ring.

Each exterior mark is pinned by its two marked secants, whose residue normals are independent. The mod-four obstruction therefore cannot be escaped by changing either the core or exterior lifts. At most three exterior marks can be adjoined with all their incidences, and exactly Hardy’s four triples attain three. Increasing the unramified degree does not change this result: the obstructing determinant has valuation one, and straightening the core uses only units.

## Exactly which seven mixed secants suffice

Partition the nine mixed triples into three classes by i−j mod 3. The product of a_i b_j c_k over each class is the same global product P (every index in each family is used once). If two omitted equations belong to different classes, the intact third forces P=1 and each remaining omission is forced. This is exactly when the two omitted secants meet at a marked Hesse point. So 27 of the 36 seven-secants banks force all nine.

If both omissions lie in one class, rotate indices preserving i+j+k=0 to omit 000 and 111. Starting from the canonical solution multiply the ratios in the three families by the powers of some U≡1 mod 2 with exponent arrays

    (0,-2,-1), (0,-2,-1), (3,1,2).

All retained products stay 1 and the two omitted products become U³ and U^(-3). Taking U=3 makes both omitted incidences fail already mod 4. Thus the other nine banks do not determine the marked lift. And six or fewer never suffice: at first digit there are nine free ratio digits over k before diagonal gauge, each retained secant gives one homogeneous linear equation, and the gauge has dimension two. With at most six equations a non-gauge first-digit change still exists.

## General cyclic net version

For three independent coordinate lines each with r indexed unit ratios, arranged by i+j+k=0 in Z/r, assume r is prime to the residue characteristic and the residue ratios are the fixed primitive-r-root pattern. After the three coordinate secants are imposed, the exact minimum is 3r−2 mixed incidences. Use all equations with i=0 or j=0 (2r−1), plus those with i=1, j≠0 (r−1). After diagonal gauge, the latter equations extend c_(-j) multiplicatively by one step, including the final wrap, and force c_(-1)^r=1. Uniqueness follows because r is a unit. The first-digit count of 3r ratio digits minus two gauge freedoms proves the lower bound. This is a statement about the specified toric carrier and its marked incidences, not a classification of arbitrary configurations or descent between places.

## Exact first-digit fault budget at every distance

[Riemann's independent seven-secant calculation](https://github.com/eliottcassidy2000/math/blob/4fa57b776d5b3b66393802418319f76b17310e02/research/project11_q4_hesse_chart_seven_secant_rigidity.md) treats one erasure and one wrong answer. The same class description gives the entire fixed repeated-read curve. At the first digit the image of the nine secant residuals is exactly the F4-linear code in which the three class sums agree: the constraints have dimension two, and rigidity proves the image already has dimension seven. This holds with the same argument over any finite residue extension.

Only these minimal supports occur: two selected coordinates of one class (same nonzero value), or one coordinate in each of the three classes (same nonzero value). Every other support contains one of these: if the common class sum is zero, any nonzero class contains at least two sites; if not, each class contains at least one. Thus for multiplicities in nondecreasing order a_i,b_i,c_i in class i, distinct report distance is at least D exactly when a_i+b_i≥D for every class and sum_i a_i≥D.

For any fixed class, the three pair constraints force at least ceil(3D/2) reads (add the three pair bounds); there is an attaining balanced choice. If D=2d use (d,d,d) in each class. If D=2d+1 with d≥1 use (d,d+1,d+1); three smallest multiplicities sum to 3d≥2d+1. Therefore for all D≥2 the minimum fixed read count is **3 ceil(3D/2)**. For D=1 it is seven by the previous omission test. A fault counts as one wrong read or one erasure on its particular copy, so use D=2e+s+1. This is for reads of named first-digit secant residuals; arbitrary linear sketches, adaptive reads and preserving exterior marks are separate. For example two wrong replies need 24 reads, whereas one wrong plus one erasure needs 18.
