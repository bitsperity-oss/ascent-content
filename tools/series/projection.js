// The continuous cut is a plain video, including when scripting is off.
// Every chapter button seeks within the same resource. Leave the user's
// volume, captions and playback rate alone when moving between chapters.
const projection = document.querySelector("video");
const missing = document.getElementById("missing");
const jumps = [...document.querySelectorAll("button[data-start]")];
const begin = document.getElementById("begin");
// Leave the poster and a single start control in place while the
// browser looks up the chapter table in a large local file.
function controls() {
  projection.controls = true;
  begin.hidden = true;
}
if (!projection.error) {
  projection.controls = false;
  begin.hidden = false;
}
begin.onclick = () => {
  controls();
  projection.focus({ preventScroll: true });
  projection.play().catch(() => { missing.hidden = !projection.error; });
};
projection.addEventListener("play", controls);
let current = -1;
function mark() {
  const index = jumps.findLastIndex(button => +button.dataset.start <= projection.currentTime);
  if (index === current) return;
  jumps[current]?.removeAttribute("aria-current");
  jumps[index]?.setAttribute("aria-current", "true");
  current = index;
}
for (const jump of jumps) {
  jump.onclick = () => {
    controls();
    projection.currentTime = +jump.dataset.start;
    projection.focus({ preventScroll: true });
    projection.scrollIntoView({ block: "center" });
    projection.play().catch(() => { missing.hidden = !projection.error; });
  };
}
projection.addEventListener("timeupdate", mark);
projection.addEventListener("seeked", mark);
projection.addEventListener("error", () => { controls(); missing.hidden = false; });
missing.hidden = !projection.error;
mark();
