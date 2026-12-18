# Rank-three frozen determinant tests already encode arithmetic

The [fixed-sign local-global obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82efad76df3c681e68cb9b861ce3503f21e9d6a3/sources/frozen-determinants-fixed-sign-intersective-obstruction.md) can be lowered from rank four to rank three. Every retained comparison is a triple of columns with prescribed determinant +1, after orienting it. A triple with two frozen columns imposes any primitive linear form on the remaining column. For a pair of columns with last coordinate 1, adjoining one suitable frozen coordinate axis reads the signed difference of their same first or same second slot.

Use scalar wires (v,v,1) and (v+1,v+1,1). The exact linear tests impose diagonal and homogeneous coordinates, and a difference test ties the wires with offset one. As before these let a gate slot be pinned to v or v−1, and comparing the other direction to the lower wire allows v+1.

Multiplication uses the same two-slot gate:
```
det((x,z−1,1), (1,y,1), (0,0,1)) = xy−z+1.
```
Addition uses a different frozen third column so one slot can carry y without multiplying it by x:
```
det((x,z+1,1), (0,y,1), (1,1,0)) = z−x−y+1.
```
Requiring each determinant to be +1 imposes precisely the corresponding gate. For the second identity, the cross product of the second and third columns is (−1,1,−y). The constant first coordinate of the second column is zero, imposed by a primitive linear test using last coordinate 1. Gate-slot wiring, constants, and the common finite marked modulus work as in the rank-four construction. The two formulas were also checked on all 4913 triples in [-8,8]³.

Therefore the intersective polynomial (t²−13)(t²−17)(t²−221) supplies a rank-three system with every exact determinant +1, solvable over R and every Z_p in a compatible marked chart at any fixed finite precision, but not over Q. This establishes an upper bound of three for this restricted encoding. It does not settle whether rank two suffices, or whether these nonlinear circuits occur among the source's auxiliary sections.
