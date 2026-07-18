const questions = [
  {
    "question": "Swaminathan saw a change in his father just ______ before his examinations.",
    "options": [
      "one month",
      "one week",
      "two weeks",
      "two days"
    ],
    "answer": "two weeks"
  },
  {
    "question": "When the Taluk Office gong struck nine, it was expected that",
    "options": [
      "Swaminathan would continue studying",
      "Swaminathan would go to bed",
      "Swaminathan would play outside",
      "Swaminathan would visit his grandmother"
    ],
    "answer": "Swaminathan would go to bed"
  },
  {
    "question": "When the clerk received the gift of brinjals from Mani, he was",
    "options": [
      "angry",
      "surprised",
      "worried",
      "pleased"
    ],
    "answer": "pleased"
  },
  {
    "question": "Which word comes closest to the meaning of 'amiable'?",
    "options": [
      "strict",
      "clever",
      "good-natured",
      "lazy"
    ],
    "answer": "good-natured"
  },
  {
    "question": "Swaminathan felt that the mapmakers found out the shapes of countries by",
    "options": [
      "using ships",
      "using aeroplanes",
      "using telescopes",
      "standing at a high place and looking down"
    ],
    "answer": "standing at a high place and looking down"
  },
  {
    "question": "Swaminathan's father wanted him to",
    "options": [
      "play with friends",
      "visit his granny",
      "study seriously",
      "watch television"
    ],
    "answer": "study seriously"
  },
  {
    "question": "Mani visited the school clerk because",
    "options": [
      "he wanted to borrow books",
      "he wanted to know the examination questions",
      "he wanted to invite him home",
      "he wanted to complain about the teacher"
    ],
    "answer": "he wanted to know the examination questions"
  },
  {
    "question": "Mani took ________ as a gift to the school clerk.",
    "options": [
      "Mangoes",
      "Apples",
      "Brinjals",
      "Bananas"
    ],
    "answer": "Brinjals"
  },
  {
    "question": "The students believed that the school clerk knew",
    "options": [
      "all the teachers",
      "all the question papers",
      "all the students",
      "all the answers"
    ],
    "answer": "all the question papers"
  },
  {
    "question": "Swaminathan copied the map of",
    "options": [
      "India",
      "Asia",
      "Europe",
      "Africa"
    ],
    "answer": "Europe"
  }  
];


// Fisher-Yates Shuffle Function
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

// Shuffle the initial list of questions
shuffle(questions);

const quiz = document.getElementById('quiz');

// Render questions to the DOM
questions.forEach((q, i) => {
  let opts = [...q.options];
  shuffle(opts);
  
  let h = `<div class="question" id="q${i}"><h3>${i + 1}. ${q.question}</h3>`;
  
  h += `<div class="options-container">`;
  opts.forEach(o => h += `<label><input type="radio" name="q${i}" value="${o}"> ${o}</label>`);
  h += `</div>`;
  
  h += '</div>';
  
  quiz.innerHTML += h;
});

// Handle Quiz Submission
document.getElementById('submitBtn').onclick = () => {
  let score = 0;
  
  questions.forEach((q, i) => {
    const box = document.getElementById('q' + i);
    box.classList.remove('correct', 'wrong');
    
    let old = box.querySelector('.answer');
    if (old) old.remove();
    
    let s = document.querySelector(`input[name=q${i}]:checked`);
    
    if (s && s.value === q.answer) {
      score++;
      box.classList.add('correct');
    } else {
      box.classList.add('wrong');
      box.insertAdjacentHTML('beforeend', `<div class='answer'>Correct Answer: ${q.answer}</div>`);
    }
  });
  
  // Display Results and Smooth Scroll to Bottom
  document.getElementById('result').innerHTML = `<h2>Quiz Completed</h2><h3>Your Score : ${score} / ${questions.length}</h3>`;
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth'
  });
};