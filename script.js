document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

// Active navbar link on scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
sections.forEach((sec) => observer.observe(sec));

// Copy to clipboard buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = prev), 1400);
    } catch {
      btn.textContent = "Failed";
    }
  });
});

// Project Details Modal
const projectData = {
  msme: {
    tag: "FINANCIAL ANALYTICS & ML",
    title: "AI-Powered MSME Financial Intelligence & Cash Flow Prediction System",
    metric: "500 transactions analyzed · Isolation Forest & Linear Regression",
    desc: "Built a financial analysis and cash flow prediction system using Python, MySQL, and Power BI to analyze MSME financial transactions, identify trends, detect anomalies, and visualize actionable insights.",
    bullets: [
      "Analyzed 500 financial transactions to identify income, expenses, and payment trends.",
      "Performed data cleaning and Exploratory Data Analysis (EDA) using Python.",
      "Used SQL queries to analyze financial performance, customer transactions, and payment status.",
      "Developed an interactive Power BI dashboard to visualize financial insights.",
      "Applied Isolation Forest for anomaly detection and Linear Regression for income prediction."
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "MySQL", "Power BI"],
    github: "https://github.com/prathamesh-thakare47/AI-Powered-MSME-Financial-Analysis"
  },
  tracker: {
    tag: "WEB APPLICATION & DASHBOARD",
    title: "Job Application Tracker | Web Application",
    metric: "MySQL + Streamlit · Excel & CSV report export",
    desc: "Developed an interactive web application to manage and track job applications, interviews, and follow-ups in a centralized MySQL-backed dashboard.",
    bullets: [
      "Created a dashboard displaying KPIs such as Applied, Interview, Offer, and Rejected applications.",
      "Implemented search and filtering functionality by company, role, location, and status.",
      "Integrated MySQL database to store and update application records.",
      "Generated reports using SQL queries and enabled Excel and CSV data exports."
    ],
    tech: ["Python", "Streamlit", "MySQL", "Pandas", "Altair", "SQL"],
    github: "https://github.com/prathamesh-thakare47/Job-Application-Tracker"
  }
};

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const d = projectData[btn.dataset.modal];
    if (!d) return;
    document.getElementById("modalTag").textContent = d.tag;
    document.getElementById("modalTitle").textContent = d.title;
    document.getElementById("modalMetric").textContent = d.metric;
    document.getElementById("modalDesc").textContent = d.desc;
    document.getElementById("modalBullets").innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join("");
    document.getElementById("modalTech").innerHTML = d.tech.map((t) => `<span class="pill">${t}</span>`).join("");
    document.getElementById("modalGithub").href = d.github;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// Contact form -> opens pre-filled mailto
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const subject = document.getElementById("cSubject").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:thakareprathmesh47@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  document.getElementById("formStatus").textContent = "Opening your email app with this message...";
});
