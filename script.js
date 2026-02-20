// Main database of questions
const questionsDatabase = [
    {
        name: "Geography",
        icon: "🌍",
        questions: [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "What is the capital of Egypt?",
                options: ["Alexandria", "Cairo", "Giza", "Luxor"],
                correct: 1
            },
            {
                question: "What is the capital of Japan?",
                options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
                correct: 2
            },
            {
                question: "What is the capital of Italy?",
                options: ["Rome", "Milan", "Venice", "Naples"],
                correct: 0
            },
            {
                question: "What is the capital of Brazil?",
                options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
                correct: 2
            },
            {
                question: "What is the largest desert in the world?",
                options: ["Sahara", "Arabian", "Gobi", "Kalahari"],
                correct: 0
            },
            {
                question: "What is the longest river in the world?",
                options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
                correct: 1
            },
            {
                question: "Which country has the most population?",
                options: ["India", "USA", "China", "Indonesia"],
                correct: 2
            },
            {
                question: "What is the smallest continent?",
                options: ["Europe", "Antarctica", "Australia", "South America"],
                correct: 2
            },
            {
                question: "Which ocean is the largest?",
                options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                correct: 3
            }
        ]
    },
    {
        name: "Programming",
        icon: "💻",
        questions: [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correct: 0
            },
            {
                question: "Which language runs in a web browser?",
                options: ["Java", "C++", "Python", "JavaScript"],
                correct: 3
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Cascading Style Sheets",
                    "Creative Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 1
            },
            {
                question: "Which company developed JavaScript?",
                options: ["Microsoft", "Apple", "Netscape", "Google"],
                correct: 2
            },
            {
                question: "What is the correct file extension for Python files?",
                options: [".py", ".python", ".pt", ".pyt"],
                correct: 0
            },
            {
                question: "Which symbol is used for comments in JavaScript?",
                options: ["//", "/* */", "#", "Both // and /* */"],
                correct: 3
            },
            {
                question: "What does SQL stand for?",
                options: [
                    "Structured Question Language",
                    "Structured Query Language",
                    "Simple Query Language",
                    "Standard Query Language"
                ],
                correct: 1
            },
            {
                question: "Which of these is a JavaScript framework?",
                options: ["Django", "Flask", "React", "Laravel"],
                correct: 2
            },
            {
                question: "What is the output of 2 + '2' in JavaScript?",
                options: ["4", "22", "Error", "undefined"],
                correct: 1
            },
            {
                question: "Which tag is used for JavaScript in HTML?",
                options: ["<js>", "<javascript>", "<script>", "<code>"],
                correct: 2
            }
        ]
    },
    {
        name: "Science",
        icon: "🔬",
        questions: [
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "How many planets are in our solar system?",
                options: ["7", "8", "9", "10"],
                correct: 1
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correct: 2
            },
            {
                question: "What is the chemical symbol for water?",
                options: ["O2", "CO2", "H2O", "NaCl"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest organ in the human body?",
                options: ["Heart", "Brain", "Liver", "Skin"],
                correct: 3
            },
            {
                question: "How many bones are in the adult human body?",
                options: ["206", "208", "210", "212"],
                correct: 0
            },
            {
                question: "What is the fastest land animal?",
                options: ["Lion", "Cheetah", "Leopard", "Tiger"],
                correct: 1
            },
            {
                question: "What gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                correct: 1
            },
            {
                question: "What is the boiling point of water?",
                options: ["90°C", "100°C", "110°C", "120°C"],
                correct: 1
            }
        ]
    },
    {
        name: "History",
        icon: "📜",
        questions: [
            {
                question: "Who was the first Egyptian president?",
                options: ["Gamal Abdel Nasser", "Anwar Sadat", "Muhammad Naguib", "Hosni Mubarak"],
                correct: 2
            },
            {
                question: "When did Egypt gain independence?",
                options: ["1922", "1952", "1956", "1973"],
                correct: 0
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correct: 2
            },
            {
                question: "Who was the first president of the United States?",
                options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],
                correct: 2
            },
            {
                question: "The Great Wall of China was built primarily to protect against?",
                options: ["Floods", "Invasions", "Earthquakes", "Wild animals"],
                correct: 1
            },
            {
                question: "Who discovered America in 1492?",
                options: ["Marco Polo", "Christopher Columbus", "Ferdinand Magellan", "Vasco da Gama"],
                correct: 1
            },
            {
                question: "The pyramids of Giza are located in which country?",
                options: ["Sudan", "Egypt", "Mexico", "Peru"],
                correct: 1
            },
            {
                question: "Who was the first man to walk on the moon?",
                options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"],
                correct: 1
            },
            {
                question: "When did the Berlin Wall fall?",
                options: ["1987", "1988", "1989", "1990"],
                correct: 2
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
                correct: 1
            }
        ]
    },
    {
        name: "Mathematics",
        icon: "🧮",
        questions: [
            {
                question: "What is the value of Pi (π) approximately?",
                options: ["3.14", "3.41", "3.24", "3.54"],
                correct: 0
            },
            {
                question: "What is the square root of 144?",
                options: ["10", "11", "12", "13"],
                correct: 2
            },
            {
                question: "What is 15 × 3?",
                options: ["30", "45", "50", "60"],
                correct: 1
            },
            {
                question: "What is 100 ÷ 4?",
                options: ["20", "25", "30", "35"],
                correct: 1
            },
            {
                question: "What is 7 × 8?",
                options: ["48", "54", "56", "62"],
                correct: 2
            },
            {
                question: "What is the result of 2 + 2 × 2?",
                options: ["6", "8", "4", "2"],
                correct: 0
            },
            {
                question: "What is 25% of 200?",
                options: ["25", "50", "75", "100"],
                correct: 1
            },
            {
                question: "What is the next prime number after 7?",
                options: ["8", "9", "10", "11"],
                correct: 3
            },
            {
                question: "What is 2 to the power of 5?",
                options: ["16", "32", "64", "128"],
                correct: 1
            },
            {
                question: "What is the square of 9?",
                options: ["18", "27", "81", "99"],
                correct: 2
            }
        ]
    },
    {
        name: "General Knowledge",
        icon: "📚",
        questions: [
            {
                question: "How many colors are in a rainbow?",
                options: ["5", "6", "7", "8"],
                correct: 2
            },
            {
                question: "Which animal is known as the 'King of the Jungle'?",
                options: ["Tiger", "Elephant", "Lion", "Gorilla"],
                correct: 2
            },
            {
                question: "How many days are in a leap year?",
                options: ["365", "366", "364", "367"],
                correct: 1
            },
            {
                question: "What is the smallest prime number?",
                options: ["0", "1", "2", "3"],
                correct: 2
            },
            {
                question: "Which month has 28 days?",
                options: ["January", "February", "March", "All months"],
                correct: 3
            },
            {
                question: "How many continents are there?",
                options: ["5", "6", "7", "8"],
                correct: 2
            },
            {
                question: "What is the largest mammal?",
                options: ["Elephant", "Giraffe", "Blue Whale", "Hippopotamus"],
                correct: 2
            },
            {
                question: "Which language has the most speakers?",
                options: ["English", "Spanish", "Mandarin", "Hindi"],
                correct: 2
            },
            {
                question: "What is the national animal of Egypt?",
                options: ["Lion", "Eagle", "Falcon", "Camel"],
                correct: 1
            },
            {
                question: "How many letters are in the English alphabet?",
                options: ["24", "25", "26", "27"],
                correct: 2
            }
        ]
    }
];

// DOM Elements
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreSpan = document.getElementById('score');
const totalQuestionsSpan = document.getElementById('total-questions');
const finalScoreSpan = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');

// State variables
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let quizCompleted = false;
let showingResults = false;

// set number of Questions = 5
const QUESTIONS_PER_QUIZ = 5;

// Function to collect all questions from all categories
function getAllQuestions() {
    let allQuestions = [];
    questionsDatabase.forEach(category => {
        const categoryQuestions = category.questions.map(q => ({
            ...q,
            category: category.name,
            categoryIcon: category.icon
        }));
        allQuestions = [...allQuestions, ...categoryQuestions];
    });
    return allQuestions;
}

// Function to get random questions
function getRandomQuestions(count) {
    const allQuestions = getAllQuestions();
    
    // Shuffle the questions randomly
    for (let i = allQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }
    
    //Select the first 'count' number of questions from the list
    return allQuestions.slice(0, count);
}

// Initialize the quiz
function initQuiz() {
    // Hide the result and show the quiz
    resultContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    
    // chose random question
    currentQuestions = getRandomQuestions(QUESTIONS_PER_QUIZ);
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    quizCompleted = false;
    showingResults = false;
    
    // update question count
    totalQuestionsSpan.textContent = currentQuestions.length;
    
    // Reset the score and clear the result message
    scoreSpan.textContent = '0';
    finalScoreSpan.textContent = '0';
    resultMessage.textContent = '';
    
    // Load first question
    loadQuestion();
}

// Load current question
function loadQuestion() {
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Get current question
    const question = currentQuestions[currentQuestionIndex];
    
    // Update question counter
    const questionCounter = document.getElementById('question-counter');
    if (questionCounter) {
        questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    }
    
    // Add category badge and question 
    questionText.innerHTML = `
        <div class="question-header">
        <span class="question-number">Q${currentQuestionIndex + 1} / </span>
            <span class="category-badge">${question.categoryIcon} ${question.category}</span>
            
        </div>
        <span class="question-text">${question.question}</span>
    `;
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.dataset.index = index;
        
        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        // Add click event
        optionDiv.addEventListener('click', () => selectOption(index));
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update button visibility
    updateButtons();
}

// Handle option selection
function selectOption(optionIndex) {
    // Don't allow selection if quiz is completed or showing results
    if (quizCompleted || showingResults) return;
    
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    const selectedOption = document.querySelector(`.option[data-index="${optionIndex}"]`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
    
    // Save user answer
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Enable next button if an option is selected
    nextBtn.disabled = false;
}

// Move to next question
function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

// Update button visibility and state
function updateButtons() {
    // Show/hide next and submit buttons
    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }
    
    // Disable next button if no answer selected for current question
    nextBtn.disabled = userAnswers[currentQuestionIndex] === null;
}

// Calculate score
function calculateScore() {
    score = 0;
    currentQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    updateScore();
}

// Update score display
function updateScore() {
    scoreSpan.textContent = score;
}

// Submit quiz and show results
function submitQuiz() {
    quizCompleted = true;
    showingResults = true;
    
    // Calculate final score
    calculateScore();
    
    // Update result container
    finalScoreSpan.textContent = `${score}/${currentQuestions.length}`;
    
    // Set result message based on score
    const percentage = (score / currentQuestions.length) * 100;
    if (percentage >= 80) {
        resultMessage.textContent = "Excellent! 🎉 You're a genius!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good job! 👍 Well done!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! 💪 Keep practicing!";
    } else {
        resultMessage.textContent = "Better luck next time! 🌟 You'll do better!";
    }
    
    // Show correct/wrong answers
    showAnswers();
    
    // Hide quiz container, show result container after a short delay
    setTimeout(() => {
        quizContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');
    }, 500);
}

// Show correct and wrong answers
function showAnswers() {
    // First, disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.add('disabled');
        opt.style.pointerEvents = 'none';
    });
    
    // Then highlight correct and wrong answers for current question
    const question = currentQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Highlight correct answer
    if (options[question.correct]) {
        options[question.correct].classList.add('correct');
    }
    
    // If user answered and it's wrong, highlight their answer
    if (userAnswers[currentQuestionIndex] !== null && 
        userAnswers[currentQuestionIndex] !== question.correct) {
        const wrongOption = options[userAnswers[currentQuestionIndex]];
        if (wrongOption) {
            wrongOption.classList.add('wrong');
        }
    }
}

// Restart quiz
function restartQuiz() {
    initQuiz();
}

// Event Listeners
nextBtn.addEventListener('click', nextQuestion);
submitBtn.addEventListener('click', submitQuiz);
restartBtn.addEventListener('click', restartQuiz);

// Initialize the quiz when page loads
document.addEventListener('DOMContentLoaded', initQuiz);