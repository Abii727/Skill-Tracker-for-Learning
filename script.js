let courses = JSON.parse(localStorage.getItem('courses')) || [];

function save() {
  localStorage.setItem('courses', JSON.stringify(courses));
}

function addCourse() {
  const name = document.getElementById('name').value;
  const total = parseInt(document.getElementById('totalModules').value);
  const completed = parseInt(document.getElementById('completedModules').value);
  const deadline = document.getElementById('deadline').value;
  const nextTopic = document.getElementById('nextTopic').value;

  if (!name || !total) {
    alert("Please enter course name & total modules.");
    return;
  }

  const newCourse = { name, total, completed, deadline, nextTopic };
  courses.push(newCourse);
  save();
  renderCourses();

  // Clear form
  document.getElementById('name').value = "";
  document.getElementById('totalModules').value = "";
  document.getElementById('completedModules').value = "";
  document.getElementById('deadline').value = "";
  document.getElementById('nextTopic').value = "";
}

function deleteCourse(index) {
  courses.splice(index, 1);
  save();
  renderCourses();
}

function markDone(index) {
  courses[index].completed = courses[index].total; // 100%
  courses[index].nextTopic = "Completed";
  save();
  renderCourses();
}

function calculateDaysLeft(deadline) {
  if (!deadline) return "No deadline";
  const now = new Date();
  const end = new Date(deadline);
  const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  return diff < 0 ? "Expired" : diff + " days left";
}

function renderCourses() {
  const list = document.getElementById('courseList');
  list.innerHTML = "";

  courses.forEach((c, index) => {
    const percent = ((c.completed / c.total) * 100).toFixed(0);

    const courseDiv = document.createElement('div');
    courseDiv.className = 'course';

    courseDiv.innerHTML = `
      <div class="course-title">${c.name}</div>
      <div>Next Topic: ${c.nextTopic || '-'}</div>
      <div>Deadline: ${calculateDaysLeft(c.deadline)}</div>

      <div class="progress-bar">
        <div class="progress-fill" style="width: ${percent}%">${percent}%</div>
      </div>

      <div class="actions">
        <button class="done-btn" onclick="markDone(${index})">Mark Done</button>
        <button onclick="deleteCourse(${index})">Delete</button>
      </div>
    `;

    list.appendChild(courseDiv);
  });
}

// Initial render
renderCourses();