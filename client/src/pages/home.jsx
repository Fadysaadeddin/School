import { useState } from "react";
import Dashboard from "../components/dashboard";

const Home = () => {
  const [activeSection, setActiveSection] = useState("overview");

  return (
    <div className="home-container" style={{ overflow: "hidden" }}>
      {/* Dashboard Component */}
      <Dashboard />

      {/* Header Section */}
      <header className="home-header">
        <h1>School Management System</h1>
        <p>Manage courses and student registrations efficiently</p>
      </header>

      {/* Navigation Section */}
      <nav className="home-nav">
        <button
          onClick={() => setActiveSection("overview")}
          className={activeSection === "overview" ? "active" : ""}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveSection("courses")}
          className={activeSection === "courses" ? "active" : ""}
        >
          Courses
        </button>
        <button
          onClick={() => setActiveSection("registrations")}
          className={activeSection === "registrations" ? "active" : ""}
        >
          Registrations
        </button>
      </nav>

      {/* Main Content Section */}
      <main className="home-content">
        {activeSection === "overview" && (
          <section className="overview-section">
            <h2>Welcome to School Management</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Courses</h3>
                <p className="stat-number">0</p>
              </div>
              <div className="stat-card">
                <h3>Total Registrations</h3>
                <p className="stat-number">0</p>
              </div>
              <div className="stat-card">
                <h3>Active Students</h3>
                <p className="stat-number">0</p>
              </div>
            </div>
          </section>
        )}

        {activeSection === "courses" && (
          <section className="courses-section">
            <h2>Courses Management</h2>
            {/* TODO: Add CourseList component here */}
            {/* TODO: Add CourseForm component here */}
            <p>Course components will be added here</p>
          </section>
        )}

        {activeSection === "registrations" && (
          <section className="registrations-section">
            <h2>Student Registrations</h2>
            {/* TODO: Add RegistrationList component here */}
            {/* TODO: Add RegistrationForm component here */}
            <p>Registration components will be added here</p>
          </section>
        )}
      </main>

      {/* Footer Section */}
      <footer className="home-footer">
        <p>&copy; 2024 School Management System</p>
      </footer>
    </div>
  );
};

export default Home;
