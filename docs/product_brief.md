# 📄 PRODUCT BRIEF: Pika Brain Reasoning Dashboard (V1)

**Status:** Draft | **Target Phase:** Phase 1 (Analysis) | **Framework:** BMAD Method

---

## 🎯 1. Tầm nhìn & Mục tiêu Sản phẩm (Product Vision & Objectives)

### Tầm nhìn (Vision)
Giúp phụ huynh cảm nhận sâu sắc sự **cá nhân hóa, thông minh và thấu hiểu** phía sau mỗi hoạt động To-do list hàng ngày của con. Thay vì chỉ hiển thị một danh sách bài tập khô khan, Pika mở ra "hộp đen" tư duy của mình, thể hiện sự chăm sóc toàn diện từ 5 góc độ chuyên gia để xây dựng niềm tin vững chắc nơi cha mẹ.

### Mục tiêu V1 (Objectives)
*   **Đánh giá giá trị cảm nhận (Perceived Value):** Giúp phụ huynh thấy rõ sự khác biệt của Pika (Product Differentiation) so với các ứng dụng học tập thông thường khác.
*   **Thu thập phản hồi chủ động (Feedback Collection):** Dựng sẵn cơ chế ghi nhận ý kiến của phụ huynh về mức độ thấu hiểu của Pika để tối ưu hóa thuật toán đề xuất (Reasoning engine).
*   **Thiết lập nền tảng LLM (LLM Core):** Triển khai trực tiếp kết nối với mô hình ngôn ngữ lớn (Gemini LLM) để sinh hội thoại tự nhiên, linh hoạt từ V1.

---

## 👥 2. Chân dung Người dùng & Chiến lược UX (User Persona & UX Strategy)

*   **Đối tượng mục tiêu:** Phụ huynh có con từ 4 đến 12 tuổi, bận rộn nhưng quan tâm sâu sắc đến chất lượng học tập và sự phát triển tâm lý của con.
*   **Nỗi đau của phụ huynh (Pain Points):** Lo lắng không biết ứng dụng AI dạy con mình những gì, liệu nội dung có an toàn và thực sự phù hợp với tính cách, năng lực riêng biệt của con hay không.
*   **Giải pháp UX:**
    *   **Hiệu ứng "Suy nghĩ chủ động" (Deliberate Thinking):** Cuộc trò chuyện giữa 5 chuyên gia sẽ xuất hiện tuần tự theo hiệu ứng loading mượt mà thay vì hiện ra đồng loạt. Điều này tạo cảm giác hệ thống đang thực sự phân tích thời gian thực cho con họ.
    *   **Làm nổi bật chỉ số cá nhân hóa (Accentuated Metrics):** Những dữ liệu cá nhân hóa của con (số ký ức học tập, từ vựng cụ thể, đặc điểm tâm lý) sẽ được làm nổi bật trực quan bằng các nhãn màu (capsules) để tăng độ tin cậy.

---

## 🎭 3. Cấu trúc Cuộc trò chuyện & Tông giọng (Variant C - Pixar Companion)

Hệ thống Agent của Pika sẽ tự động trao đổi với nhau bằng tông giọng **ấm áp, gần gũi, công nghệ thông minh nhưng mang đậm hơi thở nhân văn (Pixar Companion)**.

### Hệ thống 5 Chuyên gia (The 5 Experts):
1.  **Giáo sư Popi (Chuyên gia hồ sơ học tập):** Phân tích dữ liệu lịch sử, đếm số lượng ký ức học tập và điểm chạm giao tiếp của trẻ.
2.  **Cô Lia (Chuyên gia ngôn ngữ trẻ em):** Xác định các chủ đề trẻ yêu thích nhất và đề xuất phương hướng phát triển từ vựng/cấu trúc tương ứng.
3.  **Bác sĩ Mun (Chuyên gia tâm lý trẻ em):** Phác họa trạng thái tinh thần, năng lực cảm xúc xã hội và đề xuất tông giọng đồng hành phù hợp.
4.  **Anh Tomo (Chuyên gia thiết kế chương trình):** Phác thảo lộ trình học tập chi tiết của ngày (Hoạt động mở đầu, hoạt động ôn tập từ cũ, hoạt động nạp từ mới).
5.  **Chị Bo (Chuyên gia an toàn nội dung):** Rà soát hình ảnh, video và từ vựng để đảm bảo an toàn tuyệt đối 100% cho trẻ.

---

## 📊 4. Đặc tả Tính năng V1 (Feature Specifications)

### A. Khu vực Trigger (To-do List Area)
*   Hiển thị một nút nhấn thiết kế trực quan ngay tại khu vực To-do list hàng ngày:
    *   *Nội dung nút:* **"Xem cách Ban chuyên gia lên kế hoạch học tập"** (hoặc biểu tượng não bộ Pika phát sáng).

### B. Màn hình Trạng thái Ban chuyên gia (The Expert Reasoning Flow)
*   **Cấu trúc hiển thị:** Thiết kế dạng danh sách dọc (vertical stack) tương thích hoàn hảo với thiết bị di động (theo bản vẽ đính kèm).
*   **Mỗi hàng chuyên gia bao gồm:**
    *   Avatar ngộ nghĩnh đại diện cho chuyên gia đó.
    *   Tên chuyên gia và chức danh.
    *   Dòng chữ tóm tắt kết quả phân tích hoặc trạng thái loading hoạt họa.
    *   Biểu tượng checkmark màu xanh lá khi hoàn thành phân tích.
*   **Thanh tiến trình (Progress Bar):** Chạy từ `0%` đến `100%` tương ứng với tiến độ làm việc của các chuyên gia (`1/5`, `2/5`... `5/5`).

### C. Widget Thu thập Phản hồi 2 Bước (Double-Loop Feedback)
Xuất hiện mượt mà ngay sau khi tất cả 5 chuyên gia hoàn thành phân tích:
*   **Bước 1 (Đánh giá Sao):** Phụ huynh chọn từ 1 đến 5 sao cho câu hỏi: *"Mức độ thấu hiểu của Ban chuyên gia hôm nay"*.
*   **Bước 2 (Gắn thẻ Nhanh - Capsule Tags):**
    *   *Nếu chọn 4-5 sao:* Hiện các nhãn xanh lá: `[👍 Rất thấu hiểu]`, `[👍 Lộ trình vừa sức]`, `[👍 Giọng điệu ấm áp]`, `[👍 Chủ đề hấp dẫn]`.
    *   *Nếu chọn 1-3 sao:* Hiện các nhãn đỏ nhạt: `[👎 Quá khó so với con]`, `[👎 Chủ đề chưa đúng ý]`, `[👎 Giọng điệu chưa tự nhiên]`, `[👎 Cần ngắn gọn hơn]`.
    *   *Ý kiến bổ sung:* Một khung nhập text nhỏ nhắn: *"Góp ý thêm cho Pika..."* để phụ huynh ghi chú tự do.

---

## 🛠️ 5. Kiến trúc Kỹ thuật & Luồng Dữ liệu (Technical Architecture)

*   **Frontend (Next.js 16 + Tailwind CSS v4):** Dựng giao diện di động responsive, tích hợp hiệu ứng timed-render mô phỏng tiến trình phân tích của Agent.
*   **Backend (FastAPI):**
    *   `GET /api/health`: Kiểm tra sức khỏe dịch vụ.
    *   `GET /api/reasoning`: API kết nối trực tiếp với Gemini LLM. LLM nhận đầu vào là thông tin học sinh (Mock Data) và trả về nội dung hội thoại dạng JSON theo đúng cấu trúc 5 chuyên gia của Variant C.
    *   `POST /api/feedback`: Lưu trữ sao đánh giá, danh sách tags và góp ý bằng văn bản của phụ huynh vào SQLite Database phục vụ huấn luyện mô hình sau này.

---

## 🔮 6. Định hướng Mở rộng (Future Roadmap)

*   **Tự động tích hợp tính năng:** Dễ dàng bổ sung thêm các Agent mới vào cuộc trò chuyện (Agent Báo thức, Agent Lộ trình Khoa học, Agent School Buddy...) khi có yêu cầu từ phụ huynh.
*   **Chỉnh sửa trực tiếp:** Cho phép phụ huynh nhấp chọn trực tiếp vào từng Agent để điều chỉnh nội dung mong muốn (Ví dụ: bấm vào Cô Lia để đổi chủ đề học ngôn ngữ từ "Động vật" sang "Gia đình").
