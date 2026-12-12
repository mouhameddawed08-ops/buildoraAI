
const promptInput = document.getElementById("prompt");
const buildBtn = document.getElementById("buildBtn");
const status = document.getElementById("status");

buildBtn.addEventListener("click", function () {
  const description = promptInput.value.trim();

  if (!description) {
    status.textContent = "Please describe the website you want to build.";
    return;
  }

  status.textContent = "✦ Your project description is ready!";

  console.log("Buildora AI Project:", description);
});
