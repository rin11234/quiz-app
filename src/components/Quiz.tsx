import React, { useState, useEffect } from 'react';
import { quizQuestions } from '../data/questions';
import Question from './Question';
import Result from './Result';
import ProgressBar from './ProgressBar';
import ReviewAnswers from './ReviewAnswers';

const Quiz = () => {
  const [quizState, setQuizState] = useState({
    currentQuestion: 0,
    score: 0,
    showScore: false,
    selectedAnswers: new Array(quizQuestions.length).fill(null),
  });

  const [showWelcome, setShowWelcome] = useState(true);
  const [showReview, setShowReview] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes = 600 seconds
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Timer useEffect
  useEffect(() => {
    let interval: number | null = null;
    
    if (isTimerActive && timeLeft > 0 && !quizState.showScore) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            // Hết thời gian - tự động hoàn thành quiz
            setQuizState(prev => ({
              ...prev,
              showScore: true
            }));
            setIsTimerActive(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, timeLeft, quizState.showScore]);

  // Format cho thời gian hiển thị
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newSelectedAnswers = [...quizState.selectedAnswers];
    newSelectedAnswers[quizState.currentQuestion] = answerIndex;

    setQuizState(prev => ({
      ...prev,
      selectedAnswers: newSelectedAnswers
    }));
  };

  const handleNextQuestion = () => {
    const currentAnswer = quizState.selectedAnswers[quizState.currentQuestion];
    const isCorrect = currentAnswer === quizQuestions[quizState.currentQuestion].correctAnswer;
    
    const newScore = isCorrect ? quizState.score + 1 : quizState.score;

    if (quizState.currentQuestion + 1 < quizQuestions.length) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        score: newScore
      }));
    } else {
      setQuizState(prev => ({
        ...prev,
        score: newScore,
        showScore: true
      }));
    }
  };

  const handlePreviousQuestion = () => {
    if (quizState.currentQuestion > 0) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion - 1
      }));
    }
  };

  const handleRestart = () => {
    setQuizState({
      currentQuestion: 0,
      score: 0,
      showScore: false,
      selectedAnswers: new Array(quizQuestions.length).fill(null),
    });
    setShowWelcome(true);
    setShowReview(false);
    setTimeLeft(600); // Reset timer về 10 phút
    setIsTimerActive(false);
  };

  const handleReviewAnswers = () => {
    setShowReview(true);
  };

  const handleCloseReview = () => {
    setShowReview(false);
  };

  const startQuiz = () => {
    setShowWelcome(false);
    setIsTimerActive(true); // Bắt đầu timer khi start quiz
  };

  const getResult = () => {
    let correctAnswers = 0;
    quizState.selectedAnswers.forEach((answer, index) => {
      if (answer === quizQuestions[index].correctAnswer) {
        correctAnswers++;
      }
    });

    return {
      score: correctAnswers,
      totalQuestions: quizQuestions.length,
      percentage: Math.round((correctAnswers / quizQuestions.length) * 100),
      answers: quizState.selectedAnswers
    };
  };

  if (showWelcome) {
    return (
      <div className="welcome-container">
        <div className="welcome-card">
          <h1>Quiz React cho Fresher</h1>
          <p className="welcome-description">
            Chào mừng bạn đến với Quiz React! Đây là bài kiểm tra kiến thức cơ bản về React 
            dành cho các fresher developer.
          </p>
          <div className="quiz-info">
            <div className="info-item">
              <span className="info-icon">📝</span>
              <span>{quizQuestions.length} câu hỏi</span>
            </div>
            <div className="info-item">
              <span className="info-icon">⏱️</span>
              <span>10 phút để hoàn thành</span>
            </div>
            <div className="info-item">
              <span className="info-icon">🎯</span>
              <span>Chọn đáp án đúng nhất</span>
            </div>
          </div>
          <button className="start-button" onClick={startQuiz}>
            Bắt đầu Quiz
          </button>
        </div>
      </div>
    );
  }

  if (showReview) {
    return (
      <ReviewAnswers
        questions={quizQuestions}
        userAnswers={quizState.selectedAnswers}
        onClose={handleCloseReview}
      />
    );
  }

  if (quizState.showScore) {
    return (
      <Result 
        result={getResult()} 
        onRestart={handleRestart}
        onReviewAnswers={handleReviewAnswers}
      />
    );
  }

  const currentQuestion = quizQuestions[quizState.currentQuestion];
  const selectedAnswer = quizState.selectedAnswers[quizState.currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="header-top">
          <h1>Quiz React cho Fresher</h1>
          <div className={`timer ${timeLeft <= 60 ? 'timer-warning' : ''}`}>
            <span className="timer-icon">⏰</span>
            <span className="timer-text">{formatTime(timeLeft)}</span>
          </div>
        </div>
        <ProgressBar 
          current={quizState.currentQuestion + 1} 
          total={quizQuestions.length} 
        />
      </div>

      <div className="quiz-content">
        <Question
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
        />

        <div className="quiz-navigation">
          <button
            className="nav-button prev"
            onClick={handlePreviousQuestion}
            disabled={quizState.currentQuestion === 0}
          >
            ← Câu trước
          </button>

          <div className="question-indicator">
            {quizQuestions.map((_, index) => (
              <span
                key={index}
                className={`indicator ${index === quizState.currentQuestion ? 'active' : ''} ${
                  quizState.selectedAnswers[index] !== null ? 'answered' : ''
                }`}
              >
                {index + 1}
              </span>
            ))}
          </div>

          <button
            className="nav-button next"
            onClick={handleNextQuestion}
            disabled={selectedAnswer === null}
          >
            {quizState.currentQuestion === quizQuestions.length - 1 ? 'Hoàn thành' : 'Câu tiếp →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
