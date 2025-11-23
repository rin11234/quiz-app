import React from 'react';
import Question from './Question';

const ReviewAnswers = ({ 
  questions, 
  userAnswers, 
  onClose 
}) => {
  return (
    <div className="review-container">
      <div className="review-header">
        <h2>Xem lại đáp án</h2>
        <button className="close-review-button" onClick={onClose}>
          Đóng
        </button>
      </div>
      
      <div className="review-content">
        {questions.map((question, index) => (
          <div key={question.id} className="review-question">
            <div className="question-number">
              Câu {index + 1}
            </div>
            <Question
              question={question}
              selectedAnswer={userAnswers[index]}
              onAnswerSelect={() => {}} // Disabled in review mode
              showResult={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewAnswers;
