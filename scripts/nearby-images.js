(() => {
  const sources = document.querySelectorAll("source[data-nearby]");
  const reveal = img => img.parentElement.querySelector("source[data-nearby]")?.remove();
  const all = () => sources.forEach(source => source.remove());
  if (!("IntersectionObserver" in window)) return all();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      observer.unobserve(entry.target);
      reveal(entry.target);
    }
  }, {rootMargin:"160px 0px"});
  for (const source of sources) observer.observe(source.parentElement.querySelector("img"));
  window.addEventListener("beforeprint", () => { observer.disconnect(); all(); }, {once:true});
})();
