import React from 'react';
import AppLayout from '../components/AppLayout';
import AuthLayout from '../components/Login/AuthLayout';
import LoginForm from '../components/Login/LoginForm';

const LoginPage = () => {
  return (
    <AppLayout>
      <AuthLayout>
        <LoginForm />
      </AuthLayout>
    </AppLayout>
  );
};

export default LoginPage;