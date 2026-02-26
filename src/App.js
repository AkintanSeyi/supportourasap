import React from 'react';

const App = () => {
  // Using the same header image as requested
  const headerImage = "https://res.cloudinary.com/dvuq6vmiy/image/upload/v1758633376/ChatGPT_Image_Sep_23_2025_06_14_30_AM_sef3w0.png";

  return (
    <div style={{ fontFamily: 'sans-serif', color: '#1F2937', textAlign: 'center', backgroundColor: '#fff', minHeight: '100vh' }}>
      {/* Header Image */}
      <header style={{ width: '100%', maxHeight: '300px', overflow: 'hidden', borderBottom: '4px solid #EA580C' }}>
        <img 
          src={headerImage} 
          alt="OurASAP Header" 
          style={{ width: '100%', height: '300px', objectFit: 'cover' }} 
        />
      </header>

      {/* Support Content */}
      <main style={{ padding: '40px 20px', maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#EA580C', marginBottom: '10px' }}>OurASAP Support</h1>
        <p style={{ fontSize: '1.2rem', color: '#4B5563', lineHeight: '1.6' }}>
          Welcome to the OurASAP Support Center. Whether you are managing your shop, 
          browsing products, or connecting with users, we are here to ensure your experience is seamless.
        </p>

        <div style={{ 
          marginTop: '40px', 
          backgroundColor: '#F9FAFB', 
          padding: '30px', 
          borderRadius: '20px',
          border: '1px solid #F3F4F6' 
        }}>
          <h3 style={{ color: '#111827', marginBottom: '15px' }}>Need Assistance?</h3>
          <p style={{ margin: '5px 0' }}>Email: <a href="mailto:ourasapservice5@gmail.com" style={{ color: '#EA580C', fontWeight: 'bold', textDecoration: 'none' }}>ourasapservice5@gmail.com</a></p>
          <p style={{ fontSize: '0.9rem', color: '#6B7280' }}>Our team typically responds within 24 hours.</p>
        </div>

        <div style={{ marginTop: '30px' }}>
            <p style={{ fontSize: '0.9rem', color: '#9CA3AF' }}>
                For account deletion requests, please use the "Delete Account" option 
                directly in your app settings for immediate processing.
            </p>
        </div>
      </main>

      <footer style={{ padding: '40px 0', fontSize: '0.8rem', color: '#9CA3AF' }}>
        &copy; {new Date().getFullYear()} OurASAP. All rights reserved.
      </footer>
    </div>
  );
}

export default App;