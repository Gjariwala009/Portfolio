const STAGE_DATA = {
  "1": {
    module: "privacy_scrubber.py",
    title: "On-Premise Ephemeral Tokenization & Prompt-Injection Quarantine",
    desc: "Masks clinician emails, Luhn-validated 10-digit Health Card Numbers (+ version codes), and RFC 1918 / CGNAT / IPv6 ULA subnets inside an in-memory vault while quarantining adversarial log injection payloads before anything leaves the perimeter.",
    code: "RAW LOG     : sshd[4821]: Failed login nurse.jane@hospital.ca (HCN: 9876543210) from 45.155.205.233 -> 10.0.0.15\nSANITIZED   : sshd[4821]: Failed login [EMAIL_1] (HCN: [HCN_1]) from 45.155.205.233 -> [INTERNAL_IP_1]"
  },
  "2": {
    module: "threat_intel.py",
    title: "Routable Public IP Threat-Intelligence Enrichment",
    desc: "Extracts strictly non-private IPv4/IPv6 indicators after local scrubbing and enriches them via AbuseIPDB confidence scoring and ip-api.com (country, ASN, ISP, Proxy/Tor status) without ever exposing internal hostnames or patient IDs.",
    code: "PUBLIC IP   : 45.155.205.233\nTHREAT INTEL: Country=NL | ASN=AS49870 | AbuseConfidence=100% | TotalReports=1,842 | Proxy/Tor=True"
  },
  "3": {
    module: "ai_triage.py",
    title: "Gemini 3 Flash Structured Triage + Deterministic Rule Fallback",
    desc: "Dispatches sanitized telemetry + threat intel to Gemini 3 Flash enforcing strict JSON schema and canonical MITRE ATT&CK tactic IDs—automatically falling back to an offline deterministic SOC rules engine if external APIs are unavailable.",
    code: "SEVERITY    : HIGH\nMITRE ATT&CK: TA0006 - Credential Access\nSUMMARY     : External host 45.155.205.233 attempted credential access against [EMAIL_1] ([HCN_1]) -> [INTERNAL_IP_1]"
  },
  "4": {
    module: "dashboard.py",
    title: "Single-Invocation Local Re-Hydration & Vault Wipe",
    desc: "Restores original entities solely in the local SOC analyst view so containment checklists remain actionable—then immediately clears the ephemeral token vault from memory before concluding the stateless request.",
    code: "ANALYST VIEW: Host 45.155.205.233 targeted nurse.jane@hospital.ca (HCN: 9876543210) on internal host 10.0.0.15.\nVAULT STATE : Token vault wiped cleanly at request completion (0 persisted PHI/PII bytes)."
  }
};

// Stage selector
const stageBtns = document.querySelectorAll(".stage-btn");
const stageModule = document.getElementById("stageModule");
const stageTitle = document.getElementById("stageTitle");
const stageDesc = document.getElementById("stageDesc");
const stageCode = document.getElementById("stageCode");

stageBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    stageBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const info = STAGE_DATA[btn.dataset.stage];
    if (!info) return;
    stageModule.textContent = info.module;
    stageTitle.textContent = info.title;
    stageDesc.textContent = info.desc;
    stageCode.textContent = info.code;
  });
});

// Project category filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = target === "all" || card.dataset.category === target;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Theme toggle
const rootEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(next);
});

// Mobile menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Copy email helper
const copyEmailBtn = document.getElementById("copyEmailHero");
const toast = document.getElementById("toast");

copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("gavinjariwala97@gmail.com");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  } catch {
    window.location.href = "mailto:gavinjariwala97@gmail.com";
  }
});
