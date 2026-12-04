import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f7f6fd] flex flex-col">
      <Navbar />

      <main className="flex-1 flex justify-center items-center py-10">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default AuthLayout;