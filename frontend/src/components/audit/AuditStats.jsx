


// import {
//     ShieldCheck,
//     FileText,
//     CheckCircle,
//     Activity,
// } from "lucide-react";

// const cards = [

//     {
//         title: "Total Audit Events",
//         value: "1,284,092",
//         icon: Activity,
//         color: "bg-blue-100 text-blue-600 dark:bg-blue-900/20",
//     },

//     {
//         title: "Tracked Documents",
//         value: "45,102",
//         icon: FileText,
//         color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20",
//     },

//     {
//         title: "Completed Workflows",
//         value: "38,920",
//         icon: CheckCircle,
//         color: "bg-green-100 text-green-600 dark:bg-green-900/20",
//     },

//     {
//         title: "Compliance Status",
//         value: "Healthy",
//         icon: ShieldCheck,
//         color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20",
//     },

// ];

// const AuditStats = () => {

//     return (

//         <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

//             {

//                 cards.map((card,index)=>{

//                     const Icon=card.icon;

//                     return(

//                         <div
//                             key={index}
//                             className="
//                             bg-white
//                             dark:bg-[#252B3B]
//                             rounded-xl
//                             shadow-sm
//                             border
//                             border-gray-200
//                             dark:border-gray-700
//                             p-6
//                             hover:shadow-md
//                             transition
//                             "
//                         >

//                             <div className="flex justify-between items-start">

//                                 <div>

//                                     <p className="text-sm text-gray-500 dark:text-gray-400">

//                                         {card.title}

//                                     </p>

//                                     <h2 className="text-3xl font-bold mt-3 text-gray-900 dark:text-white">

//                                         {card.value}

//                                     </h2>

//                                 </div>

//                                 <div
//                                     className={`
//                                     w-12
//                                     h-12
//                                     rounded-xl
//                                     flex
//                                     items-center
//                                     justify-center
//                                     ${card.color}
//                                     `}
//                                 >

//                                     <Icon size={24} />

//                                 </div>

//                             </div>

//                         </div>

//                     )

//                 })

//             }

//         </div>

//     );

// };

// export default AuditStats;


import {
  Activity,
  PlusCircle,
  PlayCircle,
  XCircle,
} from "lucide-react";

const AuditStats = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 p-6 animate-pulse"
          >
            <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>

            <div className="h-8 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Total Audit Events",
      value: stats?.total_events ?? 0,
      icon: Activity,
      color:
        "bg-blue-100 text-blue-600 dark:bg-blue-900/20",
    },
    {
      title: "CREATE",
      value:
        stats?.events_by_action?.CREATE ?? 0,
      icon: PlusCircle,
      color:
        "bg-green-100 text-green-600 dark:bg-green-900/20",
    },
    {
      title: "WORKFLOW LAUNCH",
      value:
        stats?.events_by_action?.WORKFLOW_LAUNCH ?? 0,
      icon: PlayCircle,
      color:
        "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20",
    },
    {
      title: "WORKFLOW CANCEL",
      value:
        stats?.events_by_action?.WORKFLOW_CANCEL ?? 0,
      icon: XCircle,
      color:
        "bg-red-100 text-red-600 dark:bg-red-900/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="
              bg-white
              dark:bg-[#252B3B]
              rounded-xl
              shadow-sm
              border
              border-gray-200
              dark:border-gray-700
              p-6
              hover:shadow-md
              transition-all
              duration-300
            "
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-3 text-gray-900 dark:text-white">
                  {card.value}
                </h2>
              </div>

              <div
                className={`
                  w-12
                  h-12
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  ${card.color}
                `}
              >
                <Icon size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AuditStats;