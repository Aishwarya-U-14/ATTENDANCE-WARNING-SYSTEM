export const students = [
  {
    id: 1,
    name: "Rahul Sharma",
    attendance: 68,
    engagement: 72,
    course: "B.Tech CSE",
    year: "2nd Year",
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

export const teacherAlerts = [
  "3 students below 75% attendance.",
  "DBMS attendance dipped 6% this week.",
  "Engagement score is down for the 3rd year commerce batch."
];

export const parentNotifications = [
  "Rahul missed 2 classes this week.",
  "DBMS attendance is currently 65%.",
  "Engagement score improved by 4 points after advisor feedback."
];
