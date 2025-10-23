document.getElementById("inputImage").addEventListener("change", function (e) {
    const file    = e.target.files[0];
    const preview = document.getElementById("previewImage");
    if (file) {
      const reader    = new FileReader();
      reader.onload   = function (event) {
          preview.src = event.target.result;
          preview.style.display = "block";
      };
      reader.readAsDataURL(file);
    }
});

document.getElementById("infoForm").addEventListener("submit", function (e) {
    e.preventDefault(); 

    const fullName    = document.getElementById("fullName").value;
    const age         = document.getElementById("age").value;
    const genderInput = document.querySelector('input[name="gender"]:checked');
    const gender      = genderInput ? (genderInput.value === "male" ? "Nam" : "Nữ") : "";
    const university  = document.getElementById("university").value;

    const hobbies = Array.from(
      document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked')
    ).map(cb => cb.parentElement.textContent.trim());
    const hobbiesText = hobbies.length > 0 ? hobbies.join(", ") : "Không có";

    const image = document.getElementById("previewImage").src;

    const profileHTML = `
      <div class="profile-info">
        <img src="${image}" alt="Avatar" class="avatar">
        <div class="profile-text-box">
          <h2 class="profile-name">${fullName}</h2>
          <p><strong>Tuổi:</strong> ${age}</p>
          <p><strong>Giới tính:</strong> ${gender}</p>
          <p><strong>Trường:</strong> ${university}</p>
          <p><strong>Sở thích:</strong> ${hobbiesText}</p>
        </div>
      </div>
    `;


    document.querySelector(".form-box").style.display = "none";
    const profileCard    = document.getElementById("profileCard");
    const profileContent = document.getElementById("profileContent");

    profileContent.innerHTML    = profileHTML;
    profileCard.style.display   = "block";
    profileCard.style.animation = "fadeIn 0.6s ease";
});
