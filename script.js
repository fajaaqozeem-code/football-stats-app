// Load matches from localStorage
let matches = JSON.parse(localStorage.getItem('matches')) || [];

// Render matches on page load
document.addEventListener('DOMContentLoaded', renderMatches);

function addMatch() {
  const teamInput = document.getElementById('team');
  const goalsInput = document.getElementById('goals');
  
  const team = teamInput.value.trim();
  const goals = goalsInput.value;
  
  // Validation
  if (!team) {
    alert('Please enter a team name');
    return;
  }
  
  if (goals === '' || goals < 0) {
    alert('Please enter a valid number of goals');
    return;
  }
  
  // Add match to array
  const match = {
    id: Date.now(),
    team: team,
    goals: parseInt(goals)
  };
  
  matches.push(match);
  
  // Save to localStorage
  localStorage.setItem('matches', JSON.stringify(matches));
  
  // Clear inputs
  teamInput.value = '';
  goalsInput.value = '';
  
  // Re-render
  renderMatches();
  
  // Focus back on team input
  teamInput.focus();
}

function deleteMatch(id) {
  matches = matches.filter(match => match.id !== id);
  localStorage.setItem('matches', JSON.stringify(matches));
  renderMatches();
}

function renderMatches() {
  const list = document.getElementById('list');
  list.innerHTML = '';
  
  if (matches.length === 0) {
    list.innerHTML = '<div class="empty-state">No matches added yet. Add one to get started!</div>';
    return;
  }
  
  matches.forEach(match => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="match-info">
        <div class="team-name">${escapeHtml(match.team)}</div>
        <div class="goals">⚽ ${match.goals} ${match.goals === 1 ? 'goal' : 'goals'}</div>
      </div>
      <button class="delete-btn" onclick="deleteMatch(${match.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

// Security: Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Allow Enter key to add match
document.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    const goalsInput = document.getElementById('goals');
    if (document.activeElement === goalsInput) {
      addMatch();
    }
  }
});
