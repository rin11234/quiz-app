# 🎯 Quiz App React - Dành cho Fresher Developer

Một ứng dụng Quiz hoàn chỉnh được xây dựng bằng React + TypeScript + Vite, dành cho các fresher developer muốn test kiến thức React cơ bản.

## ✨ Tính năng

- **🎮 Quiz tương tác**: 10 câu hỏi về React cơ bản
- **📊 Hiển thị kết quả**: Điểm số, phần trăm và đánh giá
- **🔍 Xem lại đáp án**: Review tất cả câu trả lời với giải thích
- **📱 Responsive Design**: Hoạt động tốt trên mọi thiết bị
- **🎨 UI/UX đẹp mắt**: Thiết kế hiện đại với gradient và animations
- **⚡ Performance tối ưu**: Sử dụng React hooks và best practices

## 🚀 Cách chạy ứng dụng

### Yêu cầu hệ thống
- Node.js (version 16 trở lên)
- npm hoặc yarn

### Cài đặt và chạy

1. **Clone hoặc download project**
2. **Cài đặt dependencies:**
   ```bash
   npm install
   ```

3. **Chạy development server:**
   ```bash
   npm run dev
   ```

4. **Mở trình duyệt và truy cập:**
   ```
   http://localhost:5173
   ```

### Các lệnh khác

- **Build cho production:**
  ```bash
  npm run build
  ```

- **Preview build:**
  ```bash
  npm run preview
  ```

- **Lint code:**
  ```bash
  npm run lint
  ```

## 🏗️ Cấu trúc project

```
src/
├── components/          # React components
│   ├── Quiz.tsx        # Component chính quản lý quiz
│   ├── Question.tsx    # Component hiển thị câu hỏi
│   ├── Result.tsx      # Component hiển thị kết quả
│   ├── ProgressBar.tsx # Component thanh tiến trình
│   └── ReviewAnswers.tsx # Component xem lại đáp án
├── data/
│   └── questions.ts    # Dữ liệu câu hỏi
├── types/
│   └── quiz.ts         # TypeScript interfaces
├── App.tsx             # Component gốc
├── App.css             # Styling chính
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🎯 Kiến thức React được sử dụng

### Hooks
- `useState` - Quản lý state
- `useEffect` - Side effects (nếu cần)

### Concepts
- **Component Architecture** - Chia nhỏ thành các component tái sử dụng
- **Props & State Management** - Truyền dữ liệu giữa components
- **Event Handling** - Xử lý user interactions
- **Conditional Rendering** - Render theo điều kiện
- **TypeScript Integration** - Type safety

### Best Practices
- **Functional Components** - Sử dụng function components
- **Type Safety** - TypeScript interfaces và types
- **Component Composition** - Tổ chức components hợp lý
- **Responsive Design** - Mobile-first approach

## 📚 Nội dung Quiz

Quiz bao gồm 10 câu hỏi về:
- React cơ bản (JSX, Components, Props)
- React Hooks (useState, useEffect)
- Virtual DOM
- Component Lifecycle
- Best Practices

## 🎨 Thiết kế

- **Color Scheme**: Gradient xanh tím hiện đại
- **Typography**: Segoe UI font stack
- **Layout**: Flexbox và CSS Grid
- **Animations**: Smooth transitions và hover effects
- **Mobile**: Responsive design cho mọi screen size

## 🔧 Công nghệ sử dụng

- **React 19** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool và dev server
- **ESLint** - Code linting
- **CSS3** - Styling với Flexbox/Grid

## 📈 Tính năng nâng cao có thể thêm

- [ ] Timer cho mỗi câu hỏi
- [ ] Lưu kết quả vào localStorage
- [ ] Thêm nhiều chủ đề quiz khác
- [ ] Chế độ practice (xem đáp án ngay)
- [ ] Leaderboard
- [ ] Share kết quả lên social media

## 🤝 Đóng góp

Đây là project học tập, bạn có thể:
- Fork và tạo pull request
- Báo cáo bugs qua Issues
- Đề xuất tính năng mới
- Cải thiện UI/UX

## 📄 License

MIT License - Tự do sử dụng cho mục đích học tập và thương mại.

---

**Happy Coding! 🚀**

*Project này được tạo để giúp các fresher developer practice React và chuẩn bị cho các buổi phỏng vấn.*