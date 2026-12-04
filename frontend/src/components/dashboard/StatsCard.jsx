// import {
//   FileText,
//   CheckCircle,
//   Clock3,
//   TrendingUp,
//   TrendingDown,
//   Activity,
// } from "lucide-react";

// const iconMap = {
//   "Total Documents": FileText,
//   "Active Workflows": Activity,
//   "Pending Signatures": Clock3,
//   Completed: CheckCircle,
//   Expired: TrendingDown,
//   "Success Rate": TrendingUp,
// };

// const StatsCard = ({
//   title,
//   value,
//   change,
//   trend,
// }) => {
//   const Icon = iconMap[title];

//   return (
//     <div
//       className="
//       bg-white
//       dark:bg-[#252B3B]
//       rounded-2xl
//       shadow-sm
//       p-6
//       hover:shadow-lg
//       transition-all
//       duration-300
//       "
//     >
//       <div className="flex justify-between items-start">

//         <div>

//           <p className="text-gray-500 text-sm">
//             {title}
//           </p>

//           <h2 className="text-3xl font-bold mt-2 dark:text-white">
//             {value}
//           </h2>

//           <p
//             className={`mt-4 text-sm font-medium
//             ${
//               trend === "up"
//                 ? "text-green-600"
//                 : trend === "down"
//                 ? "text-red-600"
//                 : "text-blue-600"
//             }`}
//           >
//             {change}
//           </p>

//         </div>

//         <div
//           className="
//           w-14
//           h-14
//           rounded-xl
//           bg-blue-100
//           dark:bg-blue-900/20
//           flex
//           items-center
//           justify-center
//           "
//         >
//           <Icon
//             size={28}
//             className="text-blue-600"
//           />
//         </div>

//       </div>
//     </div>
//   );
// };

// export default StatsCard;


import {
  FileText,
  CheckCircle,
  Clock3,
  Activity,
  Workflow,
  Percent,
} from "lucide-react";


const iconMap = {

  "Total Documents": FileText,

  "Active Workflows": Activity,

  "Pending Signatures": Clock3,

  "Completed Workflows": CheckCircle,

  "Total Workflows": Workflow,

  "Completion Rate": Percent,

};


const StatsCard = ({
  title,
  value,
  change,
  trend,
}) => {

  const Icon = iconMap[title] || Activity;


  return (

    <div
      className="
        bg-white
        dark:bg-[#252B3B]
        rounded-2xl
        shadow-sm
        p-6
        hover:shadow-lg
        transition-all
        duration-300
      "
    >

      <div className="flex justify-between items-start">

        <div>

          <p className="
            text-gray-500
            dark:text-gray-400
            text-sm
          ">
            {title}
          </p>


          <h2 className="
            text-3xl
            font-bold
            mt-2
            text-gray-900
            dark:text-white
          ">
            {value}
          </h2>


          {/* Only show change when available */}

          {change && (

            <p
              className={`
                mt-4
                text-sm
                font-medium

                ${
                  trend === "up"
                    ? "text-green-600"
                    : trend === "down"
                    ? "text-red-600"
                    : "text-blue-600"
                }
              `}
            >
              {change}
            </p>

          )}

        </div>


        <div
          className="
            w-14
            h-14
            rounded-xl
            bg-blue-100
            dark:bg-blue-900/20
            flex
            items-center
            justify-center
          "
        >

          <Icon
            size={28}
            className="text-blue-600"
          />

        </div>

      </div>

    </div>

  );

};


export default StatsCard;