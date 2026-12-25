# Hướng Dẫn Triển Khai Portfolio, GitHub & Tối Ưu LinkedIn (Chuẩn Big Tech / NVIDIA)

---

## PHẦN 1: Đưa Web Portfolio lên mạng miễn phí trong 3 phút (GitHub Pages)

Trang web portfolio của bạn nằm tại `C:\Users\Mau Hung\Downloads\portfolio\`. Sau khi đẩy lên GitHub, link live của bạn sẽ là:
👉 **`https://mauhung160204-cloud.github.io`** (đã gắn sẵn trên đầu CV PDF mới!)

### Các bước thực hiện:
1. Vào GitHub (`github.com/mauhung160204-cloud`) → tạo **1 repository public mới** đặt tên chính xác là:
   ```
   mauhung160204-cloud.github.io
   ```
2. Mở PowerShell trong thư mục `C:\Users\Mau Hung\Downloads\portfolio` và chạy:
   ```powershell
   git init
   git add .
   git commit -m "Launch interactive AI & Systems Engineering portfolio"
   git branch -M main
   git remote add origin https://github.com/mauhung160204-cloud/mauhung160204-cloud.github.io.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** của repo đó → mục **Branch** chọn `main` / `/ (root)` → **Save**.
4. Chờ 1–2 phút → mở `https://mauhung160204-cloud.github.io` là web chạy live toàn cầu 24/7!

---

## PHẦN 2: Làm đẹp trang GitHub Profile (`mauhung160204-cloud`)

1. Tạo 1 repo public mới trùng tên tài khoản của bạn: **`mauhung160204-cloud`** (tick chọn *Add a README file*).
2. Copy toàn bộ nội dung file `GITHUB_PROFILE_README.md` dán vào `README.md` của repo đó → Commit.
3. **Pin đúng 4 repository dự án chủ lực** lên đầu trang GitHub (bấm *Customize your pins*).
4. **Cập nhật GitHub Bio** (góc trái profile):
   - **Bio:** `IT Engineering @ UTC (GPA 3.20, '27) | Multimodal RAG, On-Device Computer Vision (PyTorch/ONNX) & Apache Iceberg Lakehouses | Samsung R&D Grade A`
   - **Website:** `https://mauhung160204-cloud.github.io`
   - **Location:** `Hanoi, Vietnam`

---

## PHẦN 3: Bộ Nội Dung Copy-Paste Tối Ưu LinkedIn (Tiếng Anh Chuẩn Tuyển Dụng)

### 1. Headline (Dòng tiêu đề dưới tên — cực quan trọng cho bộ lọc HR)
```
IT Engineering Student @ UTC (GPA 3.20/4.0, '27) | AI/ML & System Software | PyTorch, Multimodal RAG, ONNX Edge Vision, Apache Iceberg & Docker
```

### 2. About (Phần giới thiệu bản thân)
```
I am a final-year Information Technology Engineering student at the University of Transport and Communications (UTC, GPA 3.20/4.0, graduating Sep 2027), passionate about building measurable AI systems, on-device computer vision pipelines, and scalable data infrastructure.

What I focus on & have shipped:
• Multimodal AI & RAG: Built a Grounded Multimodal RAG system over 2,049 MS-COCO & TextVQA images (CLIP ViT-B/32, FAISS, BM25/RRF, BLIP-ITM reranking, DeBERTa-v3 NLI 5-gate abstention) achieving 97.47% Groundedness, 71.88% Recall@3, and 80.0% Abstention F1 at 0.35s latency.
• Computer Vision & Edge Optimization: Trained MobileNetV4-Conv-Medium across 522,032 face images with SupCon & FiLM conditioning (+0.70 pp Age Acc, p = 0.0022 McNemar test) and deployed via ONNX Runtime + ML Kit on Android, cutting median latency 6.1x (380.10 ms → 62.34 ms).
• Big Data & Lakehouse Systems: Engineered a Gold Star Schema on Apache Iceberg (PySpark 3.5, Prefect v3, DuckDB, Superset, Docker Compose) reconciling 143.58M NYC TLC trips with automated compaction (1,193 → 754 files).

Honors & Recognition:
• Excellent Certificate (Grade A) — Algorithm & Application Program, Samsung R&D Center Vietnam (SRV)
• 3rd Prize — Student Scientific Research Award (2024–2025): "Data Hiding in Radiance Fields" (U-Net CNN + PVO)
• Google Cybersecurity Professional Certificate (Coursera)

Interactive Portfolio & Live Demos: https://mauhung160204-cloud.github.io
GitHub: https://github.com/mauhung160204-cloud
Email: mauhung160204@gmail.com
```

### 3. Featured Section (Ghim ngay dưới phần About)
Ghim 3 thẻ nổi bật sau:
1. **Link Portfolio:** `https://mauhung160204-cloud.github.io` (*Interactive AI & Systems Portfolio + Project Demos*)
2. **File Media (PDF):** Upload trực tiếp file `CV_NguyenMauHung_AI_System_Software_Intern_2027_v2.pdf`
3. **Link Demo nổi bật nhất:** `https://mauhung160204-cloud.github.io/demos/mmrag.html` (*Grounded Multimodal RAG Interactive Benchmark*)

### 4. Education
- **School:** University of Transport and Communications (UTC)
- **Degree:** Engineer's Degree in Information Technology
- **Dates:** Sep 2022 – Sep 2027 (Expected)
- **Grade:** `3.20 / 4.0`
- **Description:** `Relevant Coursework: Data Structures & Algorithms, Machine Learning, Computer Vision, Big Data Storage & Processing, Software Engineering, Database Systems, Operating Systems.`

### 5. Top 12 Skills nên thêm vào LinkedIn (khớp từ khóa NVIDIA / Big Tech)
`Python` • `PyTorch` • `Retrieval-Augmented Generation (RAG)` • `Computer Vision` • `ONNX Runtime` • `FAISS` • `FastAPI` • `PySpark` • `Apache Iceberg` • `Docker` • `PostgreSQL` • `Data Structures & Algorithms`

### 6. Mẹo nhỏ giúp LinkedIn chuyên nghiệp ngay lập tức
- Đổi URL LinkedIn gọn đẹp thành `linkedin.com/in/nguyen-mau-hung` (vào *Public profile & URL* → *Edit your custom URL*).
- Ảnh đại diện rõ mặt, sáng, trang phục gọn gàng (áo sơ mi/polo), ảnh bìa dùng màu tối công nghệ.
- Bật **Open to Work** (chọn *Recruiters only*) với các vị trí: `AI/ML Intern`, `System Software Intern`, `Software Engineer Intern`, `Data Engineer Intern` tại `Hanoi` / `Ho Chi Minh City`.
