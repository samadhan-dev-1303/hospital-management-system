<div align="center">

# 🏥 MediTrack
### Advanced Hospital Management System

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

*A modern, full-stack web application designed to streamline hospital operations and enhance patient care.*

</div>

---

## 📖 About The Project

**MediTrack** is a comprehensive hospital management system that bridges the gap between patients, doctors, and administrators. It features a dynamic, highly responsive user interface powered by **React** and a robust, secure backend built with **Spring Boot**. 

The system implements **Role-Based Access Control (RBAC)**, ensuring that Admins have full control over the hospital's data, while Patients have a personalized portal to manage their appointments and view their medical profiles.

---

## ✨ Key Features

### 🔐 Security & Authentication
- **Role-Based Access:** Separate dashboards and permissions for `ADMIN` and `USER` (Patient).
- **Spring Security:** HTTP Basic Authentication with BCrypt password encoding.
- **Secure Routes:** Protected React routes ensuring unauthorized access is blocked.

### 👨‍💼 Admin Portal
- **Analytics Dashboard:** Real-time stats on total patients, doctors, and appointments.
- **Patient Management:** Complete CRUD operations (Create, Read, Update, Delete) for patients.
- **Doctor Management:** Add and manage doctor profiles, specializations, and schedules.
- **Appointment Control:** Oversee all hospital appointments and update their statuses.

### 👤 Patient Portal
- **Personal Dashboard:** View upcoming appointments and medical history.
- **Easy Booking:** Book new appointments with available doctors seamlessly.
- **Profile Management:** View personal medical details and conditions.

### 🎨 UI/UX Highlights
- **Glassmorphism Design:** Modern, sleek interface with smooth gradients and blur effects.
- **Dark/Light Mode:** Seamless theme switching for better user experience.
- **Fully Responsive:** Optimized for Mobile, Tablet, and Desktop screens.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React.js (Vite), Tailwind CSS, React Router DOM, Axios, Context API |
| **Backend** | Java 17, Spring Boot 3, Spring Security, Spring Data JPA (Hibernate) |
| **Database** | MySQL 8 |
| **Tools** | Maven, Postman, Git, VS Code |

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) & npm
- [Java 17 JDK](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

### Step 1: Clone the Repository
```bash
git clone https://github.com/samadhan-dev-1303/hospital-management-system.git
cd hospital-management-system


### Step 2: Configure Database
1. Open your MySQL client and create a database named `hospital`.
2. Navigate to `src/main/resources/application.properties`.
3. Update the file with your local MySQL credentials (username and password).
   *(Keep the URL exactly as `jdbc:mysql://localhost:3306/hospital`)*

### Step 3: Run the Backend
Open a terminal in the root folder and run:
```bash
mvn clean install
mvn spring-boot:run

### Step 4: Run the Frontend
Open a new terminal and navigate to the frontend folder:

bash
cd frontend
npm install
npm run dev
Frontend will start on http://localhost:5173

📸 Screenshots
(Yahan apne project ke screenshots ke links daalna)

<div align="center">
🔐 Login Page


<img src="YOUR_SCREENSHOT_LINK_HERE" width="800" alt="Login Page"/>




📊 Admin Dashboard


<img src="YOUR_SCREENSHOT_LINK_HERE" width="800" alt="Dashboard"/>




👥 Patient Management


<img src="YOUR_SCREENSHOT_LINK_HERE" width="800" alt="Patient Management"/>




👨‍⚕️ Doctor Management


<img src="YOUR_SCREENSHOT_LINK_HERE" width="800" alt="Doctor Management"/>

</div>
🤝 Contributing
Contributions, issues, and feature requests are welcome!

👨‍💻 Author
Samadhan Suryawanashi

GitHub: @samadhan-dev-1303

<div align="center"> <i>If you liked this project, please give it a ⭐!</i> </div> ```
