// Shared by the worker, boss and archive pages: the small name bubbles shown
// on the left of a task for the worker(s) it's assigned to.
const ASSIGNEE_COLORS = ["#2f7de1", "#e07b2f", "#2fa36b", "#a04fd6", "#d6455d", "#3aa6b0"];

// Fixed colours for the regular crew so nobody shares one; anyone else
// added later gets a colour picked from their name.
const FIXED_COLORS = { Selvan: "#2fa36b", Ayush: "#2f7de1", Yadvinder: "#e07b2f" };

function assigneeColor(name) {
  if (FIXED_COLORS[name]) return FIXED_COLORS[name];
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return ASSIGNEE_COLORS[h % ASSIGNEE_COLORS.length];
}

// Returns a column of bubbles, or null when nobody is assigned.
function renderAssignees(names) {
  if (!names || !names.length) return null;
  const col = document.createElement("div");
  col.className = "assignee-col";
  for (const name of names) {
    const b = document.createElement("span");
    b.className = "assignee-bubble";
    b.textContent = name;
    b.style.background = assigneeColor(name);
    col.appendChild(b);
  }
  return col;
}
