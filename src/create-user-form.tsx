// src/create-user-form.tsx
import React, { useState } from 'react';
import type { CSSProperties, Dispatch, SetStateAction } from 'react';

interface CreateUserFormProps {
  setUserWasCreated: Dispatch<SetStateAction<boolean>>;
}

function CreateUserForm({ setUserWasCreated }: CreateUserFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [apiError, setApiError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null); // Reset API error on submit
    setValidationErrors([]); // Reset validation errors

    const errors: string[] = [];
    if (!username) {
      errors.push("Username is required");
    }

    if (password.length < 10) {
      errors.push('Password must be at least 10 characters long');
    }
    if (password.length > 24) {
      errors.push('Password must be at most 24 characters long');
    }
    if (password.includes(' ')) {
      errors.push('Password cannot contain spaces');
    }
    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    if (errors.length > 0) {
      setValidationErrors(errors);
      return; // Don't submit if there are validation errors
    }

    // API Call
    try {
      const response = await fetch(
        'https://api.challenge.hennge.com/password-validation-challenge-api/001/challenge-signup',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'YOUR_API_TOKEN', // Replace with your actual token
          },
          body: JSON.stringify({ username, password }),
        },
      );

      if (response.ok) {
        setUserWasCreated(true);
      } else {
        if (response.status === 500) {
          setApiError('Something went wrong, please try again.');
        } else if (response.status === 403) {
          setApiError(
            'Sorry, the entered password is not allowed, please try a different one.',
          );
        } else if (response.status === 401) {
          setApiError('Not authenticated to access this resource.');
        } else {
          setApiError('Something went wrong, please try again.'); // Generic error
        }
      }
    } catch (error) {
      setApiError('Something went wrong, please try again.');
    }
  };

  const formWrapper: CSSProperties = {
  maxWidth: '500px',
  width: '80%',
  backgroundColor: '#efeef5',
  padding: '24px',
  borderRadius: '8px',
};
const form: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};
const formLabel: CSSProperties = {
  fontWeight: 700,
};
const formInput: CSSProperties = {
  outline: 'none',
  padding: '8px 16px',
  height: '40px',
  fontSize: '14px',
  backgroundColor: '#f8f7fa',
  border: '1px solid rgba(0, 0, 0, 0.12)',
  borderRadius: '4px',
};
const formButton: CSSProperties = {
  outline: 'none',
  borderRadius: '4px',
  border: '1px solid rgba(0, 0, 0, 0.12)',
  backgroundColor: '#7135d2',
  color: 'white',
  fontSize: '16px',
  fontWeight: 500,
  height: '40px',
  padding: '0 8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '8px',
  alignSelf: 'flex-end',
  cursor: 'pointer',
};


  return (
    <div style={formWrapper}>
      <form style={form} onSubmit={handleSubmit}>
        <label style={formLabel} htmlFor="username">
          Username
        </label>
        <input
          style={formInput}
          type="text"
          id="username"
          aria-label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label style={formLabel} htmlFor="password">
          Password
        </label>
        <input
          style={formInput}
          type="password"
          id="password"
          aria-label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {validationErrors.length > 0 && (
          <ul>
            {validationErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        )}

        {apiError && <p style={{ color: 'red' }}>{apiError}</p>}

        <button style={formButton} type="submit">
          Create User
        </button>
      </form>
    </div>
  );
}

export { CreateUserForm };

// ... (CSS styles - unchanged)
