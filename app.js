function showMessage() {
  showOutput("Appointment feature coming soon!");
}

function submitForm() {
  showOutput("Form submitted successfully!");
}

function bookAppointment() {
  let name = document.getElementById("name").value.trim();
  let date = document.getElementById("date").value;

  if (name === "" || date === "") {
    showOutput("⚠️ Please fill all fields");
    return;
  }

  showOutput(`✅ Appointment booked for ${name} on ${date}`);

  // reset form
  document.getElementById("name").value = "";
  document.getElementById("date").value = "";
}

/* Reusable output function */
function showOutput(message) {
  let output = document.getElementById("output");

  if (!output) {
    output = document.createElement("p");
    output.id = "output";
    output.style.textAlign = "center";
    output.style.marginTop = "10px";
    document.body.appendChild(output);
  }

  output.innerText = message;
}