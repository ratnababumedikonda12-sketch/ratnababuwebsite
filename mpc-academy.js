const mpcCurriculum = {
  "1": {
    "Mathematics IA": [
      "Functions", "Mathematical Induction", "Matrices",
      "Addition of Vectors", "Product of Vectors",
      "Trigonometric Ratios", "Trigonometric Equations",
      "Inverse Trigonometric Functions"
    ],
    "Mathematics IB": [
      "Locus", "Transformation of Axes",
      "Straight Lines", "Pair of Straight Lines",
      "Three Dimensional Coordinates",
      "Direction Cosines and Direction Ratios",
      "Plane", "Limits and Continuity",
      "Differentiation", "Applications of Derivatives"
    ],
    "Physics": [
      "Physical World", "Units and Measurements",
      "Motion in a Straight Line", "Motion in a Plane",
      "Laws of Motion", "Work, Energy and Power",
      "Systems of Particles and Rotational Motion",
      "Oscillations", "Gravitation",
      "Mechanical Properties of Solids",
      "Mechanical Properties of Fluids",
      "Thermal Properties of Matter",
      "Thermodynamics", "Kinetic Theory",
      "Waves"
    ],
    "Chemistry": [
      "Atomic Structure", "Classification of Elements",
      "Chemical Bonding", "States of Matter",
      "Stoichiometry", "Thermodynamics",
      "Chemical Equilibrium", "Hydrogen",
      "s-Block Elements", "p-Block Elements",
      "Environmental Chemistry", "Organic Chemistry Basics",
      "Hydrocarbons"
    ]
  },
  "2": {
    "Mathematics IIA": [
      "Complex Numbers", "De Moivre's Theorem",
      "Quadratic Expressions", "Theory of Equations",
      "Permutations and Combinations",
      "Binomial Theorem", "Partial Fractions",
      "Measures of Dispersion", "Probability",
      "Random Variables and Probability Distributions"
    ],
    "Mathematics IIB": [
      "Circle", "System of Circles",
      "Parabola", "Ellipse", "Hyperbola",
      "Integration", "Definite Integrals",
      "Differential Equations",
      "Applications of Integration"
    ],
    "Physics": [
      "Waves", "Ray Optics",
      "Wave Optics", "Electric Charges and Fields",
      "Electrostatic Potential and Capacitance",
      "Current Electricity", "Moving Charges and Magnetism",
      "Magnetism and Matter",
      "Electromagnetic Induction",
      "Alternating Current", "Electromagnetic Waves",
      "Dual Nature of Radiation and Matter",
      "Atoms", "Nuclei", "Semiconductor Electronics"
    ],
    "Chemistry": [
      "Solid State", "Solutions",
      "Electrochemistry", "Chemical Kinetics",
      "Surface Chemistry", "General Principles of Metallurgy",
      "p-Block Elements", "d and f Block Elements",
      "Coordination Compounds", "Haloalkanes and Haloarenes",
      "Alcohols, Phenols and Ethers",
      "Aldehydes, Ketones and Carboxylic Acids",
      "Organic Compounds Containing Nitrogen",
      "Biomolecules", "Polymers",
      "Chemistry in Everyday Life"
    ]
  }
};

function initMPCAcademy() {
  const year = document.getElementById("mpcYear");
  if (!year || year.options.length > 1) return;
  year.add(new Option("Intermediate 1st Year", "1"));
  year.add(new Option("Intermediate 2nd Year", "2"));
  loadMPCSubjects();
}

function loadMPCSubjects() {
  const year = document.getElementById("mpcYear").value;
  const subject = document.getElementById("mpcSubject");
  subject.innerHTML = '<option value="">Select Subject</option>';
  document.getElementById("mpcChapter").innerHTML =
    '<option value="">Select Chapter</option>';
  if (!year) return;
  Object.keys(mpcCurriculum[year]).forEach(name => {
    subject.add(new Option(name, name));
  });
  document.getElementById("mpcNotes").textContent =
    "Select a subject and chapter.";
}

function loadMPCChapters() {
  const year = document.getElementById("mpcYear").value;
  const subject = document.getElementById("mpcSubject").value;
  const chapter = document.getElementById("mpcChapter");
  chapter.innerHTML = '<option value="">Select Chapter</option>';
  if (!year || !subject) return;
  mpcCurriculum[year][subject].forEach((name, index) => {
    chapter.add(new Option("Chapter " + (index + 1) + ": " + name, name));
  });
}

function loadMPCLesson() {
  const year = document.getElementById("mpcYear").value;
  const subject = document.getElementById("mpcSubject").value;
  const chapter = document.getElementById("mpcChapter").value;
  if (!year || !subject || !chapter) {
    document.getElementById("mpcNotes").textContent =
      "Please select year, subject and chapter.";
    return;
  }

  document.getElementById("mpcNotes").textContent =
`MR AI Telangana Intermediate MPC Academy

Class: Intermediate ${year === "1" ? "1st" : "2nd"} Year
Subject: ${subject}
Chapter: ${chapter}

English:
This chapter is included in the MPC learning outline.
Learn the definitions, fundamental concepts, important formulas,
worked examples and applications. Practise textbook exercises
and previous model questions.

తెలుగు:
ఈ అధ్యాయంలో ముఖ్యమైన నిర్వచనాలు, ప్రాథమిక భావనలు,
సూత్రాలు, ఉదాహరణలు మరియు వాటి ఉపయోగాలను నేర్చుకోండి.
పాఠ్యపుస్తకంలోని సమస్యలను సాధన చేయండి.

గమనిక: ఇవి ప్రాథమిక అధ్యాయాల జాబితాలు మాత్రమే.
అధికారిక తెలంగాణ బోర్డు సిలబస్‌తో ధృవీకరించాలి.`;

  document.getElementById("mpcQuiz").innerHTML = `
    <h3>📝 Quick MCQ Test</h3>
    <p>How should you prepare this chapter?</p>
    <label><input type="radio" name="mpcAnswer" value="a"> Skip exercises</label><br>
    <label><input type="radio" name="mpcAnswer" value="b"> Understand concepts and practise problems</label><br>
    <label><input type="radio" name="mpcAnswer" value="c"> Memorise without understanding</label><br>
    <button type="button" onclick="checkMPCAnswer()">Check Answer</button>`;

  document.getElementById("mpcResult").textContent = "";
}

function checkMPCAnswer() {
  const answer = document.querySelector('input[name="mpcAnswer"]:checked');
  document.getElementById("mpcResult").textContent =
    !answer ? "Please select an answer." :
    answer.value === "b" ? "✅ Correct! Understand and practise." :
    "❌ Try again!";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMPCAcademy);
} else {
  initMPCAcademy();
}
