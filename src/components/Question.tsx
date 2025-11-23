import React from 'react';

const Question = ({ 
  question, 
  selectedAnswer, 
  onAnswerSelect, 
  showResult = false
}) => {
  return (
    <div className="question-container">
      <h2 className="question-text">{question.question}</h2>
      <div className="options-container">
        {question.options.map((option, index) => {
          let optionClass = "option";
          
          if (showResult) {
            if (index === question.correctAnswer) {
              optionClass += " correct";
            } else if (index === selectedAnswer && index !== question.correctAnswer) {
              optionClass += " incorrect";
            }
          } else if (selectedAnswer === index) {
            optionClass += " selected";
          }

          return (
            <button
              key={index}
              className={optionClass}
              onClick={() => !showResult && onAnswerSelect(index)}
              disabled={showResult}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}.
              </span>
              <span className="option-text">{option}</span>
            </button>
          );
        })}
      </div>
      {showResult && question.explanation && (
        <div className="explanation">
          <h4>Giải thích:</h4>
          <p>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default Question;
