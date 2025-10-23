document.addEventListener('DOMContentLoaded', function() {
    const infoForm = document.getElementById('infoForm');
    const profileCard = document.getElementById('profileCard');
    const profileContent = document.getElementById('profileContent');
    const inputImage = document.getElementById('inputImage');
    const previewImage = document.getElementById('previewImage');
    const uploadText = document.querySelector('.upload-text');
    const uploadNote = document.querySelector('.upload-note');
    const uploadIcon = document.querySelector('.upload-icon');

    // 1. Xử lý xem trước ảnh khi người dùng chọn file
    inputImage.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Hiển thị ảnh
                previewImage.src = e.target.result;
                previewImage.style.display = 'block';
                // Ẩn các phần tử placeholder
                uploadText.style.display = 'none';
                uploadNote.style.display = 'none';
                uploadIcon.style.display = 'none';
            };
            reader.readAsDataURL(file);
        } else {
            // Trường hợp người dùng hủy chọn file
            previewImage.src = '#';
            previewImage.style.display = 'none';
            uploadText.style.display = 'block';
            uploadNote.style.display = 'block';
            uploadIcon.style.display = 'block';
        }
    });

    // 2. Xử lý sự kiện khi gửi form
    infoForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Ngăn form gửi đi theo cách truyền thống

        // Lấy dữ liệu từ các trường input
        const fullName = document.getElementById('fullName').value;
        const age = document.getElementById('age').value;
        const university = document.getElementById('university').value;
        
        // Lấy giới tính
        const genderElement = document.querySelector('input[name="gender"]:checked');
        const genderValue = genderElement ? genderElement.parentNode.textContent.trim() : 'Không rõ'; // Lấy chữ 'Nam' hoặc 'Nữ'

        // Lấy sở thích
        const hobbies = Array.from(document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked'))
                             .map(checkbox => checkbox.parentNode.textContent.trim()); // Lấy chữ 'Học Bài', 'Chơi Game', v.v.
        const hobbiesText = hobbies.length > 0 ? hobbies.join(', ') : 'Không có';
        
        // Lấy URL ảnh (nếu có)
        const imageSrc = previewImage.style.display === 'block' ? previewImage.src : null;

        // Tạo nội dung cho profile card
        let profileHTML = `
            ${imageSrc ? `<div class="profile-image-container"><img src="${imageSrc}" alt="Ảnh Cá Nhân" class="profile-image-preview"></div>` : ''}
            <div class="profile-detail">
                <span class="label">Họ và Tên:</span>
                <span class="value">${fullName}</span>
            </div>
            <div class="profile-detail">
                <span class="label">Tuổi:</span>
                <span class="value">${age}</span>
            </div>
            <div class="profile-detail">
                <span class="label">Giới Tính:</span>
                <span class="value">${genderValue}</span>
            </div>
            <div class="profile-detail">
                <span class="label">Trường ĐH:</span>
                <span class="value">${university}</span>
            </div>
            <div class="profile-detail hobbies-list">
                <span class="label">Sở Thích:</span>
                <span class="value">${hobbiesText}</span>
            </div>
        `;

        // Đổ nội dung vào profile card
        profileContent.innerHTML = profileHTML;

        // Ẩn form và hiển thị profile card
        document.querySelector('.form-box').style.display = 'none';
        profileCard.style.display = 'block';
    });
});