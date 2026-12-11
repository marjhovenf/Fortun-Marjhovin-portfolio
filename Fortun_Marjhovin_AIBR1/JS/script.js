const loadingElement = document.getElementById("loading");
const errorElement = document.getElementById("error");
const contentElement = document.getElementById("content");

function setText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text || "";
  }
}

function createListItem(text) {
  const item = document.createElement("li");
  item.textContent = text;
  return item;
}

function createImagePath(path) {
  if (!path) {
    return "";
  }

  return path.replace(/^images\//i, "IMAGE/");
}

function renderPersonalInfo(personalInfo) {
  setText("hero-name", personalInfo.name);
  setText("hero-title", personalInfo.title);
  setText("hero-tagline", personalInfo.tagline);

  const cta = document.getElementById("hero-cta");
  cta.textContent = personalInfo.ctaText;
  cta.href = personalInfo.ctaLink || "#projects";

  const profileImage = document.getElementById("profile-img");
  profileImage.src = createImagePath(personalInfo.profileImage);
  profileImage.alt = personalInfo.profileAlt || personalInfo.name || "";

  setText("about-intro", personalInfo.about.intro);
  setText("about-background", personalInfo.about.background);
  setText("about-goals", personalInfo.about.goals);

  const interests = document.getElementById("about-interests");
  interests.replaceChildren(
    ...personalInfo.about.interests.map(createListItem)
  );

  setText("contact-email-value", personalInfo.email);
  document.getElementById("contact-email").href =
    "mailto:" + personalInfo.email;

  setText("footer-text", "\u00A9 " + new Date().getFullYear() + " " + personalInfo.name);
}

function renderSocialLinks(socialLinks) {
  const list = document.getElementById("social-list");
  list.replaceChildren();

  socialLinks.forEach((social) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const icon = document.createElement("span");
    const copy = document.createElement("span");
    const label = document.createElement("span");
    const value = document.createElement("span");
    const arrow = document.createElement("span");

    const displayUrl = social.url.replace(/^https?:\/\/(www\.)?/i, "");
    link.className = "contact-card";
    link.href = social.url;
    link.setAttribute("aria-label", social.name + ": " + displayUrl);
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    icon.className = "contact-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = social.name.slice(0, 2).toUpperCase();

    copy.className = "contact-copy";
    label.className = "contact-label";
    label.textContent = social.name;
    value.className = "contact-value";
    value.textContent = displayUrl;
    copy.append(label, value);

    arrow.className = "contact-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "\u2197";

    link.append(icon, copy, arrow);
    item.appendChild(link);
    list.appendChild(item);
  });
}

function renderSkills(skills) {
  const skillsList = document.getElementById("skills-list");
  skillsList.replaceChildren();

  skills.forEach((skill) => {
    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = skill.category;

    const list = document.createElement("ul");
    skill.items.forEach((item) => list.appendChild(createListItem(item)));

    card.append(heading, list);
    skillsList.appendChild(card);
  });
}

function renderEducation(education) {
  const educationList = document.getElementById("education-list");
  educationList.replaceChildren();

  education.forEach((school) => {
    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = school.institution;

    const program = document.createElement("p");
    program.textContent = school.program || "";

    const years = document.createElement("p");
    years.className = "tags";
    years.textContent = school.years;

    const description = document.createElement("p");
    description.textContent = school.description;

    card.append(heading, program, years, description);
    educationList.appendChild(card);
  });
}

function renderProjects(projects) {
  const projectsList = document.getElementById("projects-list");
  const filterButtons = document.getElementById("filter-buttons");
  projectsList.replaceChildren();
  filterButtons.replaceChildren();

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card";

    if (project.image) {
      const image = document.createElement("img");
      image.src = createImagePath(project.image);
      image.alt = project.alt || project.title;
      card.appendChild(image);
    }

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const technologies = document.createElement("p");
    technologies.className = "tags";
    technologies.textContent = project.technologies.join(", ");

    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = "View project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.append(heading, description, technologies, link);
    projectsList.appendChild(card);
  });

  const technologies = [
    "All",
    ...new Set(projects.flatMap((project) => project.technologies))
  ];

  technologies.forEach((technology) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = technology;
    button.classList.toggle("active", technology === "All");

    button.addEventListener("click", () => {
      filterButtons.querySelectorAll("button").forEach((item) => {
        item.classList.remove("active");
      });
      button.classList.add("active");

      Array.from(projectsList.children).forEach((card, index) => {
        const matches =
          technology === "All" ||
          projects[index].technologies.includes(technology);
        card.hidden = !matches;
      });
    });

    filterButtons.appendChild(button);
  });
}

function setupInterface() {
  const menuButton = document.getElementById("menu-btn");
  const nav = document.getElementById("nav");
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  const themeButton = document.getElementById("theme-btn");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  const updateThemeButton = (isDark) => {
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    themeButton.setAttribute("aria-label", label);
    themeButton.title = label;
  };
  updateThemeButton(document.body.classList.contains("dark"));

  themeButton.addEventListener("click", () => {
    const switchTheme = () => {
      const isDark = document.body.classList.toggle("dark");
      updateThemeButton(isDark);
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    };

    if (document.startViewTransition) {
      const buttonBounds = themeButton.getBoundingClientRect();
      document.documentElement.style.setProperty(
        "--theme-toggle-x",
        buttonBounds.left + buttonBounds.width / 2 + "px"
      );
      document.documentElement.style.setProperty(
        "--theme-toggle-y",
        buttonBounds.top + buttonBounds.height / 2 + "px"
      );
      document.startViewTransition(switchTheme);
    } else {
      switchTheme();
    }
  });

  const topButton = document.getElementById("top-btn");
  window.addEventListener("scroll", () => {
    topButton.hidden = window.scrollY < 300;
  });

  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

async function loadPortfolio() {
  try {
    const response = await fetch("data/portfolio.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Could not load portfolio data.");
    }

    const portfolio = await response.json();
    renderPersonalInfo(portfolio.personalInfo);
    renderSocialLinks(portfolio.socialLinks);
    renderSkills(portfolio.skills);
    renderEducation(portfolio.education);
    renderProjects(portfolio.projects);
    setupInterface();

    loadingElement.hidden = true;
    contentElement.hidden = false;
  } catch (error) {
    loadingElement.hidden = true;
    errorElement.hidden = false;
    errorElement.textContent =
      "Error loading portfolio: " + error.message;
  }
}

loadPortfolio();