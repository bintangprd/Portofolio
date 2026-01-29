function glowSection(id) {
    const section = document.getElementById(id);
    if (!section) return;

    section.classList.remove("highlight-glow");
    void section.offsetWidth;
    section.classList.add("highlight-glow");
}

function scrollToHome() {
    document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    glowSection("home");
}

function scrollToTentang() {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
    glowSection("about");
}

function scrollToProject() {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    glowSection("projects");
}

function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    glowSection("contact");
}
