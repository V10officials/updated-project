// -----------------------------------------------------
//  FIREBASE INITIALIZATION
// -----------------------------------------------------

  

  //  SIGN UP
  // -----------------------------------------------------
  async function registerUser(email, password, username) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
  
      // Save username to Firestore
      await setDoc(doc(db, "users", user.uid), {
        username: username,
        email: email
      });
  
      alert("Account created successfully!");
      return true;
  
    } catch (err) {
      console.error(err);
      alert(err.message);
      return false;
    }
  }
  
  
 
  //  LOGIN
  
  async function loginUser(email, password) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Logged in successfully!");
      return true;
    } catch (err) {
      console.error(err);
      alert(err.message);
      return false;
    }
  }
  
  

  //  LOGOUT
  
  async function logoutUser() {
    await signOut(auth);
    alert("Logged out.");
  }
  
 

  
  

  //  EXPORT FUNCTIONS
  // -----------------------------------------------------
  window.registerUser = registerUser;
  window.loginUser = loginUser;
  window.logoutUser = logoutUser;
  