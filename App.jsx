import { useEffect, useMemo, useState } from "react";
import {
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams
} from "react-router-dom";

const sessionStorageKey = "pulsecampus-session";
const apiBase = "/api";

const navConfig = {
  student: [
    { label: "Overview", path: "overview" },
    { label: "Attendance", path: "attendance" },
    { label: "Leaves", path: "leaves" },
    { label: "Notifications", path: "notifications" }
  ],
  teacher: [
    { label: "Overview", path: "overview" },
    { label: "Students", path: "students" },
    { label: "Alerts", path: "alerts" },
    { label: "Reports", path: "reports" }
  ],
  parent: [
    { label: "Overview", path: "overview" },
    { label: "Child Status", path: "child-status" },
    { label: "Alerts", path: "alerts" },
    { label: "Messages", path: "messages" }
  ]
};

const roleMeta = {
  student: {
    eyebrow: "Student Portal",
    title: "Track attendance, engagement, and class health in one view."
  },
  teacher: {
    eyebrow: "Teacher Console",
    title: "Spot attendance risk early and act before shortages build up."
  },
  parent: {
    eyebrow: "Parent Connect",
    title: "Stay aware of attendance, alerts, and academic engagement."
  }
};

function App() {
  const [session, setSession] = useState(() => {
    const saved = window.localStorage.getItem(sessionStorageKey);
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (session) {
      window.localStorage.setItem(sessionStorageKey, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(sessionStorageKey);
    }
  }, [session]);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<AuthPage mode="login" onAuth={setSession} />} />
      <Route path="/signup" element={<AuthPage mode="signup" onAuth={setSession} />} />
      <Route
        path="/dashboard/:role"
        element={<ProtectedLayout session={session} onLogout={() => setSession(null)} />}
      >
        <Route index element={<RoleIndexRedirect />} />
        <Route path="overview" element={<OverviewPage />} />
        <Route path="attendance" element={<StudentAttendancePage />} />
        <Route path="leaves" element={<StudentLeavesPage />} />
        <Route path="notifications" element={<StudentNotificationsPage />} />
        <Route path="students" element={<TeacherStudentsPage />} />
        <Route path="alerts" element={<SharedAlertsPage />} />
        <Route path="reports" element={<TeacherReportsPage />} />
        <Route path="child-status" element={<ParentChildStatusPage />} />
        <Route path="messages" element={<ParentMessagesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function AuthPage({ mode, onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", role: "student" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const isSignup = mode === "signup";

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
          role: form.role
        })
      });

      if (!response.ok) {
        throw new Error("Unable to log in right now.");
      }

      const payload = await response.json();
      onAuth(payload);
      navigate(`/dashboard/${payload.user.role}/overview`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-hero">
        <div className="hero-badge">PulseCampus AI</div>
        <h1>Next-gen attendance and engagement intelligence for campuses.</h1>
        <p>
          A complete prototype flow with role-aware navigation, live mock APIs,
          dummy AI nudges, actionable dashboards, and deployment-ready packaging.
        </p>
        <div className="hero-grid">
          <GlowCard
            eyebrow="Unified View"
            title="One system, three personas"
            text="Students, teachers, and parents each get a purpose-built control center."
          />
          <GlowCard
            eyebrow="Action Layer"
            title="Attendance and leave workflows"
            text="Mark attendance, submit leave, and review alerts through connected screens."
          />
          <GlowCard
            eyebrow="Prototype AI"
            title="Risk messaging and trends"
            text="Dummy intelligence surfaces likely shortages and engagement drops before they worsen."
          />
        </div>
      </div>

      <div className="auth-panel">
        <div className="auth-panel-inner">
          <p className="eyebrow">{isSignup ? "Create Access" : "Welcome Back"}</p>
          <h2>{isSignup ? "Set up a demo role" : "Sign in to continue"}</h2>
          <p className="muted">
            Demo authentication is active. Any username and password combination will work.
          </p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              {isSignup ? "Full name" : "Username"}
              <input
                value={form.username}
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
                placeholder={isSignup ? "Enter your name" : "Enter your username"}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                placeholder="Any password"
              />
            </label>
            <label>
              Select role
              <select
                value={form.role}
                onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="parent">Parent</option>
              </select>
            </label>
            <button className="primary-button" type="submit" disabled={submitting}>
              {submitting ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
            {error ? <p className="error-copy">{error}</p> : null}
          </form>
          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "Need an account?"}{" "}
            <button
              type="button"
              className="text-button"
              onClick={() => navigate(isSignup ? "/login" : "/signup")}
            >
              {isSignup ? "Login" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function ProtectedLayout({ session, onLogout }) {
  const { role } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    if (!session || session.user.role !== role) {
      return;
    }

    let ignore = false;

    async function loadDashboard() {
      setLoading(true);
      const response = await fetch(`${apiBase}/dashboard/${role}`);
      const payload = await response.json();
      if (!ignore) {
        setDashboard(payload);
        setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      ignore = true;
    };
  }, [role, session]);

  if (!session || session.user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  if (loading || !dashboard) {
    return <div className="loading-state">Loading dashboard...</div>;
  }

  const navItems = navConfig[role];
  const currentItem = navItems.find((item) => location.pathname.endsWith(item.path)) ?? navItems[0];

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div>
          <div className="brand-mark">PC</div>
          <h2>PulseCampus</h2>
          <p className="muted">AI attendance intelligence prototype</p>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={`/dashboard/${role}/${item.path}`}
              className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p className="muted small-copy">Signed in as</p>
          <strong>{session.user.name}</strong>
          <button
            className="secondary-button"
            type="button"
            onClick={() => {
              onLogout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">{roleMeta[role].eyebrow}</p>
            <h1>{roleMeta[role].title}</h1>
            <p className="muted page-path">Current section: {currentItem.label}</p>
          </div>
          <div className="header-actions">
            <div className="header-chip">Live Mock API</div>
            <div className="header-chip accent-chip">Persistent Demo Session</div>
          </div>
        </header>

        {actionMessage ? <div className="global-banner">{actionMessage}</div> : null}

        <Outlet context={{ role, dashboard, setDashboard, setActionMessage, session }} />
      </main>
    </div>
  );
}

function RoleIndexRedirect() {
  const { role } = useParams();
  const firstPage = navConfig[role]?.[0]?.path ?? "overview";
  return <Navigate to={firstPage} replace />;
}

function OverviewPage() {
  const { role, dashboard } = useRouteContext();

  if (role === "student") {
    const student = dashboard.profile;
    return (
      <div className="content-grid">
        <section className="hero-card wide-card">
          <div>
            <p className="eyebrow">Student Snapshot</p>
            <h2>{student.name}</h2>
            <p className="muted">{student.course} • {student.year}</p>
          </div>
          <div className="stat-row">
            {dashboard.stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </section>
        <section className="panel">
          <SectionHeader eyebrow="Attendance Health" title="Semester progress" />
          <ProgressRing value={student.attendance} />
          <p className="insight-copy">{student.aiMessage}</p>
        </section>
        <section className="panel">
          <SectionHeader eyebrow="Engagement Trend" title="Weekly classroom pulse" />
          <MiniBarChart values={dashboard.chart} />
        </section>
        <section className="panel wide-card">
          <SectionHeader eyebrow="Notifications" title="What needs attention" />
          <NotificationList items={dashboard.notifications} />
        </section>
      </div>
    );
  }

  if (role === "teacher") {
    return (
      <div className="content-grid">
        <section className="hero-card wide-card">
          <div>
            <p className="eyebrow">Class Overview</p>
            <h2>Second year attendance monitor</h2>
            <p className="muted">A connected overview of attendance, alerts, and class movement.</p>
          </div>
          <div className="stat-row">
            <StatCard label="Total Students" value={dashboard.classroom.totalStudents} detail="Active in demo data" />
            <StatCard label="Average Attendance" value={`${dashboard.classroom.averageAttendance}%`} detail="Across all students" />
            <StatCard label="Alerts Raised" value={dashboard.classroom.alertsRaised} detail="Below 75% attendance" />
          </div>
        </section>
        <section className="panel">
          <SectionHeader eyebrow="Alerts" title="Attention required" />
          <NotificationList items={dashboard.alerts} />
        </section>
        <section className="panel">
          <SectionHeader eyebrow="Daily Trend" title="Weekly attendance pattern" />
          <MiniBarChart values={dashboard.chart} />
        </section>
        <section className="panel wide-card">
          <SectionHeader eyebrow="Student Register" title="Current class data" />
          <StudentTable students={dashboard.students.slice(0, 5)} />
        </section>
      </div>
    );
  }

  return (
    <div className="content-grid">
      <section className="hero-card wide-card">
        <div>
          <p className="eyebrow">Child Snapshot</p>
          <h2>{dashboard.child.name}</h2>
          <p className="muted">{dashboard.child.course} • {dashboard.child.year}</p>
        </div>
        <div className="stat-row">
          <StatCard label="Attendance" value={`${dashboard.child.attendance}%`} detail="Current semester" />
          <StatCard label="Engagement" value={`${dashboard.child.engagement}/100`} detail="Prototype engagement model" />
          <StatCard label="Risk Status" value={dashboard.child.attendance < 75 ? "High" : "Stable"} detail="Attendance warning state" />
        </div>
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Alerts" title="Parent attention area" />
        <NotificationList items={dashboard.alerts.length ? dashboard.alerts : ["Attendance is within the safe range this week."]} />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Engagement Summary" title="Participation outlook" />
        <ProgressRing value={dashboard.child.engagement} label="Engagement score" />
      </section>
      <section className="panel wide-card">
        <SectionHeader eyebrow="Messages" title="Recent notifications" />
        <NotificationList items={dashboard.notifications} />
      </section>
    </div>
  );
}

function StudentAttendancePage() {
  const { dashboard } = useRouteContext();
  return (
    <div className="content-grid">
      <section className="panel wide-card">
        <SectionHeader eyebrow="Attendance Ledger" title="Subject-wise attendance" />
        <AttendanceTable subjects={dashboard.subjects} />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Risk Radar" title="At-risk classes" />
        <NotificationList
          items={dashboard.subjects
            .filter((subject) => subject.attendance < 75)
            .map((subject) => `${subject.name} is at ${subject.attendance}% attendance.`)}
        />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Class Streak" title="Recent weekly momentum" />
        <MiniBarChart values={dashboard.chart} />
      </section>
    </div>
  );
}

function StudentLeavesPage() {
  const { dashboard, setDashboard, setActionMessage } = useRouteContext();
  const [form, setForm] = useState({ reason: "Family event", date: "2026-04-02" });
  const [submitting, setSubmitting] = useState(false);

  async function applyLeave() {
    setSubmitting(true);
    const response = await fetch(`${apiBase}/student/apply-leave`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const payload = await response.json();
    setDashboard((current) => ({ ...current, leaves: [payload.leave, ...current.leaves] }));
    setActionMessage(payload.message);
    setSubmitting(false);
  }

  return (
    <div className="content-grid">
      <section className="panel">
        <SectionHeader eyebrow="Apply Leave" title="Create a leave request" />
        <div className="form-grid">
          <label>
            Reason
            <input
              value={form.reason}
              onChange={(event) => setForm((current) => ({ ...current, reason: event.target.value }))}
            />
          </label>
          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
            />
          </label>
          <button className="primary-button" type="button" onClick={applyLeave} disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Leave"}
          </button>
        </div>
      </section>
      <section className="panel wide-card">
        <SectionHeader eyebrow="Leave History" title="Recent applications" />
        <LeaveTable leaves={dashboard.leaves} />
      </section>
    </div>
  );
}

function StudentNotificationsPage() {
  const { dashboard } = useRouteContext();
  return (
    <div className="content-grid">
      <section className="panel wide-card">
        <SectionHeader eyebrow="Inbox" title="Alerts and guidance" />
        <NotificationList items={dashboard.notifications} />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="AI Suggestion" title="Attendance forecast" />
        <div className="notification-card">
          Your attendance may fall below 75% if two more DBMS lectures are missed this month.
        </div>
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Advisor Note" title="Recommended next step" />
        <div className="notification-card">
          Prioritize low-attendance subjects this week and consider applying leave only when necessary.
        </div>
      </section>
    </div>
  );
}

function TeacherStudentsPage() {
  const { dashboard, setDashboard, setActionMessage } = useRouteContext();
  const [working, setWorking] = useState(false);

  async function markAttendance() {
    setWorking(true);
    const response = await fetch(`${apiBase}/teacher/mark-attendance`, { method: "POST" });
    const payload = await response.json();
    setDashboard((current) => ({
      ...current,
      classroom: {
        totalStudents: payload.classroom.totalStudents,
        averageAttendance: payload.classroom.averageAttendance,
        alertsRaised: payload.classroom.belowThresholdCount
      },
      students: payload.students
    }));
    setActionMessage(payload.message);
    setWorking(false);
  }

  return (
    <div className="content-grid">
      <section className="panel wide-card">
        <div className="panel-head">
          <div>
            <p className="eyebrow">Attendance Register</p>
            <h3>All students</h3>
          </div>
          <button className="primary-button" type="button" onClick={markAttendance} disabled={working}>
            {working ? "Saving..." : "Mark Attendance"}
          </button>
        </div>
        <StudentTable students={dashboard.students} />
      </section>
    </div>
  );
}

function SharedAlertsPage() {
  const { role, dashboard } = useRouteContext();
  const items =
    role === "teacher"
      ? dashboard.alerts
      : role === "parent"
        ? dashboard.alerts.length
          ? dashboard.alerts
          : ["No critical alerts today."]
        : dashboard.notifications;

  return (
    <div className="content-grid">
      <section className="panel wide-card">
        <SectionHeader eyebrow="Alerts Center" title="Signals that need review" />
        <NotificationList items={items} />
      </section>
    </div>
  );
}

function TeacherReportsPage() {
  const { dashboard } = useRouteContext();
  const topPerformers = useMemo(
    () => [...dashboard.students].sort((a, b) => b.attendance - a.attendance).slice(0, 3),
    [dashboard.students]
  );

  return (
    <div className="content-grid">
      <section className="panel">
        <SectionHeader eyebrow="Weekly Trend" title="Class attendance" />
        <MiniBarChart values={dashboard.chart} />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Top Performers" title="Highest attendance" />
        <NotificationList items={topPerformers.map((student) => `${student.name} - ${student.attendance}% attendance`)} />
      </section>
      <section className="panel wide-card">
        <SectionHeader eyebrow="Teacher Insight" title="Prototype summary" />
        <div className="notification-card">
          Average class attendance is {dashboard.classroom.averageAttendance}%. The strongest intervention point is the
          below-75% group, especially on theory-heavy subjects.
        </div>
      </section>
    </div>
  );
}

function ParentChildStatusPage() {
  const { dashboard } = useRouteContext();
  return (
    <div className="content-grid">
      <section className="panel wide-card">
        <SectionHeader eyebrow="Child Attendance" title="Detailed subject view" />
        <AttendanceTable subjects={dashboard.subjects} />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Engagement Chart" title="Learning pulse" />
        <MiniBarChart values={dashboard.chart} />
      </section>
      <section className="panel">
        <SectionHeader eyebrow="Parent Note" title="Summary" />
        <div className="notification-card">
          {dashboard.child.name} currently holds {dashboard.child.attendance}% attendance with an engagement score of{" "}
          {dashboard.child.engagement}/100.
        </div>
      </section>
    </div>
  );
}

function ParentMessagesPage() {
  const { dashboard } = useRouteContext();
  return (
    <div className="content-grid">
      <section className="panel wide-card">
        <SectionHeader eyebrow="Message Feed" title="Recent notifications" />
        <NotificationList items={dashboard.notifications} />
      </section>
      <section className="panel wide-card">
        <SectionHeader eyebrow="AI Guidance" title="Recommended response" />
        <div className="notification-card">
          Encourage a recovery plan this week by reviewing low-attendance subjects and checking in after each class day.
        </div>
      </section>
    </div>
  );
}

function useRouteContext() {
  return useOutletContext();
}

function SectionHeader({ eyebrow, title }) {
  return (
    <div className="panel-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
      </div>
    </div>
  );
}

function StatCard({ label, value, detail }) {
  return (
    <div className="stat-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </div>
  );
}

function GlowCard({ eyebrow, title, text }) {
  return (
    <div className="glow-card">
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function NotificationList({ items }) {
  return (
    <div className="notification-list">
      {items.map((item) => (
        <div className="notification-card" key={item}>
          {item}
        </div>
      ))}
    </div>
  );
}

function AttendanceTable({ subjects }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Attendance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subject) => (
            <tr key={subject.name}>
              <td>{subject.name}</td>
              <td>{subject.attendance}%</td>
              <td>
                <span className={`status-pill ${subject.attendance < 75 ? "danger" : "safe"}`}>
                  {subject.attendance < 75 ? "Watchlist" : "On track"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LeaveTable({ leaves }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.date}</td>
              <td>{leave.reason}</td>
              <td>
                <span className="status-pill warning">{leave.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StudentTable({ students }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Attendance</th>
            <th>Engagement</th>
            <th>Flag</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.attendance}%</td>
              <td>{student.engagement}/100</td>
              <td>
                <span
                  className={`status-pill ${
                    student.attendance < 75 ? "danger" : student.attendance < 82 ? "warning" : "safe"
                  }`}
                >
                  {student.attendance < 75 ? "Critical" : student.attendance < 82 ? "Monitor" : "Good"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProgressRing({ value, label = "Attendance score" }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;

  return (
    <div className="ring-wrap">
      <svg className="progress-ring" viewBox="0 0 180 180" aria-label={label}>
        <circle cx="90" cy="90" r={radius} className="ring-track" />
        <circle
          cx="90"
          cy="90"
          r={radius}
          className="ring-value"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className="ring-copy">
        <strong>{value}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function MiniBarChart({ values }) {
  return (
    <div className="mini-chart">
      {values.map((item) => (
        <div className="bar-column" key={item.label}>
          <div className="bar-track">
            <div className="bar-fill" style={{ height: `${item.value}%` }} />
          </div>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default App;
