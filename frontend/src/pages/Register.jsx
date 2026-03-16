import React from 'react';
import AppLayout from '../components/AppLayout';
import AuthLayout from '../components/Login/AuthLayout';
import RegisterForm from '../components/Register/RegisterForm';

const LoginPage = () => {
  return (
    <AppLayout>
      <AuthLayout>
        <RegisterForm/>
      </AuthLayout>
    </AppLayout>
  );
};

export default LoginPage;