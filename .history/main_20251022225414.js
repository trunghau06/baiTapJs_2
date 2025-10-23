document.getElementById("infoForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Ngăn reload trang

  // Lấy giá trị họ tên, tuổi
  const fullName = document.getElementById("fullName").value;
  const age = document.getElementById("age").value;

  // Lấy giới tính (nếu chưa chọn thì sẽ ra undefined)
  const genderInput = document.querySelector('input[name="gender"]:checked');
  const gender = genderInput ? genderInput.value : "";

  // Lấy trường đại học
  const university = document.getElementById("university").value;

  // Lấy danh sách sở thích (checkbox)
  const hobbies = Array.from(document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked'))
                       .map(cb => cb.parentElement.textContent.trim());

  // Gán nội dung ra thẻ profile
  const profileContent = `
    <p><strong>👤 Họ và Tên:</strong> ${fullName}</p>
    <p><strong>🎂 Tuổi:</strong> ${age}</p>
    <p><strong>⚧ Giới Tính:</strong> ${gender}</p>
    <p><strong>🎓 Trường Đại Học:</strong> ${university}</p>
    <p><strong>🎨 Sở Thích:</strong> ${hobbies.join(", ")}</p>
  `;

  // Hiển thị profile card
  const card = document.getElementById("profileCard");
  const content = document.getElementById("profileContent");

  content.innerHTML = profileContent;
  card.style.display = "block";

  // Hiệu ứng xuất hiện
  card.style.animation = "fadeIn 0.6s ease";

  document.querySelector(".form-box").style.display = "none";
});
