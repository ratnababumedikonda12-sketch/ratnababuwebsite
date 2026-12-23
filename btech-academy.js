const btechBranches = {
  CSE: {
    name: "Computer Science Engineering",
    semesters: {
      1: ["Engineering Mathematics", "Engineering Physics", "Programming for Problem Solving", "Basic Electrical Engineering", "Engineering Graphics"],
      2: ["Engineering Mathematics II", "Data Structures", "Digital Logic Design", "Object Oriented Programming", "Environmental Science"],
      3: ["Discrete Mathematics", "Computer Organization", "Database Management Systems", "Operating Systems", "Software Engineering"],
      4: ["Design and Analysis of Algorithms", "Computer Networks", "Theory of Computation", "Web Technologies", "Microprocessors"],
      5: ["Compiler Design", "Artificial Intelligence", "Machine Learning", "Distributed Systems", "Professional Elective I"],
      6: ["Cloud Computing", "Cyber Security", "Data Mining", "Mobile Application Development", "Professional Elective II"],
      7: ["Deep Learning", "Internet of Things", "Big Data Analytics", "Professional Elective III", "Project Work I"],
      8: ["Advanced Computing", "Professional Elective IV", "Internship", "Major Project"]
    }
  },
  ECE: {
    name: "Electronics and Communication Engineering",
    semesters: {
      1: ["Engineering Mathematics", "Engineering Physics", "Basic Electrical Engineering", "Programming for Problem Solving"],
      2: ["Engineering Mathematics II", "Electronic Devices", "Network Analysis", "Digital Logic Design"],
      3: ["Analog Electronics", "Signals and Systems", "Electromagnetic Fields", "Electronic Circuits"],
      4: ["Digital Signal Processing", "Communication Systems", "Control Systems", "Microprocessors"],
      5: ["VLSI Design", "Embedded Systems", "Antenna Theory", "Professional Elective I"],
      6: ["Wireless Communication", "Optical Communication", "IoT Systems", "Professional Elective II"],
      7: ["Advanced VLSI", "Satellite Communication", "Professional Elective III", "Project Work I"],
      8: ["Advanced Communication", "Internship", "Major Project"]
    }
  },
  EEE: {
    name: "Electrical and Electronics Engineering",
    semesters: {
      1: ["Engineering Mathematics", "Engineering Physics", "Basic Electrical Engineering", "Programming for Problem Solving"],
      2: ["Engineering Mathematics II", "Electrical Circuits", "Electronic Devices", "Engineering Mechanics"],
      3: ["Electrical Machines I", "Electromagnetic Fields", "Analog Electronics", "Power Systems I"],
      4: ["Electrical Machines II", "Control Systems", "Power Electronics", "Measurements and Instrumentation"],
      5: ["Power Systems II", "Microprocessors", "Electrical Drives", "Professional Elective I"],
      6: ["Switchgear and Protection", "Renewable Energy Systems", "Digital Control Systems", "Professional Elective II"],
      7: ["Smart Grid Technology", "High Voltage Engineering", "Professional Elective III", "Project Work I"],
      8: ["Advanced Power Systems", "Internship", "Major Project"]
    }
  },
  Mechanical: {
    name: "Mechanical Engineering",
    semesters: {
      1: ["Engineering Mathematics", "Engineering Physics", "Engineering Chemistry", "Engineering Graphics"],
      2: ["Engineering Mathematics II", "Engineering Mechanics", "Material Science", "Basic Electrical Engineering"],
      3: ["Thermodynamics", "Fluid Mechanics", "Manufacturing Processes", "Mechanics of Materials"],
      4: ["Heat Transfer", "Theory of Machines", "Machine Drawing", "Applied Thermodynamics"],
      5: ["Design of Machine Elements", "Production Technology", "IC Engines", "Professional Elective I"],
      6: ["CAD/CAM", "Refrigeration and Air Conditioning", "Mechatronics", "Professional Elective II"],
      7: ["Finite Element Methods", "Robotics", "Industrial Engineering", "Project Work I"],
      8: ["Advanced Manufacturing", "Internship", "Major Project"]
    }
  },
  Civil: {
    name: "Civil Engineering",
    semesters: {
      1: ["Engineering Mathematics", "Engineering Physics", "Engineering Chemistry", "Engineering Graphics"],
      2: ["Engineering Mathematics II", "Engineering Mechanics", "Surveying", "Building Materials"],
      3: ["Strength of Materials", "Fluid Mechanics", "Building Construction", "Structural Analysis I"],
      4: ["Geotechnical Engineering", "Concrete Technology", "Structural Analysis II", "Hydraulics"],
      5: ["Design of Concrete Structures", "Transportation Engineering", "Environmental Engineering", "Professional Elective I"],
      6: ["Steel Structures", "Water Resources Engineering", "Foundation Engineering", "Professional Elective II"],
      7: ["Construction Management", "Estimation and Costing", "Professional Elective III", "Project Work I"],
      8: ["Advanced Structural Design", "Internship", "Major Project"]
    }
  }
};

function initBTechAcademy() {
  const branch = document.getElementById("btechBranch");
  if (!branch || branch.options.length > 1) return;
  Object.entries(btechBranches).forEach(([key, value]) => {
    branch.add(new Option(key + " – " + value.name, key));
  });
  loadBTechSemesters();
}

function loadBTechSemesters() {
  const branch = document.getElementById("btechBranch").value;
  const semester = document.getElementById("btechSemester");
  semester.innerHTML = '<option value="">Select Semester</option>';
  if (!branch) return;
  Object.keys(btechBranches[branch].semesters).forEach(n => {
    semester.add(new Option("Semester " + n, n));
  });
  document.getElementById("btechSubject").innerHTML = '<option value="">Select Subject</option>';
  document.getElementById("btechNotes").textContent = "Select a semester and subject.";
}

function loadBTechSubjects() {
  const branch = document.getElementById("btechBranch").value;
  const sem = document.getElementById("btechSemester").value;
  const subject = document.getElementById("btechSubject");
  subject.innerHTML = '<option value="">Select Subject</option>';
  if (!branch || !sem) return;
  btechBranches[branch].semesters[sem].forEach(s => subject.add(new Option(s, s)));
}

function loadBTechLesson() {
  const branch = document.getElementById("btechBranch").value;
  const sem = document.getElementById("btechSemester").value;
  const subject = document.getElementById("btechSubject").value;
  const notes = document.getElementById("btechNotes");
  const quiz = document.getElementById("btechQuiz");
  const result = document.getElementById("btechResult");
  if (!branch || !sem || !subject) {
    notes.textContent = "Please select branch, semester and subject.";
    return;
  }
  notes.textContent =
`MR AI B.Tech Academy

Branch: ${branch} – ${btechBranches[branch].name}
Year: ${Math.ceil(Number(sem) / 2)}
Semester: ${sem}
Subject: ${subject}

English:
This subject is part of the B.Tech learning curriculum. Study the fundamental concepts, definitions, principles, worked examples and practical applications. Detailed chapter-wise lessons will be added subject by subject.

తెలుగు:
ఈ విషయం B.Tech పాఠ్యప్రణాళికలో భాగం. ప్రాథమిక భావనలు, నిర్వచనాలు, సూత్రాలు, ఉదాహరణలు మరియు ప్రాక్టికల్ ఉపయోగాలను అధ్యయనం చేయండి. ప్రతి సబ్జెక్టుకు అధ్యాయాల వారీగా వివరమైన పాఠాలు దశలవారీగా జోడించబడతాయి.

Educational note: This is an independent learning resource, not an affiliated or accredited engineering degree.`;
  quiz.innerHTML = `
  <h3>📝 Quick MCQ Test</h3>
  <p>Which is the best way to learn ${subject}?</p>
  <label><input type="radio" name="btechAnswer" value="a"> Memorise titles only</label><br>
  <label><input type="radio" name="btechAnswer" value="b"> Understand concepts and practise problems</label><br>
  <label><input type="radio" name="btechAnswer" value="c"> Skip practical work</label><br>
  <button type="button" onclick="checkBTechAnswer()">Check Answer</button>`;
  result.textContent = "";
}

function checkBTechAnswer() {
  const answer = document.querySelector('input[name="btechAnswer"]:checked');
  document.getElementById("btechResult").textContent =
    !answer ? "Please select an answer." :
    answer.value === "b" ? "✅ Correct! Understanding and practice are important." :
    "❌ Try again. Focus on concepts and practical problem-solving.";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBTechAcademy);
} else {
  initBTechAcademy();
}
