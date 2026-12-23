import './App.css'
import { useEffect, useState } from "react";

interface Application { 
  id: number;
  company: string;
  position: string;
  link: string;
  status: string;
}


const initialApplications: Application[] = [
  {
    id: 1,
    company: "Amazon",
    position: "Software Engineer",
    link: "https://amazon.com",
    status: "Applied"
  },
  {
    id: 2,
    company: "Fortinet",
    position: "QA Developer",
    link: "https://fortinet.com",
    status: "Interview"
  }
];



function App() {

  const [applications, setApplications] = useState<Application[]>(() => {
    const savedApplications = localStorage.getItem("jobApplications");

    if (savedApplications) {
      return JSON.parse(savedApplications);
    }

    return initialApplications;
  });

  const [editingApplication, setEditingApplication] =
  useState<Application | null>(null);

  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (application) => application.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const offerCount = applications.filter(
    (application) => application.status === "Offer"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  const [isModalOpen, setIsModalOpen] = useState(false);

const [formData, setFormData] = useState({
  company: "",
  position: "",
  link: "",
  status: "Applied"

  
});


const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (editingApplication) {
    // Update an existing application
    setApplications((prevApplications) =>
      prevApplications.map((application) =>
        application.id === editingApplication.id
          ? { ...application, ...formData }
          : application
      )
    );
  } else {
    // Create a new application
    const newApplication: Application = {
      id: Date.now(),
      ...formData,
    };

    setApplications((prevApplications) => [
      ...prevApplications,
      newApplication,
    ]);
  }

  // Reset the form
  setFormData({
    company: "",
    position: "",
    link: "",
    status: "Applied",
  });

  setEditingApplication(null);
  setIsModalOpen(false);
};

const handleEdit = (application: Application) => {
  setEditingApplication(application);

  setFormData({
    company: application.company,
    position: application.position,
    link: application.link,
    status: application.status,
  });

  setIsModalOpen(true);
};

const handleDelete = (id: number) => {
  setApplications((prevApplications) =>
    prevApplications.filter(
      (application) => application.id !== id
    )
  );
};

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">JobTracker</h2>

        <nav className="navigation">
          <a href="#" className="nav-link active">
            Dashboard
          </a>

          <a href="#applications" className="nav-link">
            Applications
          </a>

          <a href="#calendar" className="nav-link">
            Calendar
          </a>

          <a href="#settings" className="nav-link">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Track and manage your job search.</p>
          </div>

          <button
            className="add-button"
            onClick={() => setIsModalOpen(true)}
          >
          + Add Application
          </button>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{appliedCount}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{interviewCount}</h2>
          </div>

          <div className="stat-card">
            <p>Offers</p>
            <h2>{offerCount}</h2>
          </div>

        </section>

        {/* Applications */}
        <section className="applications-section" id="applications">

          <div className="section-header">
            <div>
              <h2>Recent Applications</h2>
              <p>Your latest job applications.</p>
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Status</th>
                  <th>Job Posting</th>
                  
                </tr>
              </thead>

              <tbody>
                {applications.map((application) => (
                  
                  <tr key={application.id}>
                    <td>{application.company}</td>

                    <td>{application.position}</td>

                    <td>
                      <span className={`status ${application.status.toLowerCase()}`}>
                        {application.status}
                      </span>
                    </td>

                    <td>
                      <a
                        href={`https://${application.link}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Job
                      </a>
                    </td>
                    <div className="action-buttons">
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(application)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(application.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </tr>
                )
                )}
              </tbody>
            </table>
          </div>

          <p className="application-summary">
            Showing {totalApplications} applications
            {rejectedCount > 0 && ` · ${rejectedCount} rejected`}
          </p>

        </section>

{isModalOpen && (
  <div className="modal-overlay">
    <div className="modal">

      <div className="modal-header">
        <div>
          <h2>
            {editingApplication ? "Edit Application" : "Add Application"}
          </h2>
          <p>Enter the details of your job application.</p>
        </div>

        <button
          type="button"
          className="close-button"
          onClick={() => setIsModalOpen(false)}
        >
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="e.g. Amazon"
            value={formData.company}
            onChange={(event) =>
              setFormData({
                ...formData,
                company: event.target.value
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="position">Position</label>
          <input
            id="position"
            name="position"
            type="text"
            placeholder="e.g. Software Engineer"
            value={formData.position}
            onChange={(event) =>
              setFormData({
                ...formData,
                position: event.target.value
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="link">Job Posting URL</label>
          <input
            id="link"
            name="link"
            type="url"
            placeholder="https://company.com/job"
            value={formData.link}
            onChange={(event) =>
              setFormData({
                ...formData,
                link: event.target.value
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Application Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={(event) =>
              setFormData({
                ...formData,
                status: event.target.value
              })
            }
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </button>

          <button type="submit" className="add-button" >
            {editingApplication ? "Save Changes" : "Add Application"}
          </button>
        </div>

      </form>
    </div>
  </div>
)}

      </main>
    </div>
  )
}

export default App
