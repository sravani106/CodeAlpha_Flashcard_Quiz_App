// Flashcards Array
let flashcards = [

  {
    question: "What is HTML?",
    answer: "HTML is used to structure webpages."
  },

  {
    question: "What is CSS?",
    answer: "CSS is used for styling webpages."
  },

  {
    question: "What is JavaScript?",
    answer: "JavaScript adds interactivity to websites."
  }

];

// Current flashcard index
let currentIndex = 0;

// Select Elements
const question = document.getElementById("question");
const answer = document.getElementById("answer");

const showBtn = document.getElementById("showBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const addBtn = document.getElementById("addBtn");

const newQuestion =
document.getElementById("newQuestion");

const newAnswer =
document.getElementById("newAnswer");

// Load Flashcard
function loadFlashcard(){

  question.textContent =
  flashcards[currentIndex].question;

  answer.textContent =
  flashcards[currentIndex].answer;

  answer.classList.add("hidden");

  showBtn.textContent = "Show Answer";
}

// Show/Hide Answer
showBtn.addEventListener("click", () => {

  answer.classList.toggle("hidden");

  if(answer.classList.contains("hidden")){
    showBtn.textContent = "Show Answer";
  }else{
    showBtn.textContent = "Hide Answer";
  }
});

// Next Flashcard
nextBtn.addEventListener("click", () => {

  currentIndex++;

  if(currentIndex >= flashcards.length){
    currentIndex = 0;
  }

  loadFlashcard();
});

// Previous Flashcard
prevBtn.addEventListener("click", () => {

  currentIndex--;

  if(currentIndex < 0){
    currentIndex = flashcards.length - 1;
  }

  loadFlashcard();
});

// Add Flashcard
addBtn.addEventListener("click", () => {

  const questionValue = newQuestion.value.trim();

  const answerValue = newAnswer.value.trim();

  if(questionValue === "" || answerValue === ""){
    alert("Please fill all fields");
    return;
  }

  flashcards.push({
    question: questionValue,
    answer: answerValue
  });

  newQuestion.value = "";
  newAnswer.value = "";

  alert("Flashcard Added Successfully!");
});

// Initial Load
loadFlashcard();