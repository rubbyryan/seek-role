import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="
      min-h-screen
      bg-gradient-to-br
      from-blue-100
      via-white
      to-purple-100
      dark:from-gray-900
      dark:via-black
      dark:to-gray-800
      transition
    ">
      <Navbar />

      <div className="p-4 md:p-8">
        {children}
      </div>
    </div>
  );
}

export default Layout;
