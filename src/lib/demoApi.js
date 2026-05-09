import axios from "axios";

const STATE_KEY = "dpgu-exhibition-state-v1";
const SESSION_KEY = "dpgu-exhibition-session-v1";

let configured = false;

const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const nowIso = () => new Date().toISOString();

const seedState = () => ({
  users: [
    {
      user_id: "user_student_demo",
      email: "aarav.patil@dpgu.edu.in",
      name: "Aarav Patil",
      role: "student",
      branch: "Computer Engineering",
      year: "Final Year",
      cgpa: 8.74,
      skills: ["React", "Python", "MongoDB", "Data Structures"],
      phone: "+91 98765 43210",
      resume_url: "https://drive.google.com/demo-resume",
      created_at: nowIso(),
    },
    {
      user_id: "user_admin_demo",
      email: "admin@dpgu.edu.in",
      name: "Placement Cell Admin",
      role: "admin",
      branch: "Training and Placement",
      year: "2026",
      cgpa: null,
      skills: ["Campus hiring", "Recruiter relations", "Analytics"],
      phone: "+91 98765 40000",
      resume_url: "",
      created_at: nowIso(),
    },
    {
      user_id: "user_neha",
      email: "neha.shinde@dpgu.edu.in",
      name: "Neha Shinde",
      role: "student",
      branch: "Computer Engineering",
      year: "Final Year",
      cgpa: 9.12,
      skills: ["Java", "Spring Boot", "SQL"],
      phone: "+91 90000 11111",
      resume_url: "",
      created_at: nowIso(),
    },
    {
      user_id: "user_rohan",
      email: "rohan.jadhav@dpgu.edu.in",
      name: "Rohan Jadhav",
      role: "student",
      branch: "Information Technology",
      year: "Final Year",
      cgpa: 8.42,
      skills: ["AWS", "Node.js", "Docker"],
      phone: "+91 90000 22222",
      resume_url: "",
      created_at: nowIso(),
    },
    {
      user_id: "user_sana",
      email: "sana.khan@dpgu.edu.in",
      name: "Sana Khan",
      role: "student",
      branch: "Electronics and Telecom",
      year: "Third Year",
      cgpa: 8.88,
      skills: ["Embedded C", "IoT", "Python"],
      phone: "+91 90000 33333",
      resume_url: "",
      created_at: nowIso(),
    },
    {
      user_id: "user_omkar",
      email: "omkar.kulkarni@dpgu.edu.in",
      name: "Omkar Kulkarni",
      role: "student",
      branch: "Mechanical Engineering",
      year: "Final Year",
      cgpa: 8.05,
      skills: ["CAD", "Quality", "Manufacturing"],
      phone: "+91 90000 44444",
      resume_url: "",
      created_at: nowIso(),
    },
  ],
  jobs: [
    {
      job_id: "job_tcs_digital",
      company: "TCS Digital",
      role: "Software Engineer",
      description:
        "Build production-grade web platforms, APIs, and cloud workflows for enterprise clients. Strong fundamentals and project experience preferred.",
      package_lpa: 7.2,
      location: "Pune / Hybrid",
      eligibility: "Computer Engineering, Information Technology, Electronics and Telecom",
      min_cgpa: 7.0,
      deadline: addDays(14),
      posted_by: "user_admin_demo",
      posted_at: nowIso(),
      status: "open",
    },
    {
      job_id: "job_deloitte_analyst",
      company: "Deloitte",
      role: "Technology Analyst",
      description:
        "Work with consulting teams on data, automation, and enterprise transformation projects. Includes client discovery and dashboard delivery.",
      package_lpa: 9.5,
      location: "Mumbai",
      eligibility: "All engineering branches",
      min_cgpa: 7.5,
      deadline: addDays(21),
      posted_by: "user_admin_demo",
      posted_at: nowIso(),
      status: "open",
    },
    {
      job_id: "job_capgemini_cloud",
      company: "Capgemini",
      role: "Cloud Engineer",
      description:
        "Join a cloud delivery team working on AWS, CI/CD, monitoring, and secure infrastructure automation for global accounts.",
      package_lpa: 8.0,
      location: "Bengaluru",
      eligibility: "Computer Engineering, Information Technology",
      min_cgpa: 7.2,
      deadline: addDays(18),
      posted_by: "user_admin_demo",
      posted_at: nowIso(),
      status: "open",
    },
    {
      job_id: "job_lnt_get",
      company: "L&T Technology Services",
      role: "Graduate Engineer Trainee",
      description:
        "A structured engineering trainee role across design, product validation, and manufacturing process improvement.",
      package_lpa: 6.4,
      location: "Vadodara",
      eligibility: "Mechanical Engineering, Electrical Engineering, Electronics and Telecom",
      min_cgpa: 6.8,
      deadline: addDays(10),
      posted_by: "user_admin_demo",
      posted_at: nowIso(),
      status: "open",
    },
    {
      job_id: "job_zs_bta",
      company: "ZS Associates",
      role: "Business Technology Analyst",
      description:
        "Solve analytics and product problems for healthcare and enterprise clients using SQL, Python, dashboards, and structured thinking.",
      package_lpa: 12.0,
      location: "Pune",
      eligibility: "All engineering branches",
      min_cgpa: 8.0,
      deadline: addDays(28),
      posted_by: "user_admin_demo",
      posted_at: nowIso(),
      status: "open",
    },
    {
      job_id: "job_infosys_specialist",
      company: "Infosys",
      role: "Systems Engineer Specialist",
      description:
        "Full-stack engineering role for graduates with strong coding, database, and communication skills.",
      package_lpa: 5.5,
      location: "Mysuru / Pune",
      eligibility: "Computer Engineering, Information Technology, Electronics and Telecom",
      min_cgpa: 6.5,
      deadline: addDays(12),
      posted_by: "user_admin_demo",
      posted_at: nowIso(),
      status: "open",
    },
  ],
  applications: [
    {
      application_id: "app_aarav_tcs",
      job_id: "job_tcs_digital",
      user_id: "user_student_demo",
      status: "interview",
      applied_at: nowIso(),
      cover_note: "I have built two React and FastAPI projects and would love to contribute.",
    },
    {
      application_id: "app_aarav_zs",
      job_id: "job_zs_bta",
      user_id: "user_student_demo",
      status: "shortlisted",
      applied_at: nowIso(),
      cover_note: "Strong interest in analytics and product problem solving.",
    },
    {
      application_id: "app_neha_deloitte",
      job_id: "job_deloitte_analyst",
      user_id: "user_neha",
      status: "offered",
      applied_at: nowIso(),
      cover_note: "Experienced in dashboards and SQL analytics.",
    },
    {
      application_id: "app_rohan_capgemini",
      job_id: "job_capgemini_cloud",
      user_id: "user_rohan",
      status: "applied",
      applied_at: nowIso(),
      cover_note: "Completed AWS Cloud Practitioner preparation.",
    },
    {
      application_id: "app_sana_lnt",
      job_id: "job_lnt_get",
      user_id: "user_sana",
      status: "interview",
      applied_at: nowIso(),
      cover_note: "Interested in embedded systems and product validation.",
    },
  ],
  posts: [
    {
      post_id: "post_drive",
      author_id: "user_admin_demo",
      author_name: "Placement Cell Admin",
      author_role: "admin",
      content:
        "Deloitte registration closes this Friday. Eligible students should update CGPA, resume link, and skills before applying.",
      type: "announcement",
      likes: ["user_student_demo", "user_neha", "user_rohan"],
      comments_count: 2,
      created_at: nowIso(),
    },
    {
      post_id: "post_prep",
      author_id: "user_neha",
      author_name: "Neha Shinde",
      author_role: "student",
      content:
        "Sharing my aptitude prep list in the group today. The number-series section helped me a lot for the last drive.",
      type: "post",
      likes: ["user_student_demo"],
      comments_count: 1,
      created_at: nowIso(),
    },
    {
      post_id: "post_mock",
      author_id: "user_admin_demo",
      author_name: "Placement Cell Admin",
      author_role: "admin",
      content:
        "Mock interview slots are open for final-year students. Pick one HR round and one technical round before Sunday.",
      type: "announcement",
      likes: ["user_student_demo", "user_sana"],
      comments_count: 0,
      created_at: nowIso(),
    },
  ],
  comments: [
    {
      comment_id: "cmt_drive_1",
      post_id: "post_drive",
      author_id: "user_student_demo",
      author_name: "Aarav Patil",
      content: "Updated my resume link. Thank you for the reminder.",
      created_at: nowIso(),
    },
    {
      comment_id: "cmt_drive_2",
      post_id: "post_drive",
      author_id: "user_neha",
      author_name: "Neha Shinde",
      content: "Will the shortlist be visible in the tracker?",
      created_at: nowIso(),
    },
    {
      comment_id: "cmt_prep_1",
      post_id: "post_prep",
      author_id: "user_rohan",
      author_name: "Rohan Jadhav",
      content: "Please share the verbal section too.",
      created_at: nowIso(),
    },
  ],
  notifications: [
    {
      notification_id: "notif_shortlist",
      user_id: "user_student_demo",
      type: "status_update",
      message: "Your application for Business Technology Analyst at ZS Associates is now shortlisted",
      link: "/dashboard",
      read: false,
      created_at: nowIso(),
    },
    {
      notification_id: "notif_job",
      user_id: "user_student_demo",
      type: "new_job",
      message: "New opening: Technology Analyst at Deloitte (9.5 LPA)",
      link: "/dashboard",
      read: false,
      created_at: nowIso(),
    },
  ],
});

const loadState = () => {
  try {
    const saved = window.localStorage.getItem(STATE_KEY);
    return saved ? JSON.parse(saved) : seedState();
  } catch (error) {
    return seedState();
  }
};

const saveState = (state) => {
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
};

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch (error) {
      return {};
    }
  }
  return data;
};

const response = (config, data, status = 200) => ({
  data,
  status,
  statusText: status === 200 ? "OK" : "Created",
  headers: {},
  config,
});

const fail = (config, status, detail) => {
  const error = new Error(detail);
  error.response = {
    data: { detail },
    status,
    statusText: detail,
    headers: {},
    config,
  };
  throw error;
};

const getCurrentUser = (state) => {
  const userId = window.localStorage.getItem(SESSION_KEY);
  return state.users.find((user) => user.user_id === userId) || null;
};

const requireUser = (state, config) => {
  const user = getCurrentUser(state);
  if (!user) fail(config, 401, "Not authenticated");
  return user;
};

const requireAdmin = (state, config) => {
  const user = requireUser(state, config);
  if (user.role !== "admin") fail(config, 403, "Admin access required");
  return user;
};

const publicUser = (user) => {
  const { email, ...safe } = user;
  return safe;
};

const enrichApplications = (state, applications) =>
  applications
    .map((application) => ({
      application,
      job: state.jobs.find((job) => job.job_id === application.job_id) || null,
      student: state.users.find((user) => user.user_id === application.user_id) || null,
    }))
    .sort((a, b) => new Date(b.application.applied_at) - new Date(a.application.applied_at));

const profileCompleteness = (user) => {
  const fields = ["branch", "year", "cgpa", "skills", "phone", "resume_url"];
  const filled = fields.filter((field) => {
    const value = user[field];
    return Array.isArray(value) ? value.length > 0 : value !== undefined && value !== null && value !== "";
  });
  return {
    percent: Math.round((filled.length / fields.length) * 100),
    missing: fields.filter((field) => !filled.includes(field)),
  };
};

const analytics = (state) => {
  const byStatusMap = state.applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});

  const companyMap = {};
  state.applications.forEach((app) => {
    const job = state.jobs.find((item) => item.job_id === app.job_id);
    if (!job) return;
    companyMap[job.company] = (companyMap[job.company] || 0) + 1;
  });

  const branchMap = {};
  state.applications
    .filter((app) => app.status === "offered")
    .forEach((app) => {
      const student = state.users.find((item) => item.user_id === app.user_id);
      const branch = student?.branch || "Unspecified";
      branchMap[branch] = (branchMap[branch] || 0) + 1;
    });

  const offeredPackages = state.applications
    .filter((app) => app.status === "offered")
    .map((app) => state.jobs.find((job) => job.job_id === app.job_id)?.package_lpa || 0)
    .filter(Boolean);

  const today = new Date();
  const appsOverTime = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    return {
      date: date.toISOString().slice(0, 10),
      count: index === 6 ? state.applications.length : Math.max(0, index - 1),
    };
  });

  return {
    by_status: Object.entries(byStatusMap).map(([status, count]) => ({ status, count })),
    top_companies: Object.entries(companyMap)
      .map(([company, applications]) => ({ company, applications }))
      .sort((a, b) => b.applications - a.applications),
    placements_by_branch: Object.entries(branchMap).map(([branch, count]) => ({ branch, count })),
    apps_over_time: appsOverTime,
    avg_lpa: offeredPackages.length
      ? Math.round((offeredPackages.reduce((sum, item) => sum + item, 0) / offeredPackages.length) * 100) / 100
      : 0,
    max_lpa: offeredPackages.length ? Math.max(...offeredPackages) : 0,
  };
};

const searchState = (state, q) => {
  const needle = (q || "").toLowerCase();
  if (!needle) return { jobs: [], students: [], companies: [] };

  const jobs = state.jobs.filter((job) =>
    [job.company, job.role, job.location, job.eligibility].some((value) => value?.toLowerCase().includes(needle)),
  );
  const students = state.users
    .filter((user) => user.role === "student")
    .filter((user) =>
      [user.name, user.branch, ...(user.skills || [])].some((value) => value?.toLowerCase().includes(needle)),
    )
    .map(publicUser);
  const companies = [...new Set(jobs.map((job) => job.company))];

  return { jobs: jobs.slice(0, 10), students: students.slice(0, 10), companies: companies.slice(0, 10) };
};

const rankedCompanies = (state) => {
  const counts = {};
  state.applications.forEach((application) => {
    const job = state.jobs.find((item) => item.job_id === application.job_id);
    if (!job) return;
    const current = counts[job.company] || { company: job.company, applications: 0, package_lpa: job.package_lpa };
    current.applications += 1;
    current.package_lpa = Math.max(current.package_lpa, job.package_lpa);
    counts[job.company] = current;
  });
  return Object.values(counts)
    .sort((a, b) => b.applications - a.applications)
    .slice(0, 8);
};

const handleDemoRequest = (config, apiBase) => {
  const state = loadState();
  const method = (config.method || "get").toLowerCase();
  const absolute = new URL(config.url, window.location.origin);
  const path = absolute.pathname.replace(apiBase, "") || "/";
  const body = parseBody(config.data);
  const params = { ...Object.fromEntries(absolute.searchParams), ...(config.params || {}) };

  if (method === "post" && path === "/auth/demo") {
    const role = body.role === "admin" ? "admin" : "student";
    const user = state.users.find((item) => item.role === role && item.user_id.includes(role === "admin" ? "admin" : "student"));
    window.localStorage.setItem(SESSION_KEY, user.user_id);
    return response(config, { user, session_token: `demo_${role}` });
  }

  if (method === "get" && path === "/auth/me") {
    return response(config, requireUser(state, config));
  }

  if (method === "post" && path === "/auth/logout") {
    window.localStorage.removeItem(SESSION_KEY);
    return response(config, { ok: true });
  }

  if (method === "get" && path === "/stats") {
    return response(config, {
      total_jobs: state.jobs.length,
      total_students: state.users.filter((user) => user.role === "student").length + 950,
      total_applications: state.applications.length,
      placements: state.applications.filter((app) => app.status === "offered").length + 124,
    });
  }

  if (method === "get" && path === "/jobs") {
    requireUser(state, config);
    return response(
      config,
      [...state.jobs].sort((a, b) => new Date(b.posted_at) - new Date(a.posted_at)),
    );
  }

  if (method === "post" && path === "/jobs") {
    const admin = requireAdmin(state, config);
    const job = {
      ...body,
      job_id: `job_${Date.now()}`,
      posted_by: admin.user_id,
      posted_at: nowIso(),
      status: "open",
      package_lpa: Number(body.package_lpa || 0),
      min_cgpa: Number(body.min_cgpa || 0),
    };
    state.jobs.unshift(job);
    state.notifications.push({
      notification_id: `notif_${Date.now()}`,
      user_id: "user_student_demo",
      type: "new_job",
      message: `New opening: ${job.role} at ${job.company} (${job.package_lpa} LPA)`,
      link: "/dashboard",
      read: false,
      created_at: nowIso(),
    });
    saveState(state);
    return response(config, job, 201);
  }

  const jobDeleteMatch = path.match(/^\/jobs\/([^/]+)$/);
  if (method === "delete" && jobDeleteMatch) {
    requireAdmin(state, config);
    const jobId = jobDeleteMatch[1];
    state.jobs = state.jobs.filter((job) => job.job_id !== jobId);
    state.applications = state.applications.filter((application) => application.job_id !== jobId);
    saveState(state);
    return response(config, { ok: true });
  }

  if (method === "post" && path === "/applications") {
    const user = requireUser(state, config);
    if (user.role !== "student") fail(config, 403, "Only students can apply");
    if (state.applications.some((app) => app.user_id === user.user_id && app.job_id === body.job_id)) {
      fail(config, 400, "Already applied to this job");
    }
    const application = {
      application_id: `app_${Date.now()}`,
      job_id: body.job_id,
      user_id: user.user_id,
      status: "applied",
      applied_at: nowIso(),
      cover_note: body.cover_note || "",
    };
    state.applications.unshift(application);
    saveState(state);
    return response(config, application, 201);
  }

  if (method === "get" && path === "/applications/me") {
    const user = requireUser(state, config);
    return response(config, enrichApplications(state, state.applications.filter((app) => app.user_id === user.user_id)));
  }

  if (method === "get" && path === "/admin/applications") {
    requireAdmin(state, config);
    return response(config, enrichApplications(state, state.applications));
  }

  const statusMatch = path.match(/^\/admin\/applications\/([^/]+)\/status$/);
  if (method === "put" && statusMatch) {
    requireAdmin(state, config);
    const application = state.applications.find((app) => app.application_id === statusMatch[1]);
    if (!application) fail(config, 404, "Application not found");
    application.status = body.status;
    state.notifications.push({
      notification_id: `notif_${Date.now()}`,
      user_id: application.user_id,
      type: "status_update",
      message: `Your application status is now ${body.status}`,
      link: "/dashboard",
      read: false,
      created_at: nowIso(),
    });
    saveState(state);
    return response(config, application);
  }

  if (method === "put" && path === "/profile") {
    const user = requireUser(state, config);
    Object.assign(user, body);
    saveState(state);
    return response(config, user);
  }

  if (method === "get" && path === "/profile/completeness") {
    return response(config, profileCompleteness(requireUser(state, config)));
  }

  if (method === "get" && path === "/classmates") {
    const user = requireUser(state, config);
    return response(
      config,
      state.users
        .filter((item) => item.role === "student" && item.user_id !== user.user_id)
        .filter((item) => !user.branch || item.branch === user.branch)
        .map(publicUser),
    );
  }

  if (method === "get" && path === "/trending-companies") {
    requireUser(state, config);
    return response(config, rankedCompanies(state));
  }

  if (method === "get" && path === "/jobs/recommended/me") {
    const user = requireUser(state, config);
    const cgpa = Number(user.cgpa || 0);
    return response(
      config,
      state.jobs
        .filter((job) => job.status === "open" && job.min_cgpa <= cgpa)
        .filter((job) => !user.branch || job.eligibility.toLowerCase().includes(user.branch.toLowerCase()) || job.eligibility.toLowerCase().includes("all"))
        .slice(0, 8),
    );
  }

  if (method === "get" && path === "/admin/analytics") {
    requireAdmin(state, config);
    return response(config, analytics(state));
  }

  if (method === "get" && path === "/search") {
    requireUser(state, config);
    return response(config, searchState(state, params.q));
  }

  if (method === "get" && path === "/notifications") {
    const user = requireUser(state, config);
    const items = state.notifications
      .filter((item) => item.user_id === user.user_id)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    return response(config, { items, unread: items.filter((item) => !item.read).length });
  }

  if (method === "put" && path === "/notifications/read-all") {
    const user = requireUser(state, config);
    state.notifications.forEach((item) => {
      if (item.user_id === user.user_id) item.read = true;
    });
    saveState(state);
    return response(config, { ok: true });
  }

  if (method === "get" && path === "/posts") {
    const user = requireUser(state, config);
    return response(
      config,
      [...state.posts]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .map((post) => ({
          ...post,
          liked_by_me: post.likes.includes(user.user_id),
          likes_count: post.likes.length,
        })),
    );
  }

  if (method === "post" && path === "/posts") {
    const user = requireUser(state, config);
    if (body.type === "announcement" && user.role !== "admin") fail(config, 403, "Only admins can post announcements");
    const post = {
      post_id: `post_${Date.now()}`,
      author_id: user.user_id,
      author_name: user.name,
      author_picture: user.picture,
      author_role: user.role,
      content: body.content,
      type: body.type || "post",
      likes: [],
      comments_count: 0,
      created_at: nowIso(),
    };
    state.posts.unshift(post);
    saveState(state);
    return response(config, post, 201);
  }

  const likeMatch = path.match(/^\/posts\/([^/]+)\/like$/);
  if (method === "post" && likeMatch) {
    const user = requireUser(state, config);
    const post = state.posts.find((item) => item.post_id === likeMatch[1]);
    if (!post) fail(config, 404, "Post not found");
    const liked = !post.likes.includes(user.user_id);
    post.likes = liked ? [...post.likes, user.user_id] : post.likes.filter((id) => id !== user.user_id);
    saveState(state);
    return response(config, { liked, likes_count: post.likes.length });
  }

  const commentsMatch = path.match(/^\/posts\/([^/]+)\/comments$/);
  if (method === "get" && commentsMatch) {
    requireUser(state, config);
    return response(config, state.comments.filter((comment) => comment.post_id === commentsMatch[1]));
  }

  if (method === "post" && commentsMatch) {
    const user = requireUser(state, config);
    const post = state.posts.find((item) => item.post_id === commentsMatch[1]);
    if (!post) fail(config, 404, "Post not found");
    const comment = {
      comment_id: `cmt_${Date.now()}`,
      post_id: post.post_id,
      author_id: user.user_id,
      author_name: user.name,
      author_picture: user.picture,
      content: body.content,
      created_at: nowIso(),
    };
    state.comments.push(comment);
    post.comments_count += 1;
    saveState(state);
    return response(config, comment, 201);
  }

  fail(config, 404, `Demo endpoint not found: ${method.toUpperCase()} ${path}`);
};

export function configureDemoApi(apiBase = "/demo-api") {
  if (configured || typeof window === "undefined") return;
  configured = true;

  axios.defaults.adapter = async (config) => {
    const url = new URL(config.url, window.location.origin);
    if (!url.pathname.startsWith(apiBase)) {
      fail(config, 404, `External request disabled in exhibition mode: ${url.pathname}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 180));
    return handleDemoRequest(config, apiBase);
  };
}

