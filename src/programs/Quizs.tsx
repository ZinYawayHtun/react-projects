import { useState } from "react"
import { quizs } from "../assets/quiz"

const Quizs = () => {
  const [startScreen, setStartScreen] = useState<boolean>(true);
  const [resultScreen, setResultScreen] = useState<boolean>(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [score, setScore] = useState<number>(0);
  const currentQuiz = quizs[currentQuizIndex];

  const handleSelectAnswer = (answer: { text: string; correct: boolean }) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answer);
    if (answer.correct) {
      setScore(score + 1);
    } else {
      console.log("Wrong Answer!");
    }

    setTimeout(() => {
      if (currentQuizIndex < quizs.length - 1) {
        setCurrentQuizIndex(currentQuizIndex + 1);
        setSelectedAnswer(null);
      } else {
        setResultScreen(true);
      }
    }, 1500);
  }

  const handleRestart = () => {
    setCurrentQuizIndex(0);
    setScore(0);
    setResultScreen(false);
    setSelectedAnswer(null);
    setStartScreen(false);
  }
  return (
    <div className='flex justify-center items-center h-screen'>
      {startScreen ? (
        <div className="px-10 py-4 rounded-lg bg-slate-800">
          <h1 className="text-white font-semibold text-3xl mb-5">Let's take some quizs</h1>
          <div className="flex justify-center items-center mb-10">
            <button onClick={() => setStartScreen(false)} className="text-sm text-white px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors duration-300">Start Quizs</button>

          </div>
        </div>
      ) : (
        resultScreen ? (
          <div className="px-10 py-4 rounded-lg bg-slate-800">
            <h1 className="text-white font-semibold text-3xl mb-5">Here's your result!</h1>
            <div className="flex flex-col justify-center items-center gap-4 mb-10">
              <p className="text-2xl text-white">Your score is {score} out of {quizs.length}</p>
              <button onClick={handleRestart} className="text-sm text-white px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors duration-300">Restart Quizs</button>
            </div>
          </div>
        ) : (
          <div className='w-full max-w-[500px] bg-slate-800 px-6 py-4 rounded-lg shadow-lg'>
            {currentQuiz &&
              <h1 className='mt-2 text-white text-2xl text-left mb-10'>{currentQuiz.question}</h1>
            }

            <div>

            </div>


            <div className="flex flex-col justify-center items-center gap-4 mb-5">
              {currentQuiz.answers.map((answer, index) => (
                <button onClick={() => handleSelectAnswer(answer)} key={index} className={`w-full px-4 py-2 text-left rounded-lg transition-all duration-300 
        ${selectedAnswer
                    ? (answer.correct ? "bg-green-500 text-white" : "bg-red-500 text-white")
                    : "bg-slate-200 text-black hover:bg-slate-400"
                  }`}>{answer.text}</button>
              ))}
            </div>

            <div className="w-full h-3 bg-slate-100 rounded-full mb-5 relative">
              <div className="absolute h-full top-0 left-0 z-10 bg-green-600 rounded-full transition-all duration-300"
              style={{ width: `${(currentQuizIndex / quizs.length) * 100}%` }}
              ></div>
            </div>

          </div>
        )

      )}

    </div>
  )
}

export default Quizs