// Quiz data with keys EXACTLY matching your category links
const quizData = {
  "Java Basics and Identifiers": [
{
  question: "What is the correct way to declare a Java main method?",
  options: [
    "public static void Main(String[] args)",
    "public void main(String args)",
    "public static void main(String[] args)",
    "private static void main(String args[])"
  ],
  answer: 2
},
{
  question: "Which of the following is NOT a valid Java identifier?",
  options: [
    "_myVar",
    "2ndVariable",
    "$amount",
    "myVariable123"
  ],
  answer: 1
},
{
  question: "Which of the following statements about Java is correct?",
  options: [
    "Java is not case-sensitive",
    "Variable names in Java can start with a number",
    "Java identifiers are case-sensitive",
    "Java allows spaces in variable names"
  ],
  answer: 2
},

{
  question: "Which of the following is NOT a valid Java keyword?",
  options: [
    "class",
    "define",
    "this",
    "final"
  ],
  answer: 1
},
{
  question: "How many keywords are there in Java (as of Java 17)?",
  options: [
    "32",
    "48",
    "50",
    "52"
  ],
  answer: 3
},
{
  question: "Which of the following is a valid way to declare a variable name in Java?",
  options: [
    "int 1count = 5;",
    "int $count = 5;",
    "int count-1 = 5;",
    "int class = 5;"
  ],
  answer: 1
},

{
  question: "Which statement about Java identifiers is FALSE?",
  options: [
    "Identifiers are case-sensitive",
    "Identifiers can contain spaces",
    "Identifiers can begin with _ or $",
    "Identifiers cannot be Java keywords"
  ],
  answer: 1
},
{
  question: "Which of the following is a valid variable declaration in Java?",
  options: [
    "int my-var = 10;",
    "int 123var = 10;",
    "int my_var = 10;",
    "int public = 10;"
  ],
  answer: 2
},

{
  question: "What will happen if you use a Java keyword as an identifier?",
  options: [
    "Compilation Error",
    "No Error",
    "Runtime Error",
    "The keyword will be ignored"
  ],
  answer: 0
},
{
  question: "Which of the following is a valid identifier in Java?",
  options: [
    "123abc",
    "@value",
    "myVariable",
    "void"
  ],
  answer: 2
}

  ],
  "Variables and Operators": [
    {
      question: "Which operator is used for addition?",
      options: ["+", "-", "*", "/"],
      answer: 0
    }
  ],
  "Control Statements and Loops": [
    {
      question: "Which statement exits a loop?",
      options: ["continue", "exit", "break", "return"],
      answer: 2
    }
  ],
  "Methods": [
    {
      question: "Which keyword defines a method?",
      options: ["function", "void", "proc", "method"],
      answer: 1
    }
  ],
  "Java Arrays": [
    {
      question: "How do you declare an array?",
      options: ["int arr[];", "array int[];", "int[] array;", "arr int[];"],
      answer: 0
    }
  ]
};

// Get category from URL
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');

// Get container and questions
const container = document.getElementById('quiz-container');
const questions = quizData[category] || [];
const userAnswers = {};

// Update quiz title
if (document.getElementById('quiz-title')) {
  document.getElementById('quiz-title').innerText = category + " Quiz";
}

// Render questions
function renderQuiz() {
  if (questions.length === 0) {
    container.innerHTML = `<p>No questions found for this category.</p>`;
    return;
  }

  container.innerHTML = questions.map((q, i) => `
    <div class="question">
      <h3>Q${i + 1}. ${q.question}</h3>
      ${q.options.map((opt, j) => `
        <div class="option" onclick="selectOption(${i}, ${j}, this)">${opt}</div>
      `).join('')}
      <div id="correct-${i}" class="correct-answer"></div>
    </div>
  `).join('');
}

// Handle option selection
function selectOption(qIndex, optIndex, element) {
  const q = questions[qIndex];
  const allOptions = element.parentNode.querySelectorAll('.option');
  allOptions.forEach(opt => opt.classList.remove('correct', 'wrong'));

  if (optIndex === q.answer) {
    element.classList.add('correct');
    document.getElementById(`correct-${qIndex}`).textContent = "";
  } else {
    element.classList.add('wrong');
    document.getElementById(`correct-${qIndex}`).textContent = `✔ Correct: ${q.options[q.answer]}`;
  }

  userAnswers[qIndex] = optIndex;
}

// Submit quiz
function submitQuiz() {
  let correct = 0;
  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) correct++;
  });

  localStorage.setItem('quizResult', JSON.stringify({
    correct: correct,
    total: questions.length
  }));

  location.href = 'result.html';
}

// Initialize
if (container) renderQuiz();
