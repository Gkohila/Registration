function validateForm() {
    let isValid = true;
  
    // Get fields
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let password = document.getElementById("password");
    let cpassword = document.getElementById("cpassword");
  
    // Clear previous errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
  
    // Name validation
    if (name.value.trim() === "") {
      setError(name, "Name is required");
      isValid = false;
    }
  
    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
      setError(email, "Enter a valid email");
      isValid = false;
    }
  
    // Phone validation (10 digits)
    let phonePattern = /^[0-9]{10}$/;
    if (!phone.value.match(phonePattern)) {
      setError(phone, "Enter valid 10-digit number");
      isValid = false;
    }
  
    // Password validation
    if (password.value.length < 6) {
      setError(password, "Password must be at least 6 characters");
      isValid = false;
    }
  
    // Confirm password
    if (cpassword.value !== password.value || cpassword.value === "") {
      setError(cpassword, "Passwords do not match");
      isValid = false;
    }
  
    if (isValid) {
      // ✅ Show popup message only
      alert("Successfully Submitted!");
      document.getElementById("regForm").reset();
    }
  
    return false; // prevent actual form submission (page won't reload)
  }
  
  function setError(input, message) {
    let errorElement = input.nextElementSibling;
    if (errorElement) errorElement.textContent = message;
  }
  