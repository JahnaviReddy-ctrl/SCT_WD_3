window.addEventListener("DOMContentLoaded", () => {
  // ✅ Base Questions
  const questions = {
    mcq: [
      { q: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], answer: "Paris" },
      { q: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Saturn"], answer: "Mars" },
      { q: "Fastest land animal?", options: ["Cheetah", "Lion", "Tiger", "Horse"], answer: "Cheetah" },
      { q: "HTML stands for?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperLoop Machine Language", "None"], answer: "HyperText Markup Language" },
      { q: "Largest ocean?", options: ["Pacific", "Atlantic", "Indian", "Arctic"], answer: "Pacific" },
      { q: "Which one is a JavaScript framework?", options: ["React", "Laravel", "Django", "Flask"], answer: "React" },
      { q: "Which year did WW2 end?", options: ["1945", "1939", "1941", "1950"], answer: "1945" },
      { q: "Sun is a?", options: ["Star", "Planet", "Comet", "Asteroid"], answer: "Star" },
      { q: "Which is used to style webpages?", options: ["HTML", "CSS", "JS", "SQL"], answer: "CSS" },
      { q: "Most spoken language?", options: ["English", "Mandarin", "Spanish", "Hindi"], answer: "Mandarin" }
    ],
    single: [
      { q: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci" },
      { q: "Currency of Japan?", answer: "Yen" },
      { q: "Inventor of Telephone?", answer: "Alexander Graham Bell" },
      { q: "First man on Moon?", answer: "Neil Armstrong" },
      { q: "Square root of 144?", answer: "12" },
      { q: "Chemical symbol for water?", answer: "H2O" },
      { q: "Prime Minister of India (2024)?", answer: "Narendra Modi" },
      { q: "National bird of India?", answer: "Peacock" },
      { q: "Fastest internet protocol?", answer: "5G" },
      { q: "Founder of Facebook?", answer: "Mark Zuckerberg" }
    ],
    fill: [
      { q: "Water boils at ___ degrees Celsius.", answer: "100" },
      { q: "The ___ is the powerhouse of the cell.", answer: "mitochondria" },
      { q: "Earth has ___ continents.", answer: "7" },
      { q: "Binary of 2 is ___", answer: "10" },
      { q: "___ is the hardest natural substance.", answer: "Diamond" }
    ]
  };

  let score = 0;

  function updateScore() {
    document.getElementById("score-value").innerText = score;
    if (score === 25) showFinal();
  }

  function showFinal() {
    document.getElementById("final-score").classList.remove("hide");
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    confetti({ particleCount: 200, spread: 70, origin: { y: 0.6 } });
  }

  // 🧠 Load MCQ
  const mcqContainer = document.getElementById("mcq-container");
  questions.mcq.forEach((qObj, index) => {
    const block = document.createElement("div");
    block.className = "question-block";
    const question = document.createElement("p");
    question.innerText = `${index + 1}. ${qObj.q}`;
    block.appendChild(question);

    qObj.options.forEach(opt => {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `mcq-${index}`;
      radio.value = opt;
      radio.addEventListener("change", () => {
        const all = document.getElementsByName(`mcq-${index}`);
        all.forEach(r => r.disabled = true);
        if (radio.value === qObj.answer) {
          radio.parentElement.classList.add("correct");
          score++;
        } else {
          radio.parentElement.classList.add("incorrect");
          all.forEach(r => {
            if (r.value === qObj.answer) {
              r.parentElement.classList.add("correct");
            }
          });
        }
        updateScore();
      });
      label.appendChild(radio);
      label.append(opt);
      block.appendChild(label);
    });
    mcqContainer.appendChild(block);
  });

  // ✍️ Single Answer
  const singleContainer = document.getElementById("single-answer-container");
  questions.single.forEach((qObj, index) => {
    const block = document.createElement("div");
    block.className = "question-block";
    const question = document.createElement("p");
    question.innerText = `${index + 1}. ${qObj.q}`;
    const input = document.createElement("input");
    input.type = "text";
    input.addEventListener("blur", () => {
      input.disabled = true;
      if (input.value.trim().toLowerCase() === qObj.answer.toLowerCase()) {
        input.classList.add("correct");
        score++;
      } else {
        input.classList.add("incorrect");
        const ans = document.createElement("p");
        ans.innerText = `✔️ Correct: ${qObj.answer}`;
        ans.style.color = "green";
        block.appendChild(ans);
      }
      updateScore();
    });
    block.appendChild(question);
    block.appendChild(input);
    singleContainer.appendChild(block);
  });

  // 🕳️ Fill in the Blanks
  const fillContainer = document.getElementById("fill-blanks-container");
  questions.fill.forEach((qObj, index) => {
    const block = document.createElement("div");
    block.className = "question-block";
    const question = document.createElement("p");
    question.innerText = `${index + 1}. ${qObj.q}`;
    const input = document.createElement("input");
    input.type = "text";
    input.addEventListener("blur", () => {
      input.disabled = true;
      if (input.value.trim().toLowerCase() === qObj.answer.toLowerCase()) {
        input.classList.add("correct");
        score++;
      } else {
        input.classList.add("incorrect");
        const ans = document.createElement("p");
        ans.innerText = `✔️ Correct: ${qObj.answer}`;
        ans.style.color = "green";
        block.appendChild(ans);
      }
      updateScore();
    });
    block.appendChild(question);
    block.appendChild(input);
    fillContainer.appendChild(block);
  });

  // 🎨 Theme Toggle
  const themeSelect = document.getElementById("theme");
  themeSelect.addEventListener("change", () => {
    document.body.classList.toggle("dark-theme", themeSelect.value === "dark");
  });

  // ⚙️ Settings Panel Toggle
  const settingsBtn = document.getElementById("settings-btn");
  const settingsPanel = document.getElementById("settings-panel");
  const closeSettings = document.getElementById("close-settings");

  settingsBtn.addEventListener("click", () => {
    settingsPanel.classList.remove("hide");
  });

  closeSettings.addEventListener("click", () => {
    settingsPanel.classList.add("hide");
  });
});
