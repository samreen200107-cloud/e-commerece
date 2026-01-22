function loginAPI(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = usersDB.find(
        u => u.username === username && u.password === password
      );

      if (user) {
        resolve({
          status: 200,
          message: "Login successful",
          user: { id: user.id, name: user.name, username: user.Username }
        });
      } else {
        reject({
          status: 401,
          message: "Invalid username or password",
        });
      }
    }, 500);
  });
}


document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  try {
    const response = await fetch(
     "http://localhost:3000/users?username=${username}&password=${password}"  );
      

    const users = await response.json();

    if (users.length > 0) {
      message.style.color = "green";
      message.textContent = "Welcome ${users[0].name}!";
    } else {
      message.style.color = "red";
      message.textContent = "Invalid username or password";
    }

  } catch (error) {
    message.style.color = "red";
    message.textContent = "Server error";
    console.error(error);
  }
});
