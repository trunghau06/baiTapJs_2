const fullName = document.getElementById("fullName").value.trim();
const age = document.getElementById("age").value.trim();
const gender = document.querySelector('input[name="gender"]:checked')?.value || "Không rõ";
const university = document.getElementById("university").value || "Chưa chọn";