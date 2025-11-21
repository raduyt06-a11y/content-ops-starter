import * as React from 'react';
import classNames from 'classnames';

interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
    {
        question: "În ce an a avut loc dezastrul nuclear de la Fukushima?",
        options: ["2009", "2010", "2011", "2012"],
        correctAnswer: 2,
        explanation: "Dezastrul de la Fukushima a avut loc pe 11 martie 2011."
    },
    {
        question: "Ce eveniment natural a cauzat dezastrul de la Fukushima?",
        options: ["Erupție vulcanică", "Cutremur și tsunami", "Tornadă", "Inundații"],
        correctAnswer: 1,
        explanation: "Un cutremur puternic de magnitudine 9.0 urmat de un tsunami devastator au cauzat dezastrul."
    },
    {
        question: "Câte reactoare nucleare au fost afectate la centrala Fukushima Daiichi?",
        options: ["2 reactoare", "3 reactoare", "4 reactoare", "6 reactoare"],
        correctAnswer: 2,
        explanation: "Patru dintre cele șase reactoare ale centralei au fost grav afectate."
    },
    {
        question: "Ce nivel pe scara INES a atins dezastrul de la Fukushima?",
        options: ["Nivel 5", "Nivel 6", "Nivel 7", "Nivel 8"],
        correctAnswer: 2,
        explanation: "A fost clasificat ca nivel 7, cel mai înalt nivel pe Scara Internațională de Evaluare a Evenimentelor Nucleare."
    },
    {
        question: "Câți oameni au fost evacuați din zonele din jurul centralei?",
        options: ["Aproximativ 50,000", "Aproximativ 100,000", "Aproximativ 160,000", "Aproximativ 250,000"],
        correctAnswer: 2,
        explanation: "Aproximativ 160,000 de persoane au fost evacuate din zona de excludere de 20 km în jurul centralei."
    },
    {
        question: "Ce problemă majoră a apărut după oprirea reactoarelor?",
        options: ["Lipsa de combustibil", "Supraîncălzirea miezului", "Explozia clădirii", "Contaminarea aerului"],
        correctAnswer: 1,
        explanation: "După oprirea reacțiilor, lipsa de răcire a dus la supraîncălzirea și topirea parțială a miezului reactoarelor."
    },
    {
        question: "Ce gaz radioactiv a fost eliberat în atmosferă?",
        options: ["Oxigen radioactiv", "Azot radioactiv", "Hidrogen radioactiv", "Xenon radioactiv"],
        correctAnswer: 2,
        explanation: "Hidrogenul radioactiv produs în timpul reacțiilor a fost eliberat, cauzând explozii în clădirile reactoarelor."
    },
    {
        question: "Cât timp se estimează că va dura dezafectarea completă a centralei?",
        options: ["10-20 ani", "30-40 ani", "50-60 ani", "80-100 ani"],
        correctAnswer: 1,
        explanation: "Se estimează că dezafectarea completă va dura între 30 și 40 de ani sau chiar mai mult."
    },
    {
        question: "Ce companie operează centrala nucleară Fukushima Daiichi?",
        options: ["Toshiba", "TEPCO", "Hitachi", "Mitsubishi"],
        correctAnswer: 1,
        explanation: "Tokyo Electric Power Company (TEPCO) este compania care operează centrala."
    },
    {
        question: "Câte decese directe au fost cauzate de radiația nucleară?",
        options: ["Peste 100", "Aproximativ 50", "Mai puțin de 10", "Niciuna confirmată imediat"],
        correctAnswer: 3,
        explanation: "Deși dezastrul a avut un impact uriaș, nu au fost raportate decese imediate cauzate direct de radiație. Majoritatea deceselor au fost cauzate de evacuare și tsunami."
    }
];

export default function QuizBlock(props) {
    const { elementId, className } = props;
    const [currentQuestion, setCurrentQuestion] = React.useState(0);
    const [selectedAnswers, setSelectedAnswers] = React.useState<number[]>(new Array(QUIZ_QUESTIONS.length).fill(-1));
    const [showResults, setShowResults] = React.useState(false);
    const [showExplanation, setShowExplanation] = React.useState(false);

    const handleAnswerSelect = (answerIndex: number) => {
        const newAnswers = [...selectedAnswers];
        newAnswers[currentQuestion] = answerIndex;
        setSelectedAnswers(newAnswers);
        setShowExplanation(false);
    };

    const handleNext = () => {
        if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setShowExplanation(false);
        } else {
            setShowResults(true);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
            setShowExplanation(false);
        }
    };

    const handleCheckAnswer = () => {
        setShowExplanation(true);
    };

    const handleRestart = () => {
        setCurrentQuestion(0);
        setSelectedAnswers(new Array(QUIZ_QUESTIONS.length).fill(-1));
        setShowResults(false);
        setShowExplanation(false);
    };

    const calculateScore = () => {
        return selectedAnswers.reduce((score, answer, index) => {
            return answer === QUIZ_QUESTIONS[index].correctAnswer ? score + 1 : score;
        }, 0);
    };

    const currentQ = QUIZ_QUESTIONS[currentQuestion];
    const isAnswered = selectedAnswers[currentQuestion] !== -1;
    const isCorrect = selectedAnswers[currentQuestion] === currentQ.correctAnswer;

    if (showResults) {
        const score = calculateScore();
        const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);

        return (
            <div
                id={elementId || null}
                className={classNames('sb-component', 'sb-component-block', 'sb-component-quiz-block', className)}
            >
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                        <h3 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
                            Rezultate Quiz
                        </h3>

                        <div className="text-center mb-8">
                            <div className="text-6xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                                {score} / {QUIZ_QUESTIONS.length}
                            </div>
                            <div className="text-2xl text-gray-700 dark:text-gray-300">
                                {percentage}% Correct
                            </div>
                        </div>

                        <div className="mb-6 p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
                            <div className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                                Evaluare:
                            </div>
                            <div className="text-gray-700 dark:text-gray-300">
                                {percentage >= 90 && "Excelent! Ai cunoștințe foarte bune despre dezastrul de la Fukushima."}
                                {percentage >= 70 && percentage < 90 && "Foarte bine! Ai o înțelegere solidă a evenimentelor de la Fukushima."}
                                {percentage >= 50 && percentage < 70 && "Bine! Cunoști aspectele de bază, dar poți învăța mai mult."}
                                {percentage < 50 && "Ar fi bine să studiezi mai mult despre acest eveniment istoric important."}
                            </div>
                        </div>

                        <div className="space-y-4 mb-6">
                            <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                                Răspunsurile tale:
                            </h4>
                            {QUIZ_QUESTIONS.map((q, index) => {
                                const userAnswer = selectedAnswers[index];
                                const isCorrect = userAnswer === q.correctAnswer;

                                return (
                                    <div key={index} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
                                        <div className="font-medium mb-2 text-gray-900 dark:text-white">
                                            {index + 1}. {q.question}
                                        </div>
                                        <div className="ml-4 space-y-1">
                                            <div className={classNames(
                                                "text-sm",
                                                isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                                            )}>
                                                Răspunsul tău: {q.options[userAnswer]}
                                                {isCorrect ? " ✓" : " ✗"}
                                            </div>
                                            {!isCorrect && (
                                                <div className="text-sm text-green-600 dark:text-green-400">
                                                    Răspuns corect: {q.options[q.correctAnswer]} ✓
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <button
                            onClick={handleRestart}
                            className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                        >
                            Restart Quiz
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            id={elementId || null}
            className={classNames('sb-component', 'sb-component-block', 'sb-component-quiz-block', className)}
        >
            <div className="max-w-4xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Quiz - Dezastrul de la Fukushima
                            </h3>
                            <div className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                Întrebarea {currentQuestion + 1} din {QUIZ_QUESTIONS.length}
                            </div>
                        </div>

                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                                className="bg-blue-600 h-2 rounded-full transition-all"
                                style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                            />
                        </div>
                    </div>

                    <div className="mb-6">
                        <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                            {currentQ.question}
                        </h4>

                        <div className="space-y-3">
                            {currentQ.options.map((option, index) => {
                                const isSelected = selectedAnswers[currentQuestion] === index;
                                const isCorrectAnswer = index === currentQ.correctAnswer;
                                const showCorrect = showExplanation && isCorrectAnswer;
                                const showIncorrect = showExplanation && isSelected && !isCorrect;

                                return (
                                    <button
                                        key={index}
                                        onClick={() => !showExplanation && handleAnswerSelect(index)}
                                        disabled={showExplanation}
                                        className={classNames(
                                            "w-full p-4 text-left rounded-lg border-2 transition-all",
                                            "focus:outline-none focus:ring-2 focus:ring-blue-500",
                                            {
                                                "border-blue-500 bg-blue-50 dark:bg-blue-900": isSelected && !showExplanation,
                                                "border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-700": !isSelected && !showExplanation,
                                                "border-green-500 bg-green-50 dark:bg-green-900": showCorrect,
                                                "border-red-500 bg-red-50 dark:bg-red-900": showIncorrect,
                                                "cursor-not-allowed opacity-75": showExplanation
                                            }
                                        )}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-900 dark:text-white">{option}</span>
                                            {showCorrect && <span className="text-green-600 dark:text-green-400 font-bold">✓</span>}
                                            {showIncorrect && <span className="text-red-600 dark:text-red-400 font-bold">✗</span>}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {showExplanation && (
                        <div className={classNames(
                            "mb-6 p-4 rounded-lg",
                            isCorrect ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"
                        )}>
                            <div className="font-semibold mb-2 text-gray-900 dark:text-white">
                                {isCorrect ? "Corect! ✓" : "Incorect ✗"}
                            </div>
                            <div className="text-gray-700 dark:text-gray-300">
                                {currentQ.explanation}
                            </div>
                        </div>
                    )}

                    <div className="flex gap-3">
                        <button
                            onClick={handlePrevious}
                            disabled={currentQuestion === 0}
                            className="px-6 py-3 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed text-gray-800 font-semibold rounded-lg transition-colors"
                        >
                            Înapoi
                        </button>

                        {!showExplanation && isAnswered && (
                            <button
                                onClick={handleCheckAnswer}
                                className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors"
                            >
                                Verifică răspunsul
                            </button>
                        )}

                        <button
                            onClick={handleNext}
                            disabled={!isAnswered}
                            className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                        >
                            {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Finalizare' : 'Următoarea'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
