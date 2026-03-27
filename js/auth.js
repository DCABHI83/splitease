/**
 * js/auth.js — Authentication logic (register, login, logout)
 * Depends on: storage.js
 */

const Auth = {
  register(name, email, password, phone = '') {
    const users = Storage.getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, field: 'email', msg: 'Email already registered' };
    }
    const user = { id: Date.now(), name: name.trim(), email: email.trim().toLowerCase(), password, phone };
    users.push(user);
    Storage.saveUsers(users);
    Storage.saveUserData(user.id, AppData.createEmpty());
    Storage.setCurrentUser({ id: user.id, name: user.name, email: user.email, phone: user.phone });
    return { success: true, user };
  },

  login(email, password) {
    const users = Storage.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, field: 'email', msg: 'No account with this email' };
    if (user.password !== password) return { success: false, field: 'password', msg: 'Incorrect password' };
    Storage.setCurrentUser({ id: user.id, name: user.name, email: user.email, phone: user.phone });
    return { success: true, user };
  },

  logout() { Storage.clearSession(); },

  currentUser() { return Storage.getCurrentUser(); },
};
