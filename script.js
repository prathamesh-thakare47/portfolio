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
  fraud: {
    tag: "BANKING & RISK ANALYTICS",
    title: "Banking Fraud Analytics Dashboard",
    metric: "56,746 transactions · 95 fraud cases · 0.17% fraud rate",
    desc: "Built an end-to-end banking fraud analytics dashboard using Python, SQL, Power BI, and Excel to analyze transaction patterns and report key KPIs.",
    bullets: [
      "Cleaned and analyzed 56,746 banking transactions to identify 95 fraud cases (0.17% fraud rate).",
      "Analyzed transaction trends by hour of day and amount bins using Python and SQL queries.",
      "Designed interactive KPI cards and visual reporting views in Power BI.",
      "Supported live CSV upload for dynamic dashboard exploration."
    ],
    tech: ["Python", "SQL", "Power BI", "Excel", "Tableau"],
    live: "https://banking-fraud-analytics.vercel.app/",
    github: "https://github.com/prathamesh-thakare47/banking-fraud-analytics"
  },
  msme: {
    tag: "FINANCIAL ANALYTICS & BI",
    title: "AI-Powered MSME Financial Intelligence Dashboard",
    metric: "500 transactions · 3-page Power BI · ₹42,134 net loss identified",
    desc: "Built a financial analysis dashboard using Python, SQL, Excel, and Power BI to analyze MSME financial transactions, track income vs. expenses, and visualize payment status.",
    bullets: [
      "Cleaned and analyzed 500 sample financial transactions using Python (EDA) and SQL.",
      "Built a 3-page Power BI dashboard for income, expenses, and payment status.",
      "Identified a net loss of ₹42,134, with Marketing as the largest expense category (24.4%).",
      "Created monthly and category-wise expense breakdowns for business reporting."
    ],
    tech: ["Python", "Pandas", "SQL", "MySQL", "Power BI", "Excel"],
    live: "https://ai-powered-msme-financial-analysis.vercel.app/",
    github: "https://github.com/prathamesh-thakare47/AI-Powered-MSME-Financial-Analysis"
  },
  tracker: {
    tag: "ANALYTICS DASHBOARD & REPORTING",
    title: "Job Application Tracker",
    metric: "100+ applications · Live CSV import & export",
    desc: "Developed an interactive tracking dashboard to manage job applications, interviews, and offers with live KPIs, search, filtering, and CSV import/export.",
    bullets: [
      "Created a dashboard displaying KPIs such as Applied, Interview, Offer, and Rejected applications.",
      "Implemented search and filtering functionality by company, role, location, and status.",
      "Tracked 100+ applications with status distribution charts.",
      "Enabled dynamic CSV import and export for easy Excel reporting."
    ],
    tech: ["Python", "SQL", "MySQL", "Excel", "Power BI"],
    live: "https://job-application-tracker-three-pearl.vercel.app/",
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
    document.getElementById("modalLive").href = d.live;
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
