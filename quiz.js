// Variable to store quiz data
let quizList = [];

// Read quiz.json and store data in quizList
fetch("/quiz.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not find quiz.json");
    return response.json();
  })
  .then(data => {
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("quiz.json must contain at least one question.");
    }

    quizList = data;
    console.log("quizList:", quizList);
  })
  .catch(error => console.error("Error:", error));
