import React from 'react';
import Header from '../components/Header';
import ProfileHeader from '../components/ProfileHeader';

const Profile = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 px-4 pb-10 pt-32">
        <div className="mx-auto max-w-2xl">
          <ProfileHeader />
        </div>
      </div>
    </>
  );
};

export default Profile;
