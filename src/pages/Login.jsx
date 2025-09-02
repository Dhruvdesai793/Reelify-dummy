import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import NeobrutalistButton from '../components/common/NeobrutalistButton';

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      pageRef.current.style.viewTransitionName = 'page-content';
    }
    return () => {
      if (pageRef.current) {
        pageRef.current.style.viewTransitionName = '';
      }
    };
  }, []);

  return (
    <Wrapper ref={pageRef}>
      <div className="form">
        <h2 className="text-glow-neon-blue animate-fade-in-slide-up">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="animate-fade-in-slide-up" style={{ animationDelay: '0.2s' }}>
          {isSignup ? 'Sign up to start creating magic.' : 'Sign in to continue your journey.'}
        </p>
        <input className="animate-fade-in-slide-up" style={{ animationDelay: '0.3s' }} placeholder="Email" type="email" />
        <input className="animate-fade-in-slide-up" style={{ animationDelay: '0.4s' }} placeholder="Password" type="password" />
        {isSignup && <input className="animate-fade-in-slide-up" style={{ animationDelay: '0.5s' }} placeholder="Confirm Password" type="password" />}
        <NeobrutalistButton
          text={isSignup ? 'Sign Up →' : 'Login →'}
          onClick={() => console.log(isSignup ? 'Sign Up' : 'Login')}
          style={{ animationDelay: '0.6s' }}
        />
        <span className="animate-fade-in-slide-up" style={{ animationDelay: '0.7s' }} onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? 'Already registered? Sign in' : 'New here? Create an account'}
        </span>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at top, var(--color-dark-grey), #000);
  color: var(--color-light-grey);

  .form {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(16px);
    padding: 3rem;
    border-radius: 20px;
    box-shadow: 0 0 30px rgba(0, 255, 255, 0.1);
    display: flex;
    flex-direction: column;
    width: 360px;
    gap: 1.5rem;
    text-align: center;
    border: 2px solid var(--color-neon-blue);

    h2 {
      font-size: 2rem;
      font-weight: 900;
      font-family: var(--font-family-heading);
    }

    p {
      font-size: 1rem;
      color: var(--color-concrete-grey);
    }

    input {
      padding: 1rem;
      border: 2px solid var(--color-light-grey);
      background: transparent;
      color: var(--color-light-grey);
      border-radius: 12px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    input:focus {
      border-color: var(--color-neon-blue);
      outline: none;
      box-shadow: 0 0 10px var(--color-neon-blue);
    }

    span {
      font-size: 0.9rem;
      color: var(--color-concrete-grey);
      cursor: pointer;
      text-decoration: underline;
      transition: color 0.3s ease;
    }

    span:hover {
      color: var(--color-neon-pink);
    }
  }
`;

export default Login;