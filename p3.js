  // ----- Selecting Elements -----
    const questionText = document.getElementById("questionText");
    const optionsList = document.getElementById("optionsList");
    const submitBtn = document.getElementById("submitBtn");
    const resultBox = document.getElementById("resultBox");

    // ----- Quiz Questions -----
    const questions = [
      {
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "HyperTool Multi Language",
          "Hyperlinks and Text Markup Language",
          "Home Tool Markup Language"
        ],
        answer: 0
      },
      {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 1
      },
      {
        question: "Which language runs in a web browser?",
        options: ["Python", "C++", "JavaScript", "Java"],
        answer: 2
      },
      {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<script>", "<css>", "<style>", "<link>"],
        answer: 2
      },
      {
        question: "Which company developed JavaScript?",
        options: ["Netscape", "Google", "Microsoft", "Apple"],
        answer: 0
      }
    ];

    // ----- Load Previous Progress -----
    let currentIndex = parseInt(sessionStorage.getItem("currentQuestion")) || 0;
    let score = parseInt(localStorage.getItem("quizScore")) || 0;

    // ----- Render Question Dynamically -----
    function loadQuestion() {
      if (currentIndex >= questions.length) {
        showResult();
        return;
      }

      const currentQ = questions[currentIndex];
      questionText.textContent = `${currentIndex + 1}. ${currentQ.question}`;

      optionsList.innerHTML = "";
      currentQ.options.forEach((option, i) => {
        const li = document.createElement("li");
        li.textContent = option;
        li.addEventListener("click", () => selectOption(li));
        optionsList.appendChild(li);
      });

      resultBox.textContent = "";
    }

    // ----- Highlight Selected Answer -----
    function selectOption(selectedLi) {
      const allOptions = optionsList.querySelectorAll("li");
      allOptions.forEach(li => li.classList.remove("selected"));
      selectedLi.classList.add("selected");
    }

    // ----- Submit and Check Answer -----
    submitBtn.addEventListener("click", () => {
      const selected = optionsList.querySelector(".selected");

      if (!selected) {
        alert("Please select an option!");
        return;
      }

      const selectedText = selected.textContent;
      const correctAnswer = questions[currentIndex].options[
        questions[currentIndex].answer
      ];

      if (selectedText === correctAnswer) {
        score++;
        localStorage.setItem("quizScore", score);
      }

      currentIndex++;
      sessionStorage.setItem("currentQuestion", currentIndex);
      loadQuestion();
    });

    // ----- Show Final Result -----
    function showResult() {
      questionText.textContent = "Quiz Completed!";
      optionsList.innerHTML = "";
      submitBtn.style.display = "none";
      resultBox.textContent = `Your Score: ${score} / ${questions.length}`;
      localStorage.removeItem("quizScore");
      sessionStorage.removeItem("currentQuestion");
    }

    // Initial Load
    loadQuestion();