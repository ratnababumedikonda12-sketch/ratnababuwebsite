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
  const notes = document.getElementById("mpcNotes");
  const quizBox = document.getElementById("mpcQuiz");

  if (!year || !subject || !chapter) {
    notes.textContent = "Please select year, subject and chapter.";
    quizBox.innerHTML = "";
    return;
  }

  let lesson = null;
  let lessonName = "";

  if (year === "1" && subject === "Mathematics IA") {
    if (chapter === "Functions") {
      lesson = window.mpcFunctionsChapter1;
      lessonName = "Functions";
    } else if (chapter === "Mathematical Induction") {
      lesson = window.mpcMathsIAChapter2;
      lessonName = "Mathematical Induction";
    }
    else if (chapter === "Matrices") {
      lesson = window.mpcMathsIAChapter3;
      lessonName = "Matrices";
    }
    else if (chapter === "Addition of Vectors") {
      lesson = window.mpcMathsIAChapter4;
      lessonName = "Addition of Vectors";
    }
    else if (chapter === "Product of Vectors") {
      lesson = window.mpcMathsIAChapter5;
      lessonName = "Product of Vectors";
    }
    else if (chapter === "Trigonometric Ratios") {
      lesson = window.mpcMathsIAChapter6;
      lessonName = "Trigonometric Ratios";
    }
    else if (chapter === "Trigonometric Equations") {
      lesson = window.mpcMathsIAChapter7;
      lessonName = "Trigonometric Equations";
    }
    else if (chapter === "Inverse Trigonometric Functions") {
      lesson = window.mpcMathsIAChapter8;
      lessonName = "Inverse Trigonometric Functions";
    }
  }

  if (year === "2" && window.mpc2Lessons) {
    lesson = window.mpc2Lessons[subject + "|" + chapter] || null;
    lessonName = chapter;
  }

  if (lesson && lesson.quiz) {
  window.currentMPCLesson = lesson;

  const lang = localStorage.getItem("rwSelectedLanguage") || "en";
  const isTe = lang === "te";

  notes.textContent = isTe
    ? lesson.title + "\n\nతెలుగు పాఠాలు\n" + lesson.telugu
    : lesson.title + "\n\nENGLISH NOTES\n" + lesson.english;

  quizBox.innerHTML =
    "<h3>📝 " + lessonName + (isTe ? " - బహుళైచ్ఛిక ప్రశ్నలు" : " - MCQ Test") + "</h3>" +
    lesson.quiz.map((q, i) => `
      <div style="padding:12px;margin:10px 0;background:#fff;border-radius:10px">
        <p><b>${i + 1}. ${isTe ? (q.qTe || q.q || q.question || "") : (q.q || q.question || "")}</b></p>
        ${q.options.map((option, j) => `
          <label style="display:block;padding:5px">
            <input type="radio" name="mpcAnswer_${i}" value="${j}">
            ${isTe && q.optionsTe ? q.optionsTe[j] : option}
          </label>
        `).join("")}
        <p id="mpcExplanation_${i}" style="margin-top:6px;white-space:pre-line"></p>
      </div>
    `).join("") +
    `<button type="button" onclick="checkMPCAnswer()">${isTe ? "సమాధానాలను తనిఖీ చేయండి" : "Check Answers"}</button>`;

  document.getElementById("mpcResult").textContent = "";
  return;
}
window.currentMPCLesson = null;

  notes.textContent =
    `MR AI Telangana Intermediate MPC Academy
Class: Intermediate ${year === "1" ? "1st" : "2nd"} Year
Subject: ${subject}
Chapter: ${chapter}

Detailed chapter notes are being prepared.

తెలుగు:
ఈ అధ్యాయానికి సంబంధించిన పూర్తి పాఠాలు త్వరలో అందుబాటులోకి వస్తాయి.

గమనిక: అధికారిక పాఠ్యపుస్తకంతో అధ్యాయాల పరిధిని ధృవీకరించాలి.`;

  quizBox.innerHTML = "";
  document.getElementById("mpcResult").textContent = "";
}

function checkMPCAnswer() {
  const lesson = window.currentMPCLesson;
  if (!lesson || !lesson.quiz) return;

  const lang = localStorage.getItem("rwSelectedLanguage") || "en";
  const isTe = lang === "te";

  let score = 0;
  let attempted = 0;

  lesson.quiz.forEach((q, i) => {
    const selected = document.querySelector(
      `input[name="mpcAnswer_${i}"]:checked`
    );
    const explanation = document.getElementById(
      `mpcExplanation_${i}`
    );

    if (!selected) {
      explanation.textContent = isTe
        ? "దయచేసి ఒక సమాధానాన్ని ఎంచుకోండి."
        : "Please select an answer.";
      explanation.style.color = "#b45309";
      return;
    }

    attempted++;

    const reason = isTe
      ? (q.explanationTe || q.explanation || "")
      : (q.explanation || q.explanationEn || "");

    if (Number(selected.value) === q.answer) {
      score++;
      explanation.textContent = isTe
        ? "✅ సరైన సమాధానం! " + reason
        : "✅ Correct! " + reason;
      explanation.style.color = "green";
    } else {
      const correctOption = isTe && q.optionsTe
        ? q.optionsTe[q.answer]
        : q.options[q.answer];

      explanation.textContent = isTe
        ? "❌ తప్పు సమాధానం. సరైన సమాధానం: " + correctOption + ". " + reason
        : "❌ Incorrect. Correct answer: " + correctOption + ". " + reason;
      explanation.style.color = "red";
    }
  });

  document.getElementById("mpcResult").textContent = isTe
    ? `మీ మార్కులు: ${score}/${lesson.quiz.length} | ప్రయత్నించినవి: ${attempted}/${lesson.quiz.length}`
    : `Your Score: ${score}/${lesson.quiz.length} | Attempted: ${attempted}/${lesson.quiz.length}`;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMPCAcademy);
} else {
  initMPCAcademy();
}
