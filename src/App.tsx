import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from './firebase';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onLoginSuccess={() => setShowLogin(false)}
      />
    );
  }

  return <Home onLoginClick={() => setShowLogin(true)} user={user} />;
}

export default App;