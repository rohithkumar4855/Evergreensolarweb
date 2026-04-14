import { Outlet } from 'react-router-dom';
import Header from '../../sections/public/Header'; // Adjust the import path to where your Header is saved

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#041d14]">
      {/* Your Navbar will stay fixed at the top */}
      <Header />

      {/* Main content area */}
      <main className="pt-20"> 
        {/* We add pt-20 (padding-top) so the content isn't hidden behind your fixed Header */}
        <Outlet />
      </main>
      
      {/* You can add a <Footer /> component here later! */}
    </div>
  );
}