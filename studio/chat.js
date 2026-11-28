const byId = (id) => document.getElementById(id);
const directory = byId("directory");
const messages = byId("messages");
const choices = byId("choices");
const picker = byId("picker");
const conversation = byId("conversation");
let current;
let key;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text, className, action) {
  const node = element("button", text, className);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}
function face(id) {
  const img = element("img");
  img.src = "/studio/portraits/" + id + "-face.webp";
  img.alt = "";
  return img;
}
for (const [id, agent] of Object.entries(agents)) {
  const link = element("a", "", "agent");
  link.href = "#" + id;
  const label = element("span");
  label.append(element("b", agent.name), element("small", agent.field));
  link.append(face(id), label);
  directory.append(link);
}
function message(kind, text) {
  const block = element("div", "", "message " + kind);
  const author = element("div", "", "speaker");
  if (kind !== "visitor") author.append(face(key));
  author.append(kind === "visitor" ? "You" : current.name);
  block.append(author, element("p", text));
  messages.append(block);
}
function showPicker(focus) {
  messages.replaceChildren();
  choices.replaceChildren();
  conversation.hidden = true;
  picker.hidden = false;
  if (focus) byId("scenarios").firstElementChild.focus();
}
function start(scene) {
  picker.hidden = true;
  conversation.hidden = false;
  byId("scene-title").textContent = scene.title;
  messages.replaceChildren();
  message("visitor", scene.prompt);
  message("agent", scene.answer);
  choices.replaceChildren();
  for (const [choice, outcome] of scene.options) {
    choices.append(button(choice, "choice", () => {
      message("visitor", choice);
      message("result", outcome);
      const again = button("Try another scenario", "again", () => showPicker(true));
      choices.replaceChildren(again);
      again.focus();
    }));
  }
  choices.firstElementChild.focus();
}
function selectProfile() {
  const id = location.hash.slice(1).toLowerCase();
  key = Object.hasOwn(agents, id) ? id : "mika";
  current = agents[key];
  for (const link of directory.children) {
    if (link.hash === "#" + key) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title = current.name + " · " + current.role + " | ACES Agents";
  document.documentElement.style.setProperty("--accent", current.color);
  const portrait = byId("portrait");
  portrait.src = "/studio/portraits/" + key + ".webp";
  portrait.alt = current.name + ", " + current.role;
  portrait.parentElement.dataset.label = current.role;
  byId("headline").textContent = current.headline;
  byId("intro").textContent = current.intro;
  byId("inquiry").href = "mailto:acesintelligenceph@gmail.com?subject=" + encodeURIComponent("Custom agent inquiry · " + current.role);
  byId("scenarios").replaceChildren(...current.scenarios.map((scene) =>
    button(scene.title, "scenario", () => start(scene))
  ));
  showPicker(false);
}
byId("reset").addEventListener("click", () => showPicker(true));
window.addEventListener("hashchange", selectProfile);
selectProfile();
