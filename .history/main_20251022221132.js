<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Create Profile Card</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="grid-bg"></div>
  <div class="main-container">
    <div class="form-box">
      <div class="neon-title">
        <h2>⚡ REGISTER</h2>
        <p>Enter your information to create a unique profile</p>
      </div>

      <form id="infoForm">
        <div class="form-group">
          <label for="fullName">👤 FULL NAME *</label>
          <input type="text" id="fullName" required placeholder="Nguyen Van A" />
        </div>

        <div class="form-group">
          <label for="age">🎂 AGE *</label>
          <input type="number" id="age" required min="1" max="120" placeholder="25" />
        </div>

        <div class="form-group">
          <label>⚧ GENDER *</label>
          <select id="gender" required>
            <option value="">-- Choose --</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div class="form-group">
          <label for="hobby">🎨 HOBBY</label>
          <input type="text" id="hobby" placeholder="Reading, Coding..." />
        </div>

        <button type="submit" class="submit-btn">Create Profile</button>
      </form>
    </div>

    <div class="profile-card" id="profileCard">
      <div class="profile-header">✨ PROFILE CARD ✨</div>
      <div class="profile-content" id="profileContent"></div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
