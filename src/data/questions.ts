export const quizQuestions = [
  {
    id: 1,
    question: "React là gì?",
    options: [
      "Một thư viện JavaScript để xây dựng giao diện người dùng",
      "Một framework backend",
      "Một cơ sở dữ liệu",
      "Một ngôn ngữ lập trình"
    ],
    correctAnswer: 0,
    explanation: "React là một thư viện JavaScript được phát triển bởi Facebook để xây dựng giao diện người dùng."
  },
  {
    id: 2,
    question: "JSX là viết tắt của gì?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JavaScript Extension",
      "Java XML"
    ],
    correctAnswer: 0,
    explanation: "JSX là viết tắt của JavaScript XML, cho phép viết HTML trong JavaScript."
  },
  {
    id: 3,
    question: "Hook nào được sử dụng để quản lý state trong functional component?",
    options: [
      "useEffect",
      "useState",
      "useContext",
      "useReducer"
    ],
    correctAnswer: 1,
    explanation: "useState là hook cơ bản nhất để quản lý state trong functional component."
  },
  {
    id: 4,
    question: "Props trong React có thể thay đổi được không?",
    options: [
      "Có, props có thể thay đổi bất cứ lúc nào",
      "Không, props là read-only",
      "Chỉ có thể thay đổi trong class component",
      "Chỉ có thể thay đổi với useState"
    ],
    correctAnswer: 1,
    explanation: "Props trong React là read-only và không thể thay đổi từ component con."
  },
  {
    id: 5,
    question: "Virtual DOM trong React có tác dụng gì?",
    options: [
      "Lưu trữ dữ liệu",
      "Tối ưu hóa hiệu suất rendering",
      "Quản lý state",
      "Xử lý events"
    ],
    correctAnswer: 1,
    explanation: "Virtual DOM giúp React tối ưu hóa hiệu suất bằng cách chỉ cập nhật những phần thay đổi trong DOM thực."
  },
  {
    id: 6,
    question: "useEffect hook được sử dụng để làm gì?",
    options: [
      "Quản lý state",
      "Xử lý side effects",
      "Tạo context",
      "Render component"
    ],
    correctAnswer: 1,
    explanation: "useEffect được sử dụng để xử lý side effects như API calls, subscriptions, và cleanup."
  },
  {
    id: 7,
    question: "Cách nào đúng để truyền dữ liệu từ component cha xuống component con?",
    options: [
      "Sử dụng state",
      "Sử dụng props",
      "Sử dụng refs",
      "Sử dụng context"
    ],
    correctAnswer: 1,
    explanation: "Props là cách chính để truyền dữ liệu từ component cha xuống component con."
  },
  {
    id: 8,
    question: "Key prop trong React list có tác dụng gì?",
    options: [
      "Tạo style cho element",
      "Giúp React identify các element khi re-render",
      "Lưu trữ dữ liệu",
      "Không có tác dụng gì"
    ],
    correctAnswer: 1,
    explanation: "Key prop giúp React identify và track các element trong list để tối ưu hóa re-rendering."
  },
  {
    id: 9,
    question: "Lifecycle method nào được gọi sau khi component được mount?",
    options: [
      "componentWillMount",
      "componentDidMount",
      "componentWillUpdate",
      "componentDidUpdate"
    ],
    correctAnswer: 1,
    explanation: "componentDidMount được gọi ngay sau khi component được mount vào DOM."
  },
  {
    id: 10,
    question: "Cách nào để tạo một component không có state?",
    options: [
      "Class component",
      "Functional component",
      "Higher-order component",
      "Render props"
    ],
    correctAnswer: 1,
    explanation: "Functional component là cách đơn giản nhất để tạo component không có state (stateless component)."
  }
];
