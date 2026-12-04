

// import {
//   CheckCircle,
//   Clock,
//   Download,
//   Globe,
//   Laptop,
//   Shield,
//   FileText,
//   Mail,
// } from "lucide-react";

// const timeline = [
//   {
//     title: "Document Uploaded",
//     time: "29 Jun 2026 • 09:30 AM",
//     icon: FileText,
//     color: "text-blue-600",
//   },
//   {
//     title: "Workflow Created",
//     time: "29 Jun 2026 • 09:35 AM",
//     icon: Shield,
//     color: "text-indigo-600",
//   },
//   {
//     title: "Email Notification Sent",
//     time: "29 Jun 2026 • 09:36 AM",
//     icon: Mail,
//     color: "text-cyan-600",
//   },
//   {
//     title: "Document Viewed",
//     time: "29 Jun 2026 • 09:50 AM",
//     icon: CheckCircle,
//     color: "text-green-600",
//   },
//   {
//     title: "OTP Verified",
//     time: "29 Jun 2026 • 10:05 AM",
//     icon: CheckCircle,
//     color: "text-green-600",
//   },
//   {
//     title: "Signature Completed",
//     time: "29 Jun 2026 • 10:10 AM",
//     icon: CheckCircle,
//     color: "text-green-600",
//   },
//   {
//     title: "Workflow Completed",
//     time: "29 Jun 2026 • 10:15 AM",
//     icon: Clock,
//     color: "text-purple-600",
//   },
// ];

// const AuditDetails = () => {
//   return (
//     <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">

//       {/* Header */}

//       <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">

//         <div>

//           <h2 className="text-xl font-bold dark:text-white">
//             Audit Details
//           </h2>

//           <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//             Complete audit information for the selected event.
//           </p>

//         </div>

//       </div>

//       {/* Document */}

//       <div className="p-5">

//         <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-4">
//           Document Information
//         </h3>

//         <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-4 border dark:border-gray-700 space-y-3">

//           <Row
//             label="Document"
//             value="Employment_Agreement.pdf"
//           />

//           <Row
//             label="Workflow"
//             value="Employment Workflow"
//           />

//           <Row
//             label="Workflow ID"
//             value="WF-88291-LKJ"
//           />

//           <Row
//             label="Size"
//             value="2.4 MB"
//           />

//           <Row
//             label="Status"
//             value={
//               <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs">
//                 Completed
//               </span>
//             }
//           />

//         </div>

//       </div>

//       {/* Timeline */}

//       <div className="px-5">

//         <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-6">
//           Activity Timeline
//         </h3>

//         <div className="space-y-6">

//           {timeline.map((item, index) => {

//             const Icon = item.icon;

//             return (

//               <div
//                 key={index}
//                 className="relative flex gap-4"
//               >

//                 {index !== timeline.length - 1 && (
//                   <div className="absolute left-[11px] top-6 h-12 w-[2px] bg-gray-300 dark:bg-gray-700"></div>
//                 )}

//                 <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-[#1A1F2E] flex items-center justify-center">

//                   <Icon
//                     size={14}
//                     className={item.color}
//                   />

//                 </div>

//                 <div>

//                   <h4 className="font-semibold dark:text-white">

//                     {item.title}

//                   </h4>

//                   <p className="text-sm text-gray-500 dark:text-gray-400">

//                     {item.time}

//                   </p>

//                 </div>

//               </div>

//             );

//           })}

//         </div>

//       </div>

//       {/* Metadata */}

//       <div className="p-5">

//         <h3 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-4">
//           Technical Metadata
//         </h3>

//         <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-4 border dark:border-gray-700 space-y-4">

//           <Meta
//             icon={<Globe size={16} />}
//             title="IP Address"
//             value="192.168.1.104"
//           />

//           <Meta
//             icon={<Laptop size={16} />}
//             title="Device"
//             value="Apple MacBook Pro (M2)"
//           />

//           <Meta
//             icon={<Laptop size={16} />}
//             title="Browser"
//             value="Google Chrome 138"
//           />

//           <Meta
//             icon={<Laptop size={16} />}
//             title="Operating System"
//             value="Windows 11"
//           />

//           <Meta
//             icon={<Globe size={16} />}
//             title="Location"
//             value="Delhi, India"
//           />

//           <Meta
//             icon={<Shield size={16} />}
//             title="Correlation ID"
//             value="EVT-829102AA"
//           />

//         </div>

//       </div>

//       {/* Download */}

//       <div className="p-5 border-t dark:border-gray-700">

//         <button
//           className="
//           w-full
//           flex
//           items-center
//           justify-center
//           gap-2
//           bg-blue-600
//           hover:bg-blue-700
//           transition
//           text-white
//           py-3
//           rounded-lg
//           "
//         >

//           <Download size={18} />

//           Download Audit Certificate

//         </button>

//       </div>

//     </div>
//   );
// };

// const Row = ({ label, value }) => (

//   <div className="flex justify-between items-center">

//     <span className="text-gray-500 dark:text-gray-400">
//       {label}
//     </span>

//     <span className="font-medium dark:text-white">
//       {value}
//     </span>

//   </div>

// );

// const Meta = ({ icon, title, value }) => (

//   <div className="flex items-center gap-3">

//     <div className="text-blue-600">
//       {icon}
//     </div>

//     <div>

//       <p className="text-xs text-gray-500 dark:text-gray-400">
//         {title}
//       </p>

//       <p className="font-medium dark:text-white">
//         {value}
//       </p>

//     </div>

//   </div>

// );

// export default AuditDetails;

import {
  CalendarDays,
  ClipboardList,
  FileText,
  Hash,
} from "lucide-react";

const badgeColors = {
  CREATE:
    "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",

  WORKFLOW_LAUNCH:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",

  WORKFLOW_CANCEL:
    "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
};

const DetailRow = ({ icon, label, children }) => (
  <div className="flex items-start gap-4 py-4 border-b border-gray-200 dark:border-gray-700 last:border-none">

    <div className="mt-1 text-blue-600 dark:text-blue-400">
      {icon}
    </div>

    <div className="flex-1">

      <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
        {label}
      </p>

      <div className="mt-1">
        {children}
      </div>

    </div>

  </div>
);

const AuditDetails = ({ audit }) => {

  if (!audit) {
    return (
      <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow border border-gray-200 dark:border-gray-700 p-8">

        <div className="flex flex-col items-center justify-center text-center h-full">

          <ClipboardList
            size={50}
            className="text-gray-400 mb-4"
          />

          <h2 className="text-xl font-semibold dark:text-white">
            No Audit Selected
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Select an audit record from the table to view its details.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">

      {/* Header */}

      <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Audit Details
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Information about the selected audit event.
        </p>

      </div>

      {/* Body */}

      <div className="p-6">

        {/* Action */}

        <DetailRow
          icon={<ClipboardList size={20} />}
          label="Action"
        >
          <span
            className={`
              px-3
              py-1
              rounded-full
              text-sm
              font-semibold
              ${
                badgeColors[audit.action] ||
                "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
              }
            `}
          >
            {audit.action}
          </span>
        </DetailRow>

        {/* Resource */}

        <DetailRow
          icon={<FileText size={20} />}
          label="Resource Type"
        >
          <span className="font-medium text-gray-900 dark:text-white capitalize">
            {audit.resource_type}
          </span>
        </DetailRow>

        {/* Description */}

        <DetailRow
          icon={<FileText size={20} />}
          label="Description"
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {audit.description}
          </p>
        </DetailRow>

        {/* Timestamp */}

        <DetailRow
          icon={<CalendarDays size={20} />}
          label="Timestamp"
        >
          <div className="space-y-1">

            <p className="font-medium text-gray-900 dark:text-white">
              {new Date(audit.timestamp).toLocaleDateString()}
            </p>

            <p className="text-gray-500 dark:text-gray-400">
              {new Date(audit.timestamp).toLocaleTimeString()}
            </p>

          </div>
        </DetailRow>

        {/* Audit ID */}

        <DetailRow
          icon={<Hash size={20} />}
          label="Audit ID"
        >
          <p className="break-all font-mono text-sm text-gray-700 dark:text-gray-300">
            {audit.id}
          </p>
        </DetailRow>

      </div>

    </div>
  );
};

export default AuditDetails;