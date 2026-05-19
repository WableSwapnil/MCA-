const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzIWYlK0JDCpnVh1QIs1YDo8A2ecokrQf-BMhXuSCG7MzswoiLCqJBz-8ffP7Q9Kqd_/exec";

const citiesByState = {
  Maharashtra: ["Mumbai", "Navi Mumbai", "Pune", "Nagpur", "Thane", "Nashik"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
  Delhi: ["New Delhi", "Dwarka", "Rohini"],
  Rajasthan: ["Jaipur", "Udaipur", "Jodhpur", "Kota"],
  "Madhya Pradesh": ["Indore", "Bhopal", "Gwalior", "Jabalpur"],
  Telangana: ["Hyderabad", "Warangal"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  "Uttar Pradesh": ["Lucknow", "Noida", "Ghaziabad", "Kanpur"],
  Other: ["Other"],
};

const form = document.querySelector("#enquiryForm");
const stateSelect = document.querySelector("#stateSelect");
const citySelect = document.querySelector("#citySelect");
const formStatus = document.querySelector("#formStatus");

Object.keys(citiesByState).forEach((state) => {
  const option = document.createElement("option");
  option.value = state;
  option.textContent = state;
  stateSelect.append(option);
});

stateSelect.addEventListener("change", () => {
  citySelect.innerHTML = '<option value="">Select City</option>';
  citySelect.disabled = !stateSelect.value;

  if (!stateSelect.value) return;

  citiesByState[stateSelect.value].forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    citySelect.append(option);
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.className = "form-status";

  if (!form.checkValidity()) {
    formStatus.textContent = "Please complete all required fields correctly.";
    form.reportValidity();
    return;
  }

  const submitButton = form.querySelector("button[type='submit']");
  const formData = new FormData(form);
  const payload = {
    timestamp: new Date().toISOString(),
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    mobile: `'${formData.get("countryCode")} ${formData.get("mobile").trim()}`,
    state: formData.get("state"),
    city: formData.get("city"),
    passingYear: formData.get("passingYear"),
    consent: formData.get("consent") === "on" ? "Yes" : "No",
    source: window.location.href,
  };

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";
  formStatus.textContent = "";

  try {
    if (!GOOGLE_SCRIPT_URL) {
      const savedLeads = JSON.parse(localStorage.getItem("itmMcaLeads") || "[]");
      savedLeads.push(payload);
      localStorage.setItem("itmMcaLeads", JSON.stringify(savedLeads));
      throw new Error("Google Apps Script URL is not configured yet.");
    }

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    form.reset();
    citySelect.innerHTML = '<option value="">Select City</option>';
    citySelect.disabled = true;
    formStatus.className = "form-status success";
    formStatus.textContent = "Thank you. Your enquiry has been submitted.";
  } catch (error) {
    formStatus.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit";
  }
});
