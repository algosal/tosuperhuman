var switchToggle = document.getElementById('switch-toggle');
let profile_visibility=''; 
switchToggle.addEventListener('change', function() {
  if (this.checked) {
    console.log('Switch is ON');
    profile_visibility = 'public';
    // Perform actions when the switch is ON
  } else {
    console.log('Switch is OFF');
    profile_visibility = 'private';
    // Perform actions when the switch is OFF
  }
});
