import React from 'react';
import AppLayout from '../components/AppLayout';
import Dashboard from '../components/Dashboard/Dashboard';
import Footer from '../components/Footer/Footer';

function LoginPage() {
  return (
    <div>
    <AppLayout>
   
    <Dashboard/>
      <Footer/>
    </AppLayout>
    </div>
  )
}

export default LoginPage