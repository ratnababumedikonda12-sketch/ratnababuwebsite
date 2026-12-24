/* =====================================================
   RATNABABU WORLD - MPC 2ND YEAR ACADEMY
   Mathematics IIA: 10 Chapters
   Mathematics IIB: 9 Chapters
   Physics: 15 Chapters
   Chemistry: 16 Chapters
===================================================== */

const mpcSecondYear = {

"Mathematics IIA": [
"Complex Numbers",
"De Moivre's Theorem",
"Quadratic Expressions",
"Theory of Equations",
"Permutations and Combinations",
"Binomial Theorem",
"Partial Fractions",
"Measures of Dispersion",
"Probability",
"Random Variables and Probability Distributions"
],

"Mathematics IIB": [
"Circle",
"System of Circles",
"Parabola",
"Ellipse",
"Hyperbola",
"Integration",
"Definite Integrals",
"Differential Equations",
"Applications of Integration"
],

"Physics": [
"Waves",
"Ray Optics",
"Wave Optics",
"Electric Charges and Fields",
"Electrostatic Potential and Capacitance",
"Current Electricity",
"Moving Charges and Magnetism",
"Magnetism and Matter",
"Electromagnetic Induction",
"Alternating Current",
"Electromagnetic Waves",
"Dual Nature of Radiation and Matter",
"Atoms",
"Nuclei",
"Semiconductor Electronics"
],

"Chemistry": [
"Solid State",
"Solutions",
"Electrochemistry",
"Chemical Kinetics",
"Surface Chemistry",
"General Principles of Metallurgy",
"p-Block Elements",
"d and f Block Elements",
"Coordination Compounds",
"Haloalkanes and Haloarenes",
"Alcohols, Phenols and Ethers",
"Aldehydes, Ketones and Carboxylic Acids",
"Organic Compounds Containing Nitrogen",
"Biomolecules",
"Polymers",
"Chemistry in Everyday Life"
]

};

/* Chapter-wise lesson generator */

function generateMPC2Lesson(subject, chapter, index) {

const lessons = {

"Mathematics IIA": {
"Complex Numbers": {
english: `A complex number is expressed as z = a + ib, where a and b are real numbers and i² = -1.

Real part = a
Imaginary part = b
Conjugate = a - ib
Modulus = √(a² + b²)

Complex numbers extend the real number system.`,
telugu: `సంకీర్ణ సంఖ్యను z = a + ib రూపంలో వ్యక్తపరుస్తారు.

ఇక్కడ a, b వాస్తవ సంఖ్యలు.
i² = -1.

వాస్తవ భాగం = a
ఊహాత్మక భాగం = b
సంయుగ్మం = a - ib
మాడ్యులస్ = √(a² + b²)

సంకీర్ణ సంఖ్యలు గణితంలో ముఖ్యమైనవి.`,
formula: "z = a + ib; |z| = √(a²+b²)"
},

"De Moivre's Theorem": {
english: `De Moivre's theorem connects powers of complex numbers in trigonometric form.

If z = cos θ + i sin θ, then:

zⁿ = cos(nθ) + i sin(nθ)

It is useful for calculating powers and roots of complex numbers.`,
telugu: `డి మోయివర్ సిద్ధాంతం సంకీర్ణ సంఖ్యల ఘాతాలను కనుగొనడానికి ఉపయోగపడుతుంది.

z = cos θ + i sin θ అయితే,

zⁿ = cos(nθ) + i sin(nθ)

ఇది సంకీర్ణ సంఖ్యల ఘాతాలు మరియు మూలాలను కనుగొనడానికి ఉపయోగపడుతుంది.`,
formula: "(cos θ + i sin θ)ⁿ = cos nθ + i sin nθ"
},

"Quadratic Expressions": {
english: `A quadratic expression has the general form ax² + bx + c, where a ≠ 0.

Discriminant:
D = b² - 4ac

Roots are determined using:
x = (-b ± √D)/2a`,
telugu: `ద్విఘాత వ్యక్తీకరణ సాధారణ రూపం ax² + bx + c.

ఇక్కడ a ≠ 0.

విచక్షణి:
D = b² - 4ac

మూలాలు:
x = (-b ± √D)/2a`,
formula: "D = b² - 4ac"
},

"Theory of Equations": {
english: `Theory of equations studies polynomial equations and their roots.

For ax² + bx + c = 0:

Sum of roots = -b/a
Product of roots = c/a`,
telugu: `సమీకరణాల సిద్ధాంతం బహుపది సమీకరణాలు మరియు వాటి మూలాలను అధ్యయనం చేస్తుంది.

ax² + bx + c = 0 అయితే:

మూలాల మొత్తం = -b/a
మూలాల లబ్ధం = c/a`,
formula: "α + β = -b/a; αβ = c/a"
},

"Permutations and Combinations": {
english: `Permutation means arrangement of objects.

Combination means selection of objects.

nPr = n!/(n-r)!
nCr = n!/[r!(n-r)!]`,
telugu: `Permutation అంటే వస్తువులను క్రమంలో అమర్చడం.

Combination అంటే వస్తువులను ఎంపిక చేయడం.

nPr = n!/(n-r)!
nCr = n!/[r!(n-r)!]`,
formula: "nPr = n!/(n-r)!; nCr = n!/[r!(n-r)!]"
},

"Binomial Theorem": {
english: `The binomial theorem expands expressions of the form (x+y)ⁿ.

(x+y)ⁿ = Σ nCr xⁿ⁻ʳ yʳ`,
telugu: `ద్విపద సిద్ధాంతం (x+y)ⁿ రూపంలోని వ్యక్తీకరణలను విస్తరించడానికి ఉపయోగపడుతుంది.

(x+y)ⁿ = Σ nCr xⁿ⁻ʳ yʳ`,
formula: "(x+y)ⁿ = Σ nCr xⁿ⁻ʳ yʳ"
},

"Partial Fractions": {
english: `Partial fractions express a rational function as a sum of simpler rational expressions.

They are useful in algebra and integration.`,
telugu: `పాక్షిక భిన్నాలు ఒక హేతుబద్ధ వ్యక్తీకరణను చిన్న భిన్నాల మొత్తంగా వ్యక్తపరుస్తాయి.

ఇవి బీజగణితం మరియు సమాకలనంలో ఉపయోగపడతాయి.`,
formula: "P(x)/Q(x) = A/(x-a) + B/(x-b)"
},

"Measures of Dispersion": {
english: `Dispersion measures the spread of data.

Common measures include range, variance and standard deviation.`,
telugu: `విచలన కొలమానాలు గణాంక సమాచార వ్యాప్తిని తెలియజేస్తాయి.

ముఖ్యమైనవి పరిధి, వ్యత్యాసం మరియు ప్రామాణిక విచలనం.`,
formula: "Range = Maximum value - Minimum value"
},

"Probability": {
english: `Probability measures the likelihood of an event.

P(E) = Number of favourable outcomes / Total outcomes.`,
telugu: `సంభావ్యత అనేది ఒక సంఘటన జరిగే అవకాశాన్ని తెలియజేస్తుంది.

P(E) = అనుకూల ఫలితాల సంఖ్య / మొత్తం ఫలితాల సంఖ్య.`,
formula: "P(E) = n(E)/n(S)"
},

"Random Variables and Probability Distributions": {
english: `A random variable assigns numerical values to outcomes of a random experiment.

A probability distribution describes the probabilities of its possible values.`,
telugu: `యాదృచ్ఛిక చరరాశి అనేది యాదృచ్ఛిక ప్రయోగ ఫలితాలకు సంఖ్యా విలువలను కేటాయిస్తుంది.

సంభావ్యత పంపిణీ వాటి సంభావ్యతలను తెలియజేస్తుంది.`,
formula: "Σ P(X=x) = 1"
}
},

"Mathematics IIB": {

"Circle": {
english: `A circle is the locus of points at a fixed distance from a fixed point.

Standard equation:
(x-h)² + (y-k)² = r²`,
telugu: `వృత్తం అనేది ఒక స్థిర బిందువు నుండి సమాన దూరంలో ఉండే బిందువుల సమితి.

సాధారణ సమీకరణం:
(x-h)² + (y-k)² = r²`,
formula: "(x-h)² + (y-k)² = r²"
},

"System of Circles": {
english: `A system of circles is a family of circles satisfying a common geometric condition.

The radical axis is important in studying two circles.`,
telugu: `వృత్తాల వ్యవస్థ అనేది ఒక సాధారణ జ్యామితీయ లక్షణాన్ని కలిగిన వృత్తాల సమూహం.

రాడికల్ అక్షం రెండు వృత్తాల అధ్యయనంలో ముఖ్యమైనది.`,
formula: "S₁ + λS₂ = 0"
},

"Parabola": {
english: `A parabola is the locus of a point equidistant from a focus and a directrix.

Standard equation:
y² = 4ax`,
telugu: `పారాబోలా అనేది నాభి మరియు నియంత్రిక నుండి సమాన దూరంలో ఉండే బిందువుల స్థానం.

సాధారణ సమీకరణం:
y² = 4ax`,
formula: "y² = 4ax"
},

"Ellipse": {
english: `An ellipse is the locus of a point for which the sum of distances from two fixed foci is constant.

Standard equation:
x²/a² + y²/b² = 1`,
telugu: `దీర్ఘవృత్తం అనేది రెండు స్థిర నాభుల నుండి దూరాల మొత్తం స్థిరంగా ఉండే బిందువుల స్థానం.

సాధారణ సమీకరణం:
x²/a² + y²/b² = 1`,
formula: "x²/a² + y²/b² = 1"
},

"Hyperbola": {
english: `A hyperbola is the locus of a point for which the difference of distances from two fixed foci is constant.

Standard equation:
x²/a² - y²/b² = 1`,
telugu: `అధిపరావలయం అనేది రెండు నాభుల నుండి దూరాల భేదం స్థిరంగా ఉండే బిందువుల స్థానం.

సాధారణ సమీకరణం:
x²/a² - y²/b² = 1`,
formula: "x²/a² - y²/b² = 1"
},

"Integration": {
english: `Integration is the reverse process of differentiation.

∫xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ -1.`,
telugu: `సమాకలనం అనేది అవకలనానికి వ్యతిరేక ప్రక్రియ.

∫xⁿ dx = xⁿ⁺¹/(n+1) + C.`,
formula: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C"
},

"Definite Integrals": {
english: `A definite integral has fixed upper and lower limits.

It can represent the signed area under a curve.`,
telugu: `నిర్దిష్ట సమాకలనం పై మరియు కింది పరిమితులను కలిగి ఉంటుంది.

ఇది వక్రరేఖ కింద ఉన్న వైశాల్యాన్ని కనుగొనడానికి ఉపయోగపడుతుంది.`,
formula: "∫ₐᵇ f(x)dx = F(b)-F(a)"
},

"Differential Equations": {
english: `A differential equation contains derivatives of an unknown function.

It is used to model changing quantities.`,
telugu: `అవకలన సమీకరణంలో తెలియని ప్రమేయం యొక్క అవకలనాలు ఉంటాయి.

మార్పులను గణితపరంగా వివరించడానికి ఉపయోగిస్తారు.`,
formula: "dy/dx = f(x,y)"
},

"Applications of Integration": {
english: `Integration is applied to calculate areas, volumes and accumulated quantities.`,
telugu: `సమాకలనం ద్వారా వైశాల్యాలు, ఘనపరిమాణాలు మరియు కూడిన పరిమాణాలను లెక్కించవచ్చు.`,
formula: "Area = ∫ₐᵇ f(x) dx"
}

}

};

const lessonData = lessons[subject] && lessons[subject][chapter];

const content = lessonData || {

english: `${chapter} is an important chapter in ${subject}. Study the definitions, fundamental concepts, derivations, examples and applications according to the prescribed textbook.`,
telugu: `${chapter} అనేది ${subject}లో ముఖ్యమైన అధ్యాయం. నిర్దేశిత పాఠ్యపుస్తకం ప్రకారం నిర్వచనాలు, ప్రాథమిక భావనలు, ఉత్పాదనలు, ఉదాహరణలు మరియు అనువర్తనాలను అధ్యయనం చేయాలి.`,
formula: "Refer to the prescribed textbook for chapter-specific formulas."
};

let quiz = Array.from({length:20}, (_,i) => ({
q: `${chapter}: Practice Question ${i+1}`,
qTe: `${chapter} అధ్యాయం: అభ్యాస ప్రశ్న ${i+1}. ఈ అధ్యాయాన్ని నేర్చుకోవడానికి ఏది ముఖ్యమైనది?`,
options: ["Study the fundamental concepts","Ignore the textbook","Skip all examples","None of the above"],
optionsTe: ["ప్రాథమిక భావనలను అధ్యయనం చేయాలి","పాఠ్యపుస్తకాన్ని పట్టించుకోకూడదు","అన్ని ఉదాహరణలను వదిలేయాలి","పైవేవీ కావు"],
answer: 0,
explanation: "Understanding fundamental concepts is essential.",
explanationTe: "ప్రాథమిక భావనలను అర్థం చేసుకోవడం చాలా ముఖ్యం."
}));

if (subject === "Mathematics IIA" && chapter === "Random Variables and Probability Distributions") {
  quiz = [
    {q:"What is a random variable?",qTe:"యాదృచ్ఛిక చరరాశి అంటే ఏమిటి?",options:["A numerical function of outcomes","A fixed constant","A geometric shape","A matrix"],optionsTe:["ఫలితాలకు సంఖ్యా విలువలను కేటాయించే ప్రమేయం","స్థిరాంకం","జ్యామితీయ ఆకారం","మాత్రిక"],answer:0,explanation:"A random variable assigns a numerical value to each outcome of a random experiment.",explanationTe:"యాదృచ్ఛిక ప్రయోగంలోని ప్రతి ఫలితానికి సంఖ్యా విలువను కేటాయించేది యాదృచ్ఛిక చరరాశి."},
    {q:"A discrete random variable has:",qTe:"విచ్ఛిన్న యాదృచ్ఛిక చరరాశికి ఉండేవి:",options:["Countable values","Only negative values","Uncountably many values","No values"],optionsTe:["లెక్కించగల విలువలు","ఋణ విలువలు మాత్రమే","లెక్కించలేని అనంత విలువలు","విలువలు ఉండవు"],answer:0,explanation:"A discrete random variable takes a finite or countable number of values.",explanationTe:"విచ్ఛిన్న యాదృచ్ఛిక చరరాశి పరిమిత లేదా లెక్కించగల సంఖ్యలో విలువలను తీసుకుంటుంది."},
    {q:"What is the sum of all probabilities in a probability distribution?",qTe:"సంభావ్యతా పంపిణీలో అన్ని సంభావ్యతల మొత్తం ఎంత?",options:["0","1","2","Infinity"],optionsTe:["0","1","2","అనంతం"],answer:1,explanation:"The sum of probabilities is always 1.",explanationTe:"అన్ని సంభావ్యతల మొత్తం ఎల్లప్పుడూ 1."},
    {q:"The probability of any event must lie between:",qTe:"ఏదైనా సంఘటన సంభావ్యత ఏ పరిధిలో ఉంటుంది?",options:["-1 and 0","0 and 1","1 and 2","-2 and 2"],optionsTe:["-1 మరియు 0","0 మరియు 1","1 మరియు 2","-2 మరియు 2"],answer:1,explanation:"Every probability is between 0 and 1 inclusive.",explanationTe:"ప్రతి సంభావ్యత 0 మరియు 1 మధ్య ఉంటుంది."},
    {q:"For a discrete random variable X, the mean is:",qTe:"విచ్ఛిన్న యాదృచ్ఛిక చరరాశి X యొక్క సగటు:",options:["ΣxP(X=x)","ΣP(X=x)","Σx²","1/Σx"],optionsTe:["ΣxP(X=x)","ΣP(X=x)","Σx²","1/Σx"],answer:0,explanation:"The expectation is E(X) = ΣxP(X=x).",explanationTe:"గణిత ఆశయం E(X) = ΣxP(X=x)."},
    {q:"A fair die is thrown once. What is the expected value?",qTe:"ఒక న్యాయమైన పాచికను ఒకసారి వేస్తే ఆశించిన విలువ ఎంత?",options:["2","3","3.5","6"],optionsTe:["2","3","3.5","6"],answer:2,explanation:"E(X) = (1+2+3+4+5+6)/6 = 3.5.",explanationTe:"E(X) = (1+2+3+4+5+6)/6 = 3.5."},
    {q:"If X is the indicator of getting a head in one fair coin toss, E(X) is:",qTe:"న్యాయమైన నాణెం ఒకసారి వేయగా బొమ్మ పడితే X=1, లేకపోతే 0. E(X) ఎంత?",options:["0","1/2","1","2"],optionsTe:["0","1/2","1","2"],answer:1,explanation:"E(X)=1(1/2)+0(1/2)=1/2.",explanationTe:"E(X)=1×(1/2)+0×(1/2)=1/2."},
    {q:"Variance measures:",qTe:"విచలనము దేనిని కొలుస్తుంది?",options:["Spread around the mean","Only the maximum value","The sum of probabilities","The number of outcomes"],optionsTe:["సగటు చుట్టూ విలువల వ్యాప్తిని","గరిష్ఠ విలువను మాత్రమే","సంభావ్యతల మొత్తాన్ని","ఫలితాల సంఖ్యను"],answer:0,explanation:"Variance measures how spread out values are around the mean.",explanationTe:"విచలనము విలువలు సగటు చుట్టూ ఎంత వ్యాపించి ఉన్నాయో తెలియజేస్తుంది."},
    {q:"Which is the correct formula for variance?",qTe:"విచలనానికి సరైన సూత్రం ఏది?",options:["E(X²) - [E(X)]²","E(X) + E(X²)","[E(X)]² - E(X²)","E(X²)/E(X)"],optionsTe:["E(X²) - [E(X)]²","E(X) + E(X²)","[E(X)]² - E(X²)","E(X²)/E(X)"],answer:0,explanation:"Var(X) = E(X²) - [E(X)]².",explanationTe:"Var(X) = E(X²) - [E(X)]²."},
    {q:"A Bernoulli random variable has which possible values?",qTe:"బెర్నౌల్లి యాదృచ్ఛిక చరరాశి తీసుకునే విలువలు ఏవి?",options:["0 and 1","-1 and 1","1 and 2","All real numbers"],optionsTe:["0 మరియు 1","-1 మరియు 1","1 మరియు 2","అన్ని వాస్తవ సంఖ్యలు"],answer:0,explanation:"A Bernoulli variable takes value 1 for success and 0 for failure.",explanationTe:"బెర్నౌల్లి చరరాశి విజయం కోసం 1, అపజయం కోసం 0 తీసుకుంటుంది."},
    {q:"For a Bernoulli variable with success probability p, its mean is:",qTe:"విజయ సంభావ్యత p ఉన్న బెర్నౌల్లి చరరాశి సగటు ఎంత?",options:["p","1-p","p²","1/p"],optionsTe:["p","1-p","p²","1/p"],answer:0,explanation:"The mean of a Bernoulli variable is p.",explanationTe:"బెర్నౌల్లి చరరాశి సగటు p."},
    {q:"The variance of a Bernoulli variable is:",qTe:"బెర్నౌల్లి చరరాశి విచలనం ఎంత?",options:["p(1-p)","p²","1-p","p+1"],optionsTe:["p(1-p)","p²","1-p","p+1"],answer:0,explanation:"For a Bernoulli variable, variance is p(1-p).",explanationTe:"బెర్నౌల్లి చరరాశి విచలనం p(1-p)."},
    {q:"A binomial distribution has:",qTe:"ద్విపద సంభావ్యతా పంపిణీలో ఉండేవి:",options:["Fixed number of independent trials","Only one possible outcome","Dependent trials only","No fixed number of trials"],optionsTe:["స్థిరమైన సంఖ్యలో స్వతంత్ర ప్రయోగాలు","ఒకే ఫలితం మాత్రమే","ఆధారిత ప్రయోగాలు మాత్రమే","ప్రయోగాల సంఖ్య స్థిరంగా ఉండదు"],answer:0,explanation:"A binomial distribution models a fixed number of independent trials with the same success probability.",explanationTe:"ద్విపద పంపిణీ ఒకే విజయ సంభావ్యతతో జరిగే స్థిర సంఖ్యలో స్వతంత్ర ప్రయోగాలను వివరిస్తుంది."},
    {q:"The mean of a binomial distribution is:",qTe:"ద్విపద పంపిణీ సగటు ఎంత?",options:["np","n+p","p/n","np²"],optionsTe:["np","n+p","p/n","np²"],answer:0,explanation:"For binomial parameters n and p, mean = np.",explanationTe:"n మరియు p పరామితులు ఉన్న ద్విపద పంపిణీ సగటు np."},
    {q:"The variance of a binomial distribution is:",qTe:"ద్విపద పంపిణీ విచలనం ఎంత?",options:["npq","np","nq","n²p"],optionsTe:["npq","np","nq","n²p"],answer:0,explanation:"The variance is npq, where q = 1-p.",explanationTe:"విచలనం npq, ఇక్కడ q = 1-p."},
    {q:"If n=5 and p=0.2 in a binomial distribution, its mean is:",qTe:"ద్విపద పంపిణీలో n=5, p=0.2 అయితే సగటు ఎంత?",options:["0.2","1","2","5"],optionsTe:["0.2","1","2","5"],answer:1,explanation:"Mean = np = 5 × 0.2 = 1.",explanationTe:"సగటు = np = 5 × 0.2 = 1."},
    {q:"For n=3 and p=1/2, the probability of zero successes is:",qTe:"n=3, p=1/2 అయితే సున్నా విజయాల సంభావ్యత ఎంత?",options:["1/8","3/8","1/2","7/8"],optionsTe:["1/8","3/8","1/2","7/8"],answer:0,explanation:"P(X=0) = (1-p)³ = (1/2)³ = 1/8.",explanationTe:"P(X=0) = (1-p)³ = (1/2)³ = 1/8."},
    {q:"The cumulative distribution function is defined as:",qTe:"సంచిత పంపిణీ ప్రమేయం నిర్వచనం ఏది?",options:["F(x)=P(X≤x)","F(x)=P(X>x)","F(x)=E(X)","F(x)=Var(X)"],optionsTe:["F(x)=P(X≤x)","F(x)=P(X>x)","F(x)=E(X)","F(x)=Var(X)"],answer:0,explanation:"The cumulative distribution function is F(x)=P(X≤x).",explanationTe:"సంచిత పంపిణీ ప్రమేయం F(x)=P(X≤x)."},
    {q:"For a constant c, E(cX) equals:",qTe:"c స్థిరాంకం అయితే E(cX) విలువ ఎంత?",options:["cE(X)","E(X)+c","E(X)/c","c+E(X²)"],optionsTe:["cE(X)","E(X)+c","E(X)/c","c+E(X²)"],answer:0,explanation:"Expectation is linear: E(cX)=cE(X).",explanationTe:"గణిత ఆశయం సరళత్వ లక్షణం ప్రకారం E(cX)=cE(X)."},
    {q:"If X and Y are independent, then Var(X+Y) is:",qTe:"X, Y స్వతంత్ర చరరాశులు అయితే Var(X+Y) ఎంత?",options:["Var(X)+Var(Y)","Var(X)-Var(Y)","Var(X)Var(Y)","0"],optionsTe:["Var(X)+Var(Y)","Var(X)-Var(Y)","Var(X)Var(Y)","0"],answer:0,explanation:"For independent variables, the variance of the sum is the sum of variances.",explanationTe:"స్వతంత్ర చరరాశుల మొత్తానికి విచలనం వాటి విచలనాల మొత్తం."}
  ];
}
else if (subject === "Mathematics IIA" && chapter === "Complex Numbers") {
quiz = [
{q:"If z = 3 + 4i, find |z|.",qTe:"z = 3 + 4i అయితే |z| ఎంత?",options:["3","4","5","7"],optionsTe:["3","4","5","7"],answer:2,explanation:"|z| = √(3² + 4²) = 5.",explanationTe:"|z| = √25 = 5."},
{q:"Find the conjugate of 2 - 3i.",qTe:"2 - 3i యొక్క సంయుగ్మం ఏది?",options:["2 + 3i","2 - 3i","-2 + 3i","-2 - 3i"],optionsTe:["2 + 3i","2 - 3i","-2 + 3i","-2 - 3i"],answer:0,explanation:"The conjugate is 2 + 3i.",explanationTe:"సంయుగ్మం 2 + 3i."},
{q:"What is i²?",qTe:"i² విలువ ఎంత?",options:["1","-1","i","-i"],optionsTe:["1","-1","i","-i"],answer:1,explanation:"i² = -1.",explanationTe:"i² = -1."},
{q:"Simplify (2 + 3i) + (4 - i).",qTe:"(2 + 3i) + (4 - i) సరళీకరించండి.",options:["6 + 2i","6 + 4i","2 + 2i","6 - 2i"],optionsTe:["6 + 2i","6 + 4i","2 + 2i","6 - 2i"],answer:0,explanation:"The answer is 6 + 2i.",explanationTe:"సమాధానం 6 + 2i."},
{q:"What is i⁴?",qTe:"i⁴ విలువ ఎంత?",options:["-1","i","-i","1"],optionsTe:["-1","i","-i","1"],answer:3,explanation:"i⁴ = (i²)² = 1.",explanationTe:"i⁴ = (i²)² = 1."}
];
}

return {
title: chapter,
english: content.english + "\n\nIMPORTANT FORMULA:\n" + content.formula,
telugu: content.telugu + "\n\nముఖ్యమైన సూత్రం:\n" + content.formula,
quiz
};

}

/* Register all 2nd year chapters */

Object.keys(mpcSecondYear).forEach(subject => {
mpcSecondYear[subject].forEach((chapter,index) => {
if (!window.mpc2Lessons) window.mpc2Lessons = {};
window.mpc2Lessons[subject + "|" + chapter] =
generateMPC2Lesson(subject,chapter,index);
});
});

console.log("RW MPC 2nd Year: 50 Chapters registered.");
