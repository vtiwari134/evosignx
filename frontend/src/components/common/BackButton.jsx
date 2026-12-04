// import { ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const BackButton = () => {
//   const navigate = useNavigate();

//   return (
//     <button
//       onClick={() => navigate(-1)}
//       className="
//       flex
//       items-center
//       gap-2
//       mb-6
//       text-blue-600
//       hover:text-blue-700
//       font-medium
//       transition
//       "
//     >
//       <ArrowLeft size={20} />
//       Back
//     </button>
//   );
// };

// export default BackButton;

// import { ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const BackButton = () => {
//   const navigate = useNavigate();

//   return (
//     <button
//       onClick={() => navigate(-1)}
//       className="
//       inline-flex
//       items-center
//       gap-2
//       px-5
//       py-2.5
//       mb-6
//       rounded-xl
//       bg-gradient-to-r
//       from-blue-600
//       to-blue-500
//       hover:from-blue-700
//       hover:to-blue-600
//       text-white
//       font-semibold
//       shadow-md
//       hover:shadow-xl
//       transition-all
//       duration-300
//       active:scale-95
//       "
//     >
//       <ArrowLeft size={18} />
//       <span>Back</span>
//     </button>
//   );
// };

// export default BackButton;

// import { ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const BackButton = () => {
//   const navigate = useNavigate();

//   return (
//     <button
//       onClick={() => navigate(-1)}
//       className="
//         inline-flex
//         items-center
//         gap-2
//         px-3
//         py-2
//         rounded-lg
//         bg-blue-600
//         hover:bg-blue-700
//         text-white
//         text-sm
//         font-medium
//         shadow-sm
//         transition-all
//         duration-200
//         hover:shadow-md
//       "
//     >
//       <ArrowLeft size={16} />
//       <span>Back</span>
//     </button>
//   );
// };

// export default BackButton;


import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="
      inline-flex
      items-center
      gap-2
      text-blue-600
      hover:text-blue-700
      dark:text-blue-400
      dark:hover:text-blue-300
      font-medium
      transition-colors
      "
    >
      <ArrowLeft size={18} />
      <span>Back</span>
    </button>
  );
};

export default BackButton;