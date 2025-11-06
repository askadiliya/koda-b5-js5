const account = {
  id: 1,
  username: "Aska",
  password: "12345",
};
let newPassword = "678918";

if (newPassword.length >= 5) {
  let updatePassword = {
    ...account,
    password: newPassword,
  };

  console.log(`
    Username adalah ${updatePassword.username}
    Password nya adalah  ${updatePassword.password}
    `);
} else {
  console.log("password harus memiliki minimal 5 karakter ");
}
