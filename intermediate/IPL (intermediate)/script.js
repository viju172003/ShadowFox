document.getElementById("pollForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const options = document.getElementsByName("player");
  let selected = "";
  for (let option of options) {
    if (option.checked) {
      selected = option.value;
      break;
    }
  }

  if (selected) {
    document.getElementById("pollResult").innerText = `You voted for: ${selected}`;
  } else {
    document.getElementById("pollResult").innerText = "Please select a player to vote!";
  }
});
``
