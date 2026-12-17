# The Artin pole comparison defect has a sharp antiperiodic L² norm

Use the [actual Artin finite-window split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a3effaffbf5c4bc93757640a0e1c7e65f000c56e/sources/artin-pole-antiperiodic-green-kernel-and-sharp-window-loss.md), with a>0, window [0,T], g group order, residue R, and combined pole P. Define D=2g[R−(1+e^(−aT))P]. For real H∈L²[0,T], the exact bounds are
```
0 ≤ D ≤ [2a(1+e^(−aT))/(a²+π²/T²)] ||H||².
```
The upper bound is attained by either cos(πu/T) or sin(πu/T); the sine choice is nonnegative on the window and of bounded variation after zero extension, so restricting to nonnegative tests does not improve the constant. In particular the source comparison can be bracketed from both sides by
```
R − [a(1+e^(−aT))/(g(a²+π²/T²))] ||H||²
    ≤ (1+e^(−aT))P ≤ R.
```
This can accompany, not supplant without comparing parameters, the original nonnegative lower bound P≥R/2.

Indeed, as in the cited note the defect kernel is (1+e^(−aT)) times the antiperiodic periodization of e^(−a|x|). The odd Fourier frequencies (2j+1)π/T are an orthogonal complete basis on [0,T] (multiply the periodic Fourier basis by e^(iπu/T)). Their eigenvalues are
```
2a(1+e^(−aT))/(a²+(2j+1)²π²/T²).
```
The largest pair is ±π/T. If the two real first-harmonic readings vanish, the next exact signed upper coefficient replaces π²/T² by 9π²/T². This demonstrates exactly which two marks have to be subtracted before the smaller spectral constant is valid. The Green defect is positive, but there is no positive uniform lower L² comparison for signed tests because these eigenvalues tend to zero.

Only the actual pole kernel is priced. Nothing here bounds the distinct weighted logarithmic derivative or claims a new Artin proof.
