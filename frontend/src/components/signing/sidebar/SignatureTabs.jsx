// export default function SignatureTabs({

//     activeTab,

//     setActiveTab,

// }) {

//     const tabs = [

//         "draw",

//         "type",

//         "upload",

//     ];

//     return (

//         <div className="grid grid-cols-3 border-b">

//             {tabs.map(tab => (

//                 <button

//                     key={tab}

//                     onClick={() => setActiveTab(tab)}

//                     className={`

//                         py-3

//                         capitalize

//                         transition

//                         ${activeTab === tab

//                             ? "border-b-2 border-blue-600 text-blue-600 font-semibold"

//                             : "text-gray-500"

//                         }

//                     `}

//                 >

//                     {tab}

//                 </button>

//             ))}

//         </div>

//     );

// }

import {
  PencilLine,
  Type,
  ImagePlus,
} from "lucide-react";

const tabs = [
  {
    id: "draw",
    label: "Draw",
    icon: PencilLine,
  },
  {
    id: "type",
    label: "Type",
    icon: Type,
  },
  {
    id: "upload",
    label: "Upload",
    icon: ImagePlus,
  },
];

export default function SignatureTabs({
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="grid grid-cols-3 gap-2 border-b p-3">

      {tabs.map((tab) => {

        const Icon = tab.icon;

        return (

          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center justify-center gap-2
              rounded-lg py-2 text-sm font-medium transition

              ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }
            `}
          >

            <Icon size={18} />

            {tab.label}

          </button>

        );

      })}

    </div>
  );
}