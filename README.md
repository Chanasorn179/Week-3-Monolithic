# 🧩 Task Board – Monolithic Architecture Demo (Week 3)

Trello-like **Task Board** สำหรับเดโมสถาปัตยกรรมแบบ Monolithic  
เขียนด้วย **HTML + CSS + Vanilla JavaScript** (ไม่มี Framework)  
รองรับทั้ง **Mock Data** และการเชื่อมต่อกับ Backend ผ่าน `/api/tasks`

---

👤 ผู้จัดทำ (ตัวอย่าง)

ชื่อ: นาย ชนสรณ์ บุตรถา

วิชา: ENGSE203 – Computer Programming for Software Engineers

สถาบัน: Rajamangala University of Technology Lanna (RMUTL) – Chiang Mai

หัวข้อ: Monolithic Architecture – Task Board Demo (Week 3)

---

## 🚀 Overview

หน้าเว็บนี้จำลอง **ระบบจัดการงาน (Task Board)** ที่แบ่งงานออกเป็น 3 สถานะหลัก:

- 🟡 **To Do**
- 🟠 **In Progress**
- 🟢 **Done**

ผู้ใช้สามารถ:

- เพิ่ม Task ใหม่จากฟอร์มด้านบน
- เลือก **Status** และ **Priority (High / Medium / Low)**
- ลากการ์ดงาน (drag & drop) ย้ายคอลัมน์ได้เหมือน Trello
- ลบ Task ออกจากบอร์ด
- ใช้งานได้ทั้งแบบ **ไม่มี Backend** (ใช้ Mock Data) หรือเชื่อมกับ **API จริง**

---

## ✨ Features

### 1. Add New Task
- กรอก:
  - ✅ Task Title (บังคับ)
  - 📝 Description (ไม่บังคับ)
  - 🔁 Status: `To Do`, `In Progress`, `Done`
  - ⚡ Priority: `High`, `Medium`, `Low`
- เมื่อกด `Add Task`
  - ถ้ามี Backend: ส่งไปที่ `POST /api/tasks`
  - ถ้าเรียก API ไม่ได้: จะใช้ **Mock Data** ในฝั่ง frontend แทน (โหมด Preview)

---

### 2. Trello-style Board

บอร์ดถูกแบ่งเป็น 3 คอลัมน์:

- **To Do**
- **In Progress**
- **Done**

แต่ละคอลัมน์แสดง:

- ชื่อสถานะ + ไอคอน
- ตัวเลขนับจำนวน Task ในคอลัมน์นั้น
- การ์ดของ Task พร้อม:
  - Badge สถานะ (มุมขวาบน)
  - Priority badge ใต้หัวข้อ
  - Description
  - ปุ่ม Delete

---

### 3. Drag & Drop (เหมือน Trello)

- สามารถ **ลากการ์ด** จากคอลัมน์หนึ่งไปอีกคอลัมน์ได้
- ตอนลากไปวางบนคอลัมน์อื่น:
  - ถ้ามี Backend → จะยิง `PUT /api/tasks/:id` เพื่ออัปเดต `status`
  - ถ้าไม่มี Backend → จะอัปเดตใน `mockTasks` แล้ว render ใหม่

---

### 4. Priority Badge

แต่ละ Task มี Priority:

- 🔴 `High`
- 🟡 `Medium`
- 🔵 `Low`

แสดงเป็น badge ใต้หัวข้อในแต่ละการ์ด โดยใช้สีแตกต่างกัน  
(จัดการจาก CSS ผ่านคลาส `priority-high`, `priority-medium`, `priority-low`)

---

### 5. Filter by Status

Dropdown ด้านบน `All Tasks`:

- `All` – แสดงทุก task ในทั้ง 3 คอลัมน์
- `To Do`
- `In Progress`
- `Done`

เวลาเลือก filter:

- ระบบจะกรองเฉพาะ Task ที่มีสถานะนั้น ๆ
- ถ้าไม่เจอ Task เลย → จะแสดงข้อความ `No tasks found in this category.`

---

## 🧱 Tech Stack

- **Frontend**
  - HTML5
  - CSS3 (Custom, ไม่มี Framework)
  - Vanilla JavaScript (ES6+)
  - [Font Awesome 6](https://fontawesome.com/) – ใช้ icon สถานะ / ปุ่ม
  - Google Fonts – `Poppins`

- **Backend (Optional / สำหรับต่อภายหลัง)**
  - REST API ภายใต้ path: `/api/tasks`
  - ใช้โครงแบบ Monolithic (เช่น Node.js + Express, PHP ฯลฯ ตามที่อาจารย์กำหนด)

---

## 📁 Project Structure

```bash
week3-monolithic/
├── server.js              # Main app (all backend)
├── package.json
├── database/
│   ├── schema.sql        # DB schema
│   └── tasks.db          # SQLite file
├── public/
│   ├── index.html        # UI
│   ├── style.css         # Styles
│   └── app.js            # Frontend JS
├── .gitignore
└── README.md
```
