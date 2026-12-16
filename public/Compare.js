let collegeChart;

// Search for colleges using our backend
async function searchColleges() {
  const name = document.getElementById('collegeName').value;
  const message = document.getElementById('message');
  const table = document.getElementById('searchTable');

  table.innerHTML = '';
  message.textContent = 'Searching...';

  const response = await fetch(`/search/${encodeURIComponent(name)}`);
  const colleges = await response.json();

  if (!response.ok) {
    message.textContent = colleges.message;
    return;
  }

  if (colleges.length === 0) {
    message.textContent = 'No colleges found';
    return;
  }

  message.textContent = '';
  addRow(table, 'th', ['College', 'State', 'Cost', 'Grad Rate', 'Earnings', '']);

  colleges.forEach((college) => {
    const row = addRow(table, 'td', [
      college.name,
      college.state,
      college.cost === null ? 'N/A' : `$${college.cost.toLocaleString()}`,
      college.gradRate === null ? 'N/A' : `${Math.round(college.gradRate * 100)}%`,
      college.earnings === null ? 'N/A' : `$${college.earnings.toLocaleString()}`,
      '',
    ]);

    const button = document.createElement('button');
    button.textContent = 'Save';
    button.onclick = () => saveCollege(college);
    row.lastChild.appendChild(button);
  });
}

// Add one row to the table
function addRow(table, cellType, values) {
  const row = document.createElement('tr');
  values.forEach((value) => {
    const cell = document.createElement(cellType);
    cell.textContent = value;
    row.appendChild(cell);
  });
  table.appendChild(row);
  return row;
}

// Save a college to the database
async function saveCollege(college) {
  const response = await fetch('/college', {
    method: 'POST',
    body: JSON.stringify(college),
    headers: {
      'content-type': 'application/json',
    },
  });
  const result = await response.json();

  const message = document.getElementById('message');
  message.textContent = response.ok ? `${college.name} saved!` : result.message;

  await loadSavedColleges();
}

// Get saved colleges and show them in a chart
async function loadSavedColleges() {
  const response = await fetch('/colleges');
  const colleges = await response.json();

  if (!response.ok) {
    document.getElementById('message').textContent = colleges.message;
    return;
  }

  if (collegeChart) {
    collegeChart.destroy();
  }

  collegeChart = new Chart(document.getElementById('collegeChart'), {
    type: 'bar',
    data: {
      labels: colleges.map((college) => college.college_name),
      datasets: [
        {
          label: 'Yearly Cost ($)',
          data: colleges.map((college) => college.college_cost),
          backgroundColor: '#f59e0b',
        },
        {
          label: 'Earnings After College ($)',
          data: colleges.map((college) => college.college_earnings),
          backgroundColor: '#2563eb',
        },
      ],
    },
  });
}

window.onload = loadSavedColleges;