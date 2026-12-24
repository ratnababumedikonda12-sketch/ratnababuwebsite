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

if (subject === "Mathematics IIA" && chapter === "Complex Numbers") {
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
