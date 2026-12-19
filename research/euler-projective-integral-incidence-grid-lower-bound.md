# A rank-three integral lift preserving Ω(p^(5/2)) modular incidences

The [planar incidence upper bound](hadamard-projective-incidence-quantitative-integral-carry.md) allows O(p^(8/3)) honest zeros in a full rank-three projective palette. Here is a lower construction. The entire palette still has asymptotically p³ incidences, of which Ω(p^(-1/2)) are honest integer zeros in this lift. This is not a sharpness claim.

For a large prime p put Q=⌊√p/4⌋. Lift the affine points by all integer triples (x,y,1), 0≤x,y<p; complete the point palette by arbitrary integer representatives at infinity. Use every coprime pair of integers Q/2≤a,b≤Q as an integral slope. Their number is Ω(Q²): Möbius inversion gives the rectangle area divided by ζ(2), with O(Q log Q) error. Different primitive positive pairs give different slopes modulo p, since a b'−a' b has absolute value <p and vanishes over the integers only for identical pairs.

For each slope write z=(p−1)/2 and choose p consecutive integer values c centered at (a+b)z. The p normals (a,b,−c) exhaust all intercepts for that slope modulo p. Complete all other directions arbitrarily. For every one of these lines, take integer x with |x−z|≤p/10 and a x≡c mod b. There are Ω(p/b) choices because a is invertible modulo b. For each x put y=(c−a x)/b. It lies between 0 and p−1 for all sufficiently large p, since

    |y−z| ≤ (p/2+1)/b + (a/b)|x−z| < (p−1)/2.

Thus every selected line contains Ω(√p) integral lifted points. There are Ω(Q²p)=Ω(p²) selected lines, giving Ω(p^(5/2)) exact zeros. Pairing the two shores produces an integer matrix of rank three over Q and F_p (both shores span). The total modular incidence count is (p²+p+1)(p+1), which proves the claimed surviving fraction.

The marked choice is the intercept *representative*, not merely the slope: choosing a centered window independently for each slope keeps both the entire modular intercept register and a long strip of actual integer intersections. It applies to the single-prime rank-factor model; it supplies neither a two-sided idempotent nor an all-prime lift. The two bounds leave the possible optimal fraction between Ω(p^(-1/2)) and O(p^(-1/3)).
