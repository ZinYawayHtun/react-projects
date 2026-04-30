interface QuizProps {
    id: string;
    question: string;
    answers: {
        text: string;
        correct: boolean;
    }[];
}

export const quizs: QuizProps[] = [
  {
    id: "1",
    question: "What is the fruit which has yellow?",
    answers: [
      { text: "Apple", correct: false },
      { text: "Orange", correct: false },
      { text: "Banana", correct: true },
      { text: "Lime", correct: false },
    ],
  },
  {
    id: "2",
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false },
    ],
  },
  {
    id: "3",
    question: "What is the largest animal in the world?",
    answers: [
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Shark", correct: false },
    ],
  },
  {
    id: "4",
    question: "How many colors are there in a rainbow?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],
  },
  {
    id: "5",
    question: "Which programming language is known as the language of the web?",
    answers: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
    ],
  },
];