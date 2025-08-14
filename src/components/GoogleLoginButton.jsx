import React from 'react';

const GoogleLoginButton = () => {
  const handleGoogleLogin = () => {
    // Redirect to Google OAuth endpoint
    window.location.href = 'http://localhost:5000/auth/google';
  };

  // Don't show button if Google Client ID is not configured
  if (!import.meta.env.VITE_GOOGLE_CLIENT_ID || import.meta.env.VITE_GOOGLE_CLIENT_ID === 'your_google_client_id_here') {
    return null;
  }

  return (
    <button
      type="button"
      className="btn btn-danger btn-block mb-3"
      onClick={handleGoogleLogin}
    >
      <i className="fab fa-google mr-2"></i>
      Login with Google
    </button>
  );
};

export default GoogleLoginButton;
