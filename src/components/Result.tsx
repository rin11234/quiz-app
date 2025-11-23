import React from 'react';

const Result = ({ result, onRestart, onReviewAnswers }) => {
  const getScoreMessage = (percentage: number) => {
    if (percentage >= 90) return "Xuất sắc! ";
    if (percentage >= 80) return "Rất tốt! ";
    if (percentage >= 70) return "Tốt! ";
    if (percentage >= 60) return "Khá! ";
    return "Cần cố gắng thêm! ";
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return "#4CAF50"; // Green
    if (percentage >= 60) return "#FF9800"; // Orange
    return "#F44336"; // Red
  };

  return (
    <div className="result-container">
      <div className="result-card">
        <h2 className="result-title">Kết quả Quiz</h2>
        
        <div className="score-circle" style={{ borderColor: getScoreColor(result.percentage) }}>
          <div className="score-percentage" style={{ color: getScoreColor(result.percentage) }}>
            {result.percentage}%
          </div>
          <div className="score-text">
            {result.score}/{result.totalQuestions}
          </div>
        </div>

        <h3 className="score-message" style={{ color: getScoreColor(result.percentage) }}>
          {getScoreMessage(result.percentage)}
        </h3>

        <div className="result-stats">
          <div className="stat">
            <span className="stat-label">Câu đúng:</span>
            <span className="stat-value correct">{result.score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Câu sai:</span>
            <span className="stat-value incorrect">{result.totalQuestions - result.score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Tổng câu:</span>
            <span className="stat-value total">{result.totalQuestions}</span>
          </div>
        </div>

        <div className="result-buttons">
          <button className="review-button" onClick={onReviewAnswers}>
            Xem lại đáp án
          </button>
          <button className="restart-button" onClick={onRestart}>
            Làm lại Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;
