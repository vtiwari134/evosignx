// const WorkflowSteps = ({currentStep}) => {
//   // const steps = [
//   //   "Upload PDF",
//   //   "Signatories",
//   //   "Workflow",
//   //   "Review",
//   // ];

//   const steps = [

//     "Document",

//     "Signatories",

//     "Signing Order",

//     "Settings",

//     "Review",

//   ];

//   return (
//     <div className="mt-10">

//       <div
//         className="
//         flex
//         flex-wrap
//         justify-between
//         gap-4
//         "
//       >
//         {steps.map((step, index) => (
//           <div
//             key={step}
//             className="
//             flex
//             flex-col
//             items-center
//             flex-1
//             min-w-[100px]
//             "
//           >
//             <div
//               className={`
//               w-12
//               h-12
//               rounded-full
//               flex
//               items-center
//               justify-center
//               font-bold
//               transition-all
//               ${
//                 currentStep === index + 1
//                   ? "bg-blue-600 text-white"
//                   : "bg-gray-200 text-gray-600"
//               }
//               `}
//             >
//               {index + 1}
//             </div>

//             <p
//               className={`
//               mt-3
//               ${
//                 index === 0
//                   ? "text-blue-600"
//                   : "text-gray-500"
//               }
//               `}
//             >
//               {step}
//             </p>
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// };

// export default WorkflowSteps;


import { Check } from "lucide-react";

const WorkflowSteps = ({ currentStep }) => {

  const steps = [
    "Document",
    "Signatories",
    "Signing Order",
    "Settings",
    "Review",
  ];

  return (

    <div
      className="
        bg-white
        dark:bg-[#252B3B]
        rounded-xl
        shadow-sm
        border
        border-gray-200
        dark:border-gray-700
        p-6
        mt-8
      "
    >

      <div className="overflow-x-auto">

        <div className="flex items-start min-w-[900px]">

          {steps.map((step, index) => {

            const isCompleted = currentStep > index + 1;
            const isCurrent = currentStep === index + 1;

            return (

              <div
                key={step}
                className="flex items-center flex-1"
              >

                <div className="flex flex-col items-center">

                  {/* Step Circle */}

                  <div
                    className={`
                      w-12
                      h-12
                      rounded-full
                      flex
                      items-center
                      justify-center
                      font-bold
                      text-sm
                      transition-all
                      duration-300

                      ${
                        isCompleted
                          ? "bg-green-600 text-white shadow-md"
                          : isCurrent
                          ? "bg-blue-600 text-white shadow-lg scale-110"
                          : "bg-gray-200 dark:bg-[#31384B] text-gray-500 dark:text-gray-400"
                      }
                    `}
                  >

                    {isCompleted ? (
                      <Check size={18} />
                    ) : (
                      index + 1
                    )}

                  </div>

                  {/* Step Label */}

                  <p
                    className={`
                      mt-3
                      text-sm
                      font-semibold
                      text-center
                      transition-colors
                      duration-300

                      ${
                        isCompleted
                          ? "text-green-600 dark:text-green-400"
                          : isCurrent
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-gray-500 dark:text-gray-400"
                      }
                    `}
                  >

                    {step}

                  </p>

                </div>

                {/* Connecting Line */}

                {index !== steps.length - 1 && (

                  <div
                    className={`
                      flex-1
                      h-1
                      mx-4
                      rounded-full
                      transition-all
                      duration-300

                      ${
                        currentStep > index + 1
                          ? "bg-green-500"
                          : "bg-gray-300 dark:bg-gray-700"
                      }
                    `}
                  />

                )}

              </div>

            );

          })}

        </div>

      </div>

    </div>

  );

};

export default WorkflowSteps;