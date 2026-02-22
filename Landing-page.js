// Load header dynamically
fetch("header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header-container").innerHTML = data;

    // After header loads, activate scripts
    const toggleBtn = document.getElementById("modeToggle");
    const body = document.body;
  });