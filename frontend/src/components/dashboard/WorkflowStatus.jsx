// import { workflowStatus } from "../../mock/workflowStatusMock";

// const WorkflowStatus = () => {
//   return (
//     <div
//       className="
//       bg-white
//       dark:bg-[#252B3B]
//       rounded-2xl
//       shadow-sm
//       p-6
//       "
//     >
//       <h2 className="text-xl font-semibold dark:text-white mb-6">
//         Workflow Status
//       </h2>

//       <div className="space-y-6">
//         {workflowStatus.map((item) => (
//           <div key={item.id}>
//             <div className="flex justify-between items-center mb-2">

//               <div>
//                 <h3 className="font-medium dark:text-white">
//                   {item.title}
//                 </h3>

//                 <p className="text-xs text-gray-500">
//                   {item.count} Workflows
//                 </p>
//               </div>

//               <span className="text-sm font-semibold dark:text-white">
//                 {item.percentage}%
//               </span>
//             </div>

//             <div className="w-full h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">

//               <div
//                 className={`${item.color} h-full rounded-full transition-all duration-700`}
//                 style={{
//                   width: `${item.percentage}%`,
//                 }}
//               />

//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default WorkflowStatus;


import {
  Activity,
  XCircle,
  PauseCircle,
  FileEdit,
} from "lucide-react";


const WorkflowStatus = ({
  workflowMetrics,
}) => {

  const status =
    workflowMetrics?.by_status || {};


  const active = status.ACTIVE ?? 0;

  const cancelled = status.CANCELLED ?? 0;

  const paused = status.PAUSED ?? 0;

  const draft = status.DRAFT ?? 0;


  const total =
    active +
    cancelled +
    paused +
    draft;


  const getPercentage = (value) => {

    if (total === 0) {
      return 0;
    }

    return Math.round(
      (value / total) * 100
    );

  };


  const workflowStatus = [

    {
      id: 1,
      title: "Active",
      count: active,
      percentage: getPercentage(active),
      icon: Activity,
      color: "bg-green-500",
    },

    {
      id: 2,
      title: "Cancelled",
      count: cancelled,
      percentage: getPercentage(cancelled),
      icon: XCircle,
      color: "bg-red-500",
    },

    {
      id: 3,
      title: "Paused",
      count: paused,
      percentage: getPercentage(paused),
      icon: PauseCircle,
      color: "bg-yellow-500",
    },

    {
      id: 4,
      title: "Draft",
      count: draft,
      percentage: getPercentage(draft),
      icon: FileEdit,
      color: "bg-gray-500",
    },

  ];


  return (

    <div
      className="
        bg-white
        dark:bg-[#252B3B]
        rounded-2xl
        shadow-sm
        p-6
      "
    >

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="
            text-xl
            font-semibold
            text-gray-900
            dark:text-white
          ">
            Workflow Status
          </h2>

          <p className="
            text-sm
            text-gray-500
            dark:text-gray-400
            mt-1
          ">
            Current workflow distribution
          </p>

        </div>

        <span className="
          text-sm
          font-semibold
          text-gray-600
          dark:text-gray-300
        ">
          {total} Total
        </span>

      </div>


      <div className="space-y-6">

        {workflowStatus.map((item) => {

          const Icon = item.icon;

          return (

            <div key={item.id}>

              <div className="
                flex
                justify-between
                items-center
                mb-2
              ">

                <div className="flex items-center gap-3">

                  <div className="
                    w-9
                    h-9
                    rounded-lg
                    bg-gray-100
                    dark:bg-[#1A1F2E]
                    flex
                    items-center
                    justify-center
                  ">

                    <Icon
                      size={18}
                      className="text-blue-600"
                    />

                  </div>


                  <div>

                    <h3 className="
                      font-medium
                      text-gray-900
                      dark:text-white
                    ">
                      {item.title}
                    </h3>

                    <p className="
                      text-xs
                      text-gray-500
                      dark:text-gray-400
                    ">
                      {item.count} Workflows
                    </p>

                  </div>

                </div>


                <span className="
                  text-sm
                  font-semibold
                  text-gray-700
                  dark:text-gray-200
                ">
                  {item.percentage}%
                </span>

              </div>


              <div className="
                w-full
                h-3
                rounded-full
                bg-gray-200
                dark:bg-gray-700
                overflow-hidden
              ">

                <div
                  className={`
                    ${item.color}
                    h-full
                    rounded-full
                    transition-all
                    duration-700
                  `}
                  style={{
                    width: `${item.percentage}%`,
                  }}
                />

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );

};


export default WorkflowStatus;