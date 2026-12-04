// import { useState } from "react";

// import SignatureTabs from "./SignatureTabs";
// import DrawSignature from "./DrawSignature";
// import TypeSignature from "./TypeSignature";
// import UploadSignature from "./UploadSignature";
// import SavedSignatures from "./SavedSignatures";

// export default function SignatureSidebar({
//   documentId,
// }) {
//   const [activeTab, setActiveTab] =
//     useState("draw");

//   return (
//     <div className="flex h-full flex-col bg-white">

//       {/* Header */}
//       <div className="border-b px-5 py-4">
//         <h2 className="text-2xl font-semibold">
//           Signature
//         </h2>
//       </div>

//       {/* Tabs */}
//       <SignatureTabs
//         activeTab={activeTab}
//         setActiveTab={setActiveTab}
//       />

//       {/* Top Panel */}
//       <div className="h-[380px] border-b">

//         {activeTab === "draw" && (
//           <DrawSignature documentId={documentId} />
//         )}

//         {activeTab === "type" && (
//           <TypeSignature documentId={documentId} />
//         )}

//         {activeTab === "upload" && (
//           <UploadSignature documentId={documentId} />
//         )}

//       </div>

//       {/* Bottom Panel */}
//       <div className="min-h-0 flex-1 overflow-hidden">

//         <SavedSignatures
//           documentId={documentId}
//         />

//       </div>

//     </div>
//   );
// }


import { useState } from "react";

import SignatureTabs from "./SignatureTabs";
import DrawSignature from "./DrawSignature";
import TypeSignature from "./TypeSignature";
import UploadSignature from "./UploadSignature";
import SavedSignatures from "./SavedSignatures";

export default function SignatureSidebar({
  documentId,
}) {
  const [activeTab, setActiveTab] = useState("draw");

  return (
    <div className="flex h-full flex-col bg-white">

      {/* Header */}
      <div className="border-b px-5 py-4 flex-shrink-0">
        <h2 className="text-2xl font-semibold">
          Signature
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0">
        <SignatureTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>

      {/* Whole sidebar scrolls */}
      <div className="flex-1 overflow-y-auto">

        {/* Signature Tool */}
        <div className="border-b p-4">

          {activeTab === "draw" && (
            <DrawSignature
              documentId={documentId}
            />
          )}

          {activeTab === "type" && (
            <TypeSignature
              documentId={documentId}
            />
          )}

          {activeTab === "upload" && (
            <UploadSignature
              documentId={documentId}
            />
          )}

        </div>

        {/* Saved Signatures */}
        <SavedSignatures
          documentId={documentId}
        />

      </div>

    </div>
  );
}