
// Sample quizzes for the frontend demonstration
const quizzes = [
    {
        id: 1,
        title: "Java Programming",
        description: "Test your Core Java knowledge",
        duration: "10 minutes",
        questions: [
            {
                question: "Which keyword is used to create an object in Java?",
                options: ["class", "new", "this", "static"],
                answer: 1
            },
            {
                question: "Which method is the entry point of a Java program?",
                options: ["start()", "run()", "main()", "execute()"],
                answer: 2
            },
            {
                question: "Which of these is not a primitive data type?",
                options: ["int", "float", "String", "char"],
                answer: 2
            }
        ]
    },
    {
        id: 2,
        title: "Database Management",
        description: "Test your SQL and DBMS knowledge",
        duration: "10 minutes",
        questions: [
            {
                question: "Which SQL command retrieves data?",
                options: ["INSERT", "SELECT", "UPDATE", "DELETE"],
                answer: 1
            },
            {
                question: "Which key uniquely identifies a table row?",
                options: ["Foreign Key", "Primary Key", "Candidate Key", "Alternate Key"],
                answer: 1
            },
            {
                question: "Which command removes a table?",
                options: ["DELETE", "REMOVE", "DROP", "CLEAR"],
                answer: 2
            }
        ]
    },
    {
        id: 3,
        title: "Web Development",
        description: "Test your HTML, CSS and JavaScript knowledge",
        duration: "10 minutes",
        questions: [
            {
                question: "Which language is used to structure web pages?",
                options: ["CSS", "HTML", "Java", "SQL"],
                answer: 1
            },
            {
                question: "Which CSS property changes text color?",
                options: ["font-size", "background", "color", "margin"],
                answer: 2
            },
            {
                question: "Which keyword declares a block-scoped variable in JavaScript?",
                options: ["var", "let", "define", "int"],
                answer: 1
            }
        ]
    }
];

let currentQuiz = null;

// Display available quizzes
function displayQuizzes() {
    const quizList = document.getElementById("quizList");

    quizList.innerHTML = "";

    quizzes.forEach(quiz => {
        const card = document.createElement("div");
        card.className = "quiz-card";

        const title = document.createElement("h3");
        title.textContent = quiz.title;

        const description = document.createElement("p");
        description.textContent = quiz.description;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + quiz.duration;

        const button = document.createElement("button");
        button.textContent = "Start Quiz";
        button.addEventListener("click", () => startQuiz(quiz.id));

        card.append(title, description, duration, button);
        quizList.appendChild(card);
    });
}

// Student login demonstration
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (email.trim() === "" || password.trim() === "") {
        message.textContent = "Please enter your login details.";
        return;
    }

    message.textContent = "Login demo successful! Explore the available quizzes.";
    message.style.color = "green";
});

// Start selected quiz
function startQuiz(quizId) {
    currentQuiz = quizzes.find(quiz => quiz.id === quizId);

    if (!currentQuiz) return;

    document.getElementById("quizTitle").textContent = currentQuiz.title;

    const questionsContainer = document.getElementById("questions");
    questionsContainer.innerHTML = "";

    currentQuiz.questions.forEach((question, index) => {
        const questionDiv = document.createElement("div");
        questionDiv.className = "question";

        const heading = document.createElement("h3");
        heading.textContent = `${index + 1}. ${question.question}`;
        questionDiv.appendChild(heading);

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question${index}`;
            radio.value = optionIndex;
            radio.required = true;
            radio.style.display = "inline";
            radio.style.width = "auto";
            radio.style.marginRight = "10px";

            label.appendChild(radio);
            label.appendChild(document.createTextNode(option));

            questionDiv.appendChild(label);
        });

        questionsContainer.appendChild(questionDiv);
    });

    document.getElementById("result").textContent = "";
    document.getElementById("assessment").classList.remove("hidden");

    document.getElementById("assessment").scrollIntoView({
        behavior: "smooth"
    });
}

// Submit quiz and calculate score
document.getElementById("quizForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (!currentQuiz) return;

    let score = 0;

    currentQuiz.questions.forEach((question, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected && Number(selected.value) === question.answer) {
            score++;
        }
    });

    const total = currentQuiz.questions.length;
    const percentage = Math.round((score / total) * 100);

    const result = document.getElementById("result");

    result.textContent =
        `Assessment Completed! Your Score: ${score}/${total} (${percentage}%)`;

    result.scrollIntoView({ behavior: "smooth" });
});

// Load quizzes when page opens
displayQuizzes();

