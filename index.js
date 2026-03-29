import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

const baseStudents = [
  {
    id: 1,
    name: "Rahul Sharma",
    attendance: 68,
    engagement: 72,
    course: "B.Tech CSE",
    year: "2nd Year",
    guardian: "Sunita Sharma",
    subjects: [
      { name: "Data Structures", attendance: 70 },
      { name: "DBMS", attendance: 65 },
      { name: "Operating Systems", attendance: 69 },
      { name: "Discrete Math", attendance: 67 }
    ],
    notifications: [
      "You missed 2 classes this week.",
      "Your attendance may fall below 75% in DBMS."
    ],
    aiMessage: "Pattern detected: Monday morning classes show the highest absence rate."
  },
  {
    id: 2,
    name: "Aisha Khan",
    attendance: 91,
    engagement: 88,
    course: "BBA",
    year: "1st Year",
    guardian: "Sajid Khan",
    subjects: [
      { name: "Business Analytics", attendance: 94 },
      { name: "Marketing", attendance: 89 },
      { name: "Economics", attendance: 90 },
      { name: "Communication", attendance: 91 }
    ],
    notifications: ["Excellent consistency this month."],
    aiMessage: "You are on track for exemplary attendance recognition."
  },
  {
    id: 3,
    name: "Vikram Patel",
    attendance: 74,
    engagement: 61,
    course: "B.Com",
    year: "3rd Year",
    guardian: "Rohit Patel",
    subjects: [
      { name: "Accounting", attendance: 78 },
      { name: "Taxation", attendance: 73 },
      { name: "Business Law", attendance: 70 },
      { name: "Auditing", attendance: 75 }
    ],
    notifications: ["Engagement dipped after midterms."],
    aiMessage: "A quick check-in with your mentor could help recover momentum."
  },
  {
    id: 4,
    name: "Sneha Reddy",
    attendance: 83,
    engagement: 79,
    course: "B.Sc IT",
    year: "2nd Year",
    guardian: "Manju Reddy",
    subjects: [
      { name: "Networks", attendance: 81 },
      { name: "Java", attendance: 86 },
      { name: "Cloud Fundamentals", attendance: 82 },
      { name: "Statistics", attendance: 84 }
    ],
    notifications: ["One lab submission is still pending."],
    aiMessage: "Steady classroom participation is boosting your engagement trend."
  },
  {
    id: 5,
    name: "Arjun Nair",
    attendance: 88,
    engagement: 84,
    course: "BCA",
    year: "1st Year",
    guardian: "Deepa Nair",
    subjects: [
      { name: "Python", attendance: 90 },
      { name: "Web Tech", attendance: 87 },
      { name: "Maths", attendance: 85 },
      { name: "Digital Logic", attendance: 89 }
    ],
    notifications: ["Keep your current streak going for 2 more weeks."],
    aiMessage: "High attendance plus good engagement suggests low academic risk."
  },
  {
    id: 6,
    name: "Meera Joshi",
    attendance: 79,
    engagement: 77,
    course: "BA Psychology",
    year: "2nd Year",
    guardian: "Anita Joshi",
    subjects: [
      { name: "Cognitive Science", attendance: 80 },
      { name: "Research Methods", attendance: 76 },
      { name: "Statistics", attendance: 78 },
      { name: "Sociology", attendance: 82 }
    ],
    notifications: ["Attendance stable but one class is near threshold."],
    aiMessage: "Research Methods needs attention to stay comfortably above 75%."
  },
  {
    id: 7,
    name: "Kabir Singh",
    attendance: 93,
    engagement: 90,
    course: "B.Tech AI",
    year: "4th Year",
    guardian: "Maya Singh",
    subjects: [
      { name: "Machine Learning", attendance: 95 },
      { name: "AI Ethics", attendance: 92 },
      { name: "Deep Learning", attendance: 93 },
      { name: "Data Mining", attendance: 91 }
    ],
    notifications: ["Project mentor praised your class participation."],
    aiMessage: "You are among the top engagement performers in your cohort."
  },
  {
    id: 8,
    name: "Priya Menon",
    attendance: 72,
    engagement: 66,
    course: "B.Sc Data Science",
    year: "3rd Year",
    guardian: "Lakshmi Menon",
    subjects: [
      { name: "Data Visualization", attendance: 75 },
      { name: "Machine Learning", attendance: 71 },
      { name: "Probability", attendance: 70 },
      { name: "SQL Lab", attendance: 73 }
    ],
    notifications: [
      "Two consecutive absences detected.",
      "Machine Learning attendance needs recovery."
    ],
    aiMessage: "Your attendance pattern signals medium risk for shortage."
  }
];

const state = {
  students: structuredClone(baseStudents),
  leaves: [
    { id: 1, studentId: 1, reason: "Medical appointment", status: "Pending", date: "2026-03-31" }
  ],
  teacherAlerts: [
    "3 students below 75% attendance.",
    "DBMS attendance dipped 6% this week.",
    "Engagement score is down for the 3rd year commerce batch."
  ],
  parentNotifications: [
    "Rahul missed 2 classes this week.",
    "DBMS attendance is currently 65%.",
    "Engagement score improved by 4 points after advisor feedback."
  ],
  attendanceTimeline: [
    { label: "Mon", value: 84 },
    { label: "Tue", value: 80 },
    { label: "Wed", value: 77 },
    { label: "Thu", value: 82 },
    { label: "Fri", value: 79 }
  ]
};

function summarizeClassroom() {
  const averageAttendance = Math.round(
    state.students.reduce((sum, student) => sum + student.attendance, 0) / state.students.length
  );
  const belowThreshold = state.students.filter((student) => student.attendance < 75);

  return {
    totalStudents: state.students.length,
    averageAttendance,
    belowThresholdCount: belowThreshold.length,
    belowThreshold
  };
}

function buildDashboard(role) {
  const featuredStudent = state.students[0];
  const classroom = summarizeClassroom();

  if (role === "student") {
    return {
      role,
      profile: featuredStudent,
      stats: [
        { label: "Attendance", value: `${featuredStudent.attendance}%`, detail: "Current semester" },
        { label: "Engagement", value: `${featuredStudent.engagement}/100`, detail: "Dummy AI score" },
        { label: "Subjects at risk", value: `${featuredStudent.subjects.filter((item) => item.attendance < 75).length}`, detail: "Need attention this week" }
      ],
      notifications: featuredStudent.notifications,
      subjects: featuredStudent.subjects,
      chart: [
        { label: "W1", value: 60 },
        { label: "W2", value: 72 },
        { label: "W3", value: 68 },
        { label: "W4", value: 79 },
        { label: "W5", value: 74 }
      ],
      leaves: state.leaves.filter((leave) => leave.studentId === featuredStudent.id)
    };
  }

  if (role === "teacher") {
    return {
      role,
      classroom: {
        totalStudents: classroom.totalStudents,
        averageAttendance: classroom.averageAttendance,
        alertsRaised: classroom.belowThresholdCount
      },
      students: state.students,
      alerts: state.teacherAlerts,
      chart: state.attendanceTimeline
    };
  }

  return {
    role,
    child: featuredStudent,
    notifications: state.parentNotifications,
    subjects: featuredStudent.subjects,
    alerts: featuredStudent.attendance < 75
      ? ["Attendance is below 75%. Early intervention is recommended this week."]
      : [],
    chart: [
      { label: "Focus", value: 70 },
      { label: "Participation", value: 74 },
      { label: "Assignments", value: 68 },
      { label: "Attendance", value: featuredStudent.attendance }
    ]
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/auth/login", (req, res) => {
  const { username, role } = req.body ?? {};
  const normalizedRole = ["student", "teacher", "parent"].includes(role) ? role : "student";
  const defaultName =
    normalizedRole === "teacher"
      ? "Prof. Nivedita Rao"
      : normalizedRole === "parent"
        ? "Sunita Sharma"
        : "Rahul Sharma";

  res.json({
    token: `demo-${normalizedRole}-token`,
    user: {
      name: username?.trim() || defaultName,
      role: normalizedRole
    }
  });
});

app.get("/api/dashboard/:role", (req, res) => {
  res.json(buildDashboard(req.params.role));
});

app.post("/api/student/apply-leave", (req, res) => {
  const nextId = state.leaves.length + 1;
  const leave = {
    id: nextId,
    studentId: 1,
    reason: req.body?.reason || "Personal leave",
    status: "Pending",
    date: req.body?.date || "2026-04-02"
  };
  state.leaves.unshift(leave);
  res.json({ message: "Leave request created successfully.", leave });
});

app.post("/api/teacher/mark-attendance", (_req, res) => {
  state.students = state.students.map((student, index) =>
    index % 3 === 0
      ? { ...student, attendance: Math.min(student.attendance + 1, 100) }
      : student
  );
  res.json({
    message: "Attendance marked for today's classes.",
    classroom: summarizeClassroom(),
    students: state.students
  });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(distDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`PulseCampus server running on http://localhost:${port}`);
});
