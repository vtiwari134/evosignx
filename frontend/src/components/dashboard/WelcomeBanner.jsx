import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";


const WelcomeBanner = () => {

  const {user}  = useAuth();


  return (
    <div
      className="
      bg-blue-600
      rounded-2xl
      text-white
      p-5
      md:p-8
      flex
      flex-col
      md:flex-row
      gap-5
      justify-between
      items-start
      md:items-center
      "
    >
      <div>

        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">
          Good Morning, 
          {user?.first_name || "User"} 👋
        </h1>

        <p className="mt-3 text-sm md:text-xl">
          Welcome back to the eSign Admin Portal.<br/>

          Manage workflows, documents and
          approvals securely from one place.
        </p>

      </div>

      {/* <button
        className="
        bg-white
        text-blue-600
        px-5
        py-3
        rounded-xl
        font-semibold
        text-sm
        md:text-base
        "
      >
        Create New Workflow
      </button> */}

      <div className="flex flex-wrap gap-3">
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
            + Create Workflow
        </button>

        <Link
            to="/test-sign"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition"
        >
            📄 Test PDF Viewer
        </Link>
    </div>

    </div>
  );
};

export default WelcomeBanner;