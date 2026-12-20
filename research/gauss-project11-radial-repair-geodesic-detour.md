# The exact cost of making the best one-translation repair first

[Heraclitus's radial repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) gives best direct costs 390 for one specified translation and 500 for all binary translations over F32. Here the first repair is required to be nearest for its specified direction, and both stages preserve pins and Frobenius. The least possible total cost for this staged repair is **560**, so optimally repairing one symmetry first incurs **60 extra edits**, even when the intermediate repair and the first direction can both be chosen optimally. No degree cap is imposed on the repairs.

## A four-vertex law

Let B=F2². On each coset x+B write v_d=P(x+d)+d for d in B. The three nonzero directions color the six edges of K4 by its three perfect matchings. The first repair makes the residual labels constant on each edge of its matching, and the final repair makes all four equal to one label a. A nearest first repair leaves a good edge unchanged and, on a bad edge, retains one of its two original labels. Given the final a, the optimum total across the two stages is the direct cost plus one for each bad edge that has neither endpoint labeled a. This follows by checking a pair: if a is absent from a bad pair, the first edit to match the pair must itself be edited again; if a is present, retaining that endpoint incurs no repetition. A good pair incurs no repetition.

Consequently the staged distance is the direct distance plus N_1111 + N_211(e). Here N_1111 counts cosets with four distinct corrected labels; N_211(e) counts cosets with one repeated label and two singleton labels, where the repeated pair lies on the first matching e. To see the formula, choose a most frequent label. Partitions 4, 31 and 22 have no penalty; 1111 always costs one; 211 costs one exactly in the specified matching, since the other edge joins the two singletons. No less frequent choice can improve the cost in either positive-penalty case. Thus there is always a staged optimum ending at a *directly nearest* full repair. Summing the three extra costs counts 3N_1111 + N_211, since the equal pair belongs to exactly one matching. This explains why full majority costs and one-direction pair costs do not record the entire staging behavior: the named matching matters.

For odd-order Frobenius fixing B pointwise, every stabilizer of a coset acts trivially there: a stabilizer fixing B acts as a translation of order dividing two. So one makes the optimal choices on a representative and transports them. The pinned coset costs zero.

## F32 exact replay

Use Heraclitus's field F2[t]/(t^5+t²+1), six orbit order (2,3,6,7,8,9), and 480 assignments (all four multiplicities odd). With each assignment compute the following for x,y in {0,2,...,30} and d encoded by two bits:

    v[d] = P(x XOR (d&1), y XOR (d>>1)) XOR d
    D += 4 - max_multiplicity(v)
    if all distinct: J[1]++, J[2]++, J[3]++
    if type 211 and repeated positions i,j: J[i XOR j]++

Tally D+min(J) across the 480: 560:42, 570:240, 580:90, 590:90, 600:18. For example the assignment (3,2,1,1,1,0) has D=500, J=(90,60,70), and first-stage distances (400,390,390). The optimal route starts with direction 2, costs 390 on its first stage and 170 on its second, and ends at a repair of direct distance 500. As a separate cross-check, the joint histogram of direct full repair and sorted one-direction costs is (500;390,390,400):360 and (510;400,400,400):120.

This is a point-level symmetry and Hamming-distance result. It does not constrain the repaired polynomial degree, construct integral descent, or establish an absolute shtuka.
