export function scrollToSection(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const offset = window.innerWidth >= 768 ? 96 : 16;
  const top =
    targetId === "home"
      ? 0
      : window.scrollY + target.getBoundingClientRect().top - offset;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth",
  });
}
