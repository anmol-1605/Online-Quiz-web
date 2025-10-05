const quizData = {
  science: [
    {
      question: "What planet is known as the Red Planet?",
      answers: ["Earth", "Mars", "Jupiter", "Venus"],
      correct: 1
    },
    {
      question: "What is the chemical symbol for water?",
      answers: ["H2O", "O2", "CO2", "NaCl"],
      correct: 0
    },
    {
      question: "What gas do plants absorb from the atmosphere?",
      answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
      correct: 2
    },
    {
      question: "How many bones does an adult human have?",
      answers: ["206", "201", "198", "210"],
      correct: 0
    },
    {
      question: "What is the process by which plants make food called?",
      answers: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
      correct: 1
    }
  ],
  history: [
    {
      question: "Who was the first President of the United States?",
      answers: ["George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"],
      correct: 0
    },
    {
      question: "In which year did World War II end?",
      answers: ["1945", "1939", "1918", "1965"],
      correct: 0
    },
    {
      question: "Where were the ancient Olympic Games held?",
      answers: ["Rome", "Athens", "Olympia", "Sparta"],
      correct: 2
    },
    {
      question: "Who discovered America in 1492?",
      answers: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "Marco Polo"],
      correct: 0
    },
    {
      question: "Which empire was ruled by Julius Caesar?",
      answers: ["Roman Empire", "Ottoman Empire", "Mongol Empire", "Egyptian Empire"],
      correct: 0
    }
  ],
  sports: [
    {
      question: "How many players are there in a football (soccer) team on the field?",
      answers: ["9", "10", "11", "12"],
      correct: 2
    },
    {
      question: "Who has won the most Grand Slam titles in tennis?",
      answers: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Serena Williams"],
      correct: 1
    },
    {
      question: "In which sport is the term 'home run' used?",
      answers: ["Cricket", "Baseball", "Football", "Hockey"],
      correct: 1
    },
    {
      question: "The Olympics are held every how many years?",
      answers: ["2", "3", "4", "5"],
      correct: 2
    },
    {
      question: "What color card is shown for a serious offense in soccer?",
      answers: ["Yellow", "Red", "Green", "Blue"],
      correct: 1
    }
  ]
};

let currentQuestionIndex = 0;
let selectedCategory = '';
let score = 0;
let userAnswers = [];

function startQuiz() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  selectedCategory = document.getElementById('category').value;

  if (!username || !password || !selectedCategory) {
    alert('Please fill in all fields!');
    return;
  }

  document.getElementById('login-container').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  document.getElementById('quiz-category').textContent = selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);

  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  showQuestion();
}

function showQuestion() {
  const questionData = quizData[selectedCategory][currentQuestionIndex];
  const container = document.getElementById('question-container');
  container.innerHTML = '';

  const questionEl = document.createElement('div');
  questionEl.classList.add('quiz-question');
  questionEl.textContent = `Q${currentQuestionIndex + 1}: ${questionData.question}`;
  container.appendChild(questionEl);

  const answersEl = document.createElement('div');
  answersEl.classList.add('answers');
  questionData.answers.forEach((answer, index) => {
    const label = document.createElement('label');
    label.innerHTML = `
      <input type="radio" name="answer" value="${index}" />
      ${answer}
    `;
    answersEl.appendChild(label);
  });
  container.appendChild(answersEl);

  const nextBtn = document.getElementById('next-btn');
  nextBtn.style.display = 'inline-block';
  nextBtn.textContent = currentQuestionIndex < quizData[selectedCategory].length - 1 ? 'Next' : 'Finish';
}

function nextQuestion() {
  const selectedAnswer = document.querySelector('input[name="answer"]:checked');
  if (!selectedAnswer) {
    alert('Please select an answer!');
    return;
  }

  const answerValue = parseInt(selectedAnswer.value);
  userAnswers[currentQuestionIndex] = answerValue;

  if (answerValue === quizData[selectedCategory][currentQuestionIndex].correct) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < quizData[selectedCategory].length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quiz-container').style.display = 'none';
  const resultContainer = document.getElementById('result-container');
  resultContainer.style.display = 'block';

  document.getElementById('score').innerHTML = `<h3>Your Score: ${score} out of ${quizData[selectedCategory].length}</h3>`;

  let reviewHTML = '';
  quizData[selectedCategory].forEach((q, i) => {
    reviewHTML += `<div class="quiz-question">Q${i + 1}: ${q.question}</div>`;
    q.answers.forEach((ans, index) => {
      let className = '';
      if (index === q.correct) {
        className = 'correct-answer';
      }
      if (userAnswers[i] === index && userAnswers[i] !== q.correct) {
        className = 'incorrect-answer';
      }
      reviewHTML += `<div class="${className}">${ans}</div>`;
    });
  });
  document.getElementById('answer-review').innerHTML = reviewHTML;
}

function restartQuiz() {
  document.getElementById('result-container').style.display = 'none';
  document.getElementById('login-container').style.display = 'block';
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  document.getElementById('category').value = '';
}
