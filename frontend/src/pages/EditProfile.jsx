import React from 'react';
import AppLayout from '../components/AppLayout';
import NavBar from '../components/Header/NavBar';
import EditProfile from '../components/EditProfile/EditProfile';
import Footer from '../components/Footer/Footer';

const LoginPage = () => {
  return (
    <AppLayout>
   
    <EditProfile/>
      <Footer/>
    </AppLayout>
  );
};

export default LoginPage;