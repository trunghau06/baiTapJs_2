const fullName = document.getElementById("fullName").value;
const age = document.getElementById("age").value;
const genderInput = document.querySelector('input[name="gender"]:checked');
const gender = genderInput ? genderInput.value : "";
const university = document.getElementById("university").value;

  // Lấy danh sách sở thích (checkbox)
  const hobbies = Array.from(document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked'))
                       .map(cb => cb.parentElement.textContent.trim());
