import React from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

const GoogleOAuthButton = ({ onSuccess, onError }) => {
  const handleSuccess = (credentialResponse) => {
    // Send the credential to your backend for verification
    fetch('http://localhost:5000/auth/google/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        credential: credentialResponse.credential
      }),
      credentials: 'include'
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        onSuccess(data.user);
      } else {
        onError(data.error);
      }
    })
    .catch(error => {
      onError('Google login failed');
      console.error('Google login error:', error);
    });
  };

  const handleError = () => {
    onError('Google login failed');
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div className="d-grid">
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={handleError}
          size="large"
          theme="outline"
          text="signin_with"
          shape="rectangular"
          width="100%"
        />
      </div>
    </GoogleOAuthProvider>
  );
};

export default GoogleOAuthButton;
