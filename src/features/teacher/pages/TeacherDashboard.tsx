import {
  Network,
  BookOpen,
  Globe2,
  FileEdit,
  Plus,
  Sparkles,
  Upload,
  ArrowUpRight,
  MoreHorizontal,
  FileText,
  FileImage,
  Clock3,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Mind Maps",
    value: "12",
    description: "Across all subjects",
    icon: Network,
    trend: "+2 this week",
  },
  {
    title: "Study Materials",
    value: "08",
    description: "Uploaded resources",
    icon: BookOpen,
    trend: "+3 this week",
  },
  {
    title: "Published Maps",
    value: "06",
    description: "Available to students",
    icon: Globe2,
    trend: "Ready to explore",
  },
  {
    title: "Drafts",
    value: "03",
    description: "Work in progress",
    icon: FileEdit,
    trend: "Continue editing",
  },
];

const mindMaps = [
  {
    title: "Human Biology",
    subject: "Science",
    updated: "Edited today",
    status: "Published",
    color: "sage",
    branches: 8,
  },
  {
    title: "Algebra Basics",
    subject: "Mathematics",
    updated: "Edited yesterday",
    status: "Draft",
    color: "lavender",
    branches: 6,
  },
  {
    title: "Cell Structure",
    subject: "Science",
    updated: "Edited 2 days ago",
    status: "Published",
    color: "blue",
    branches: 5,
  },
];

const materials = [
  {
    title: "Human Biology Notes.pdf",
    details: "PDF document · 2.4 MB",
    date: "Uploaded today",
    icon: FileText,
    type: "pdf",
  },
  {
    title: "Algebra Diagrams.png",
    details: "Image · 1.2 MB",
    date: "Uploaded yesterday",
    icon: FileImage,
    type: "image",
  },
  {
    title: "Science Chapter 03.pdf",
    details: "PDF document · 3.1 MB",
    date: "Uploaded 3 days ago",
    icon: FileText,
    type: "pdf",
  },
];

export default function TeacherDashboard() {
  return (
    <div className="dashboard-page">
      {/* Welcome section */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">TEACHER WORKSPACE</span>
          <h1>
            Good morning, Teacher! 
          </h1>
          <p>Ready to turn complex topics into visual learning experiences?</p>
        </div>

        <Link to="/teacher/create" className="welcome-create-button">
          <Plus size={19} />
          Create Mind Map
        </Link>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="dashboard-stat-card" key={stat.title}>
              <div className="stat-card-top">
                <div className="stat-icon">
                  <Icon size={21} />
                </div>
                <button
                  className="icon-quiet-button"
                  type="button"
                  aria-label={`More about ${stat.title}`}
                >
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="stat-value">{stat.value}</div>
              <h3>{stat.title}</h3>
              <div className="stat-card-bottom">
                <span>{stat.description}</span>
                <span className="stat-trend">{stat.trend}</span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Quick actions */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Quick actions</h2>
            <p>What would you like to create today?</p>
          </div>
        </div>

        <div className="quick-action-grid">
          <Link to="/teacher/create" className="quick-action-card">
            <div className="quick-action-icon sage-icon">
              <Network size={23} />
            </div>
            <div className="quick-action-content">
              <h3>Create a mind map</h3>
              <p>Start with a blank canvas and connect your ideas.</p>
            </div>
            <ArrowUpRight size={19} className="quick-action-arrow" />
          </Link>

          <Link to="/teacher/ai-generation" className="quick-action-card">
            <div className="quick-action-icon lavender-icon">
              <Sparkles size={23} />
            </div>
            <div className="quick-action-content">
              <h3>Generate with AI</h3>
              <p>Turn a topic or study material into a mind map.</p>
            </div>
            <ArrowUpRight size={19} className="quick-action-arrow" />
          </Link>

          <Link to="/teacher/upload" className="quick-action-card">
            <div className="quick-action-icon blue-icon">
              <Upload size={23} />
            </div>
            <div className="quick-action-content">
              <h3>Upload materials</h3>
              <p>Add PDFs, documents and learning resources.</p>
            </div>
            <ArrowUpRight size={19} className="quick-action-arrow" />
          </Link>
        </div>
      </section>

      {/* Recent mind maps and materials */}
      <section className="dashboard-bottom-grid">
        {/* Mind maps */}
        <div className="dashboard-panel mindmaps-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent mind maps</h2>
              <p>Your recently created and edited maps.</p>
            </div>

            <Link to="/teacher/materials" className="view-all-link">
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mindmap-list">
            {mindMaps.map((map) => (
              <article className="mindmap-item" key={map.title}>
                <div className={`mindmap-thumbnail ${map.color}`}>
                  <Network size={29} />
                  <span className="thumbnail-node node-one" />
                  <span className="thumbnail-node node-two" />
                  <span className="thumbnail-node node-three" />
                </div>

                <div className="mindmap-info">
                  <h3>{map.title}</h3>
                  <div className="mindmap-meta">
                    <span>{map.subject}</span>
                    <span className="meta-dot" />
                    <span>{map.branches} branches</span>
                  </div>
                  <span className="mindmap-updated">
                    <Clock3 size={13} />
                    {map.updated}
                  </span>
                </div>

                <div className="mindmap-actions">
                  <span className={`status-badge ${map.status.toLowerCase()}`}>
                    {map.status}
                  </span>
                  <button
                    className="icon-quiet-button"
                    aria-label={`More options for ${map.title}`}
                    type="button"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Materials */}
        <div className="dashboard-panel materials-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent materials</h2>
              <p>Your uploaded learning resources.</p>
            </div>

            <Link to="/teacher/materials" className="view-all-link">
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="material-list">
            {materials.map((material) => {
              const Icon = material.icon;

              return (
                <article className="material-item" key={material.title}>
                  <div className={`material-icon ${material.type}`}>
                    <Icon size={21} />
                  </div>

                  <div className="material-info">
                    <h3>{material.title}</h3>
                    <p>{material.details}</p>
                    <span>{material.date}</span>
                  </div>

                  <button
                    className="icon-quiet-button"
                    type="button"
                    aria-label={`More options for ${material.title}`}
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </article>
              );
            })}
          </div>

          <Link to="/teacher/upload" className="upload-material-link">
            <Upload size={17} />
            Upload new material
          </Link>
        </div>
      </section>
    </div>
  );
}
