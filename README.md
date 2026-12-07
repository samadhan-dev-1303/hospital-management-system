# 🏥 MediTrack – Hospital Management System

<div align="center">

### A Smart & Secure Hospital Management Solution

A modern full-stack Hospital Management System built with **React.js, Spring Boot, and MySQL** to simplify hospital operations, manage patients, doctors, and appointments through a secure and user-friendly platform.

<br/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

[Features](#-key-features) • [Tech Stack](#-technology-stack) • [Installation](#-getting-started) • [Screenshots](#-screenshots)

</div>

---

## 📌 Overview

**MediTrack** is a full-stack Hospital Management System designed to digitize and streamline essential healthcare operations.

The application provides separate interfaces for administrators and patients with role-based access control (RBAC).

Administrators can manage hospital resources, including patients, doctors, and appointments, while patients can access their personal dashboards, book appointments, and manage their medical information.

The project combines a modern React frontend with a secure Java Spring Boot backend and MySQL database.

## ✨ Key Features

### 🔐 Authentication & Security
- Secure user registration and login.
- Role-Based Access Control (RBAC).
- Separate ADMIN and USER (Patient) permissions.
- Spring Security authentication.
- BCrypt password encryption.
- Protected REST API endpoints.
- User-specific patient and appointment access.

### 👨‍💼 Admin Dashboard
- Centralized hospital management dashboard.
- Overview of patients, doctors, and appointments.
- Patient management with CRUD operations.
- Doctor management and profile administration.
- Appointment monitoring and status management.
- Administrative access to hospital records.

### 👤 Patient Dashboard
- Personalized patient dashboard.
- View personal profile and medical information.
- Book appointments with doctors.
- View personal appointment history.
- Cancel own appointments.
- Access only authorized personal information.

### 👨‍⚕️ Doctor Management
- Add and manage doctor profiles.
- Maintain doctor specialization details.
- Organize doctor information.
- Manage doctor availability and schedules.

### 📅 Appointment Management
- Book new appointments.
- View appointment details.
- Manage appointment status.
- Patient-specific appointment access.
- Admin-level appointment management.

### 🎨 Modern UI/UX
- Modern glassmorphism-inspired interface.
- Responsive dashboard design.
- Dark Mode and Light Mode.
- Smooth transitions and interactive components.
- Clean navigation and user-friendly layouts.
- Mobile, tablet, and desktop support.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Routing | React Router DOM |
| API Integration | Axios |
| State Management | React Context API |
| Backend | Java 17, Spring Boot |
| Security | Spring Security, BCrypt |
| ORM | Spring Data JPA, Hibernate |
| Database | MySQL 8 |
| Build Tool | Maven |
| API Testing | Postman |
| Development Tools | VS Code, Eclipse, Git, GitHub |

---

## 🏗️ Project Architecture

MediTrack follows a client-server architecture.

```text
              MEDITrack APPLICATION
                       |
          +------------+------------+
          |                         |
     React Frontend             Spring Boot
       (Vite)                    Backend
          |                         |
          |                    Spring Security
          |                         |
     React Router              REST APIs
          |                         |
     Axios API Calls           Service Layer
          |                         |
          +-------------------- Repository Layer
                                    |
                              Spring Data JPA
                                    |
                                MySQL 8
```

### Application Flow

1. Users interact with the React frontend.
2. Axios sends HTTP requests to Spring Boot REST APIs.
3. Spring Security validates authentication and authorization.
4. The service layer handles application business logic.
5. Spring Data JPA communicates with the MySQL database.
6. The backend returns responses to the React frontend.

---

## 🔒 Role-Based Access Control

The application implements role-based authorization to protect sensitive hospital information.

| Functionality | ADMIN | USER |
|---|:---:|:---:|
| Login | ✅ | ✅ |
| Personal Dashboard | ✅ | ✅ |
| View Patients | ✅ | Own Profile |
| Add Patients | ✅ | ❌ |
| Update Patients | ✅ | ❌ |
| Delete Patients | ✅ | ❌ |
| View Doctors | ✅ | ✅ |
| Manage Doctors | ✅ | ❌ |
| Book Appointments | As Permitted | ✅ |
| View Appointments | All | Own Appointments |
| Cancel Appointments | As Permitted | Own Appointments |

**Security Highlights:**
- Passwords are stored in encrypted BCrypt format.
- API access is controlled through Spring Security.
- Unauthorized users cannot access restricted resources.
- Patients can access only their own authorized records.

---

## 📂 Project Structure

```text
hospital-management-system/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/hospital/hospital_management/
│       │       ├── config/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── repository/
│       │       ├── service/
│       │       └── HospitalManagementApplication.java
│       │
│       └── resources/
│           └── application.properties
│
├── pom.xml
└── README.md
```

*Note: Adjust the folder structure above if your actual project packages or filenames differ.*

---

## 🚀 Getting Started

Follow these instructions to run MediTrack locally.

### 1. Prerequisites

Make sure you have installed:

- Java JDK 17
- Node.js and npm
- MySQL Server 8
- Maven
- Git
- VS Code or Eclipse

### 2. Clone the Repository

```bash
git clone https://github.com/samadhan-dev-1303/hospital-management-system.git

cd hospital-management-system
```

### 3. Configure MySQL Database

Open MySQL and execute:

```sql
CREATE DATABASE hospital;
```

Navigate to:

```text
src/main/resources/application.properties
```

Configure your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL password.

**Important:** Never upload real database passwords or sensitive credentials to GitHub.

### 4. Run the Spring Boot Backend

From the root project directory:

```bash
mvn clean install
```

Then execute:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Run the React Frontend

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 🎉 Application is Ready!

Open the frontend URL in your browser and register or log in to access the application.

---

## 📸 Screenshots

Explore the MediTrack interface.

### 🔐 Login & Authentication

<!-- Add your login screenshot below -->
![Login Page](YOUR_LOGIN_SCREENSHOT_URL)

### 📊 Admin Dashboard

<!-- Add your admin dashboard screenshot below -->
![Admin Dashboard](YOUR_ADMIN_DASHBOARD_SCREENSHOT_URL)

### 👥 Patient Management

<!-- Add your patient management screenshot below -->
![Patient Management](YOUR_PATIENT_MANAGEMENT_SCREENSHOT_URL)

### 👨‍⚕️ Doctor Management

<!-- Add your doctor management screenshot below -->
![Doctor Management](YOUR_DOCTOR_MANAGEMENT_SCREENSHOT_URL)

### 📅 Appointment Management

<!-- Add your appointment screenshot below -->
![Appointment Management](YOUR_APPOINTMENT_SCREENSHOT_URL)

---

## 🔮 Future Enhancements

- JWT-based authentication.
- Email and SMS appointment notifications.
- Doctor-specific dashboard.
- Advanced hospital analytics and reports.
- Online payment integration.
- Prescription management.
- Medical report uploads.
- Deployment using cloud infrastructure.

---

## 🎯 Learning Outcomes

Through this project, I have worked on:

- Full-stack application development.
- Building RESTful APIs using Spring Boot.
- Database integration using MySQL and Spring Data JPA.
- Implementing authentication and role-based authorization.
- Developing responsive React components.
- Integrating frontend applications with backend APIs using Axios.
- Implementing CRUD operations.
- Managing application state using React Context API.
- Understanding client-server architecture.

---

## 👨‍💻 Author

**Samadhan Suryawanshi**

Aspiring Java Full Stack Developer

🎓 Vishwakarma Institute of Information Technology, Pune

- GitHub: [@samadhan-dev-1303](https://github.com/samadhan-dev-1303)
- Project Repository: [Hospital Management System](https://github.com/samadhan-dev-1303/hospital-management-system)

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are welcome!

If you find any issues or have ideas to improve MediTrack, feel free to open an issue or submit a pull request.

---

<div align="center">

### ⭐ If you like this project, give it a Star!

**Built with ❤️ using React, Java, Spring Boot & MySQL**

</div>
