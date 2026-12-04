// import { useState } from "react";

// const WorkflowSettings = () => {

//     const [settings, setSettings] = useState({

//         workflowName: "",

//         description: "",

//         expiryDays: 30,

//         reminderDays: 3,

//         otpRequired: false,

//         emailNotification: true,

//         smsNotification: false,

//         allowDecline: true,

//         allowReassign: false,

//     });

//     const handleChange = (e) => {

//         const { name, value, type, checked } = e.target;

//         setSettings((prev) => ({

//             ...prev,

//             [name]: type === "checkbox"
//                 ? checked
//                 : value,

//         }));

//     };

//     return (

//         <div className="space-y-8">

//             <div>

//                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white">

//                     Workflow Settings

//                 </h2>

//                 <p className="mt-2 text-gray-500 dark:text-gray-400">

//                     Configure how this workflow behaves.

//                 </p>

//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//                 {/* Workflow Name */}

//                 <div>

//                     <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

//                         Workflow Name

//                     </label>

//                     <input
//                         type="text"
//                         name="workflowName"
//                         value={settings.workflowName}
//                         onChange={handleChange}
//                         placeholder="Vendor Agreement"
//                         className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white outline-none"
//                     />

//                 </div>

//                 {/* Expiry */}

//                 <div>

//                     <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

//                         Expiry (Days)

//                     </label>

//                     <select
//                         name="expiryDays"
//                         value={settings.expiryDays}
//                         onChange={handleChange}
//                         className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white"
//                     >

//                         {[7, 15, 30, 45, 60, 90].map((day) => (

//                             <option
//                                 key={day}
//                                 value={day}
//                             >

//                                 {day} Days

//                             </option>

//                         ))}

//                     </select>

//                 </div>

//             </div>

//             {/* Description */}

//             <div>

//                 <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

//                     Description

//                 </label>

//                 <textarea
//                     rows={4}
//                     name="description"
//                     value={settings.description}
//                     onChange={handleChange}
//                     placeholder="Agreement description..."
//                     className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white outline-none"
//                 />

//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//                 {/* Reminder */}

//                 <div>

//                     <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

//                         Reminder

//                     </label>

//                     <select
//                         name="reminderDays"
//                         value={settings.reminderDays}
//                         onChange={handleChange}
//                         className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white"
//                     >

//                         {[1,2,3,5,7].map((day)=>(

//                             <option
//                                 key={day}
//                                 value={day}
//                             >

//                                 Every {day} Day{day>1 && "s"}

//                             </option>

//                         ))}

//                     </select>

//                 </div>

//             </div>

//             {/* Authentication */}

//             <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-5">

//                 <h3 className="font-semibold text-lg dark:text-white mb-4">

//                     Authentication

//                 </h3>

//                 <label className="flex items-center gap-3">

//                     <input
//                         type="checkbox"
//                         name="otpRequired"
//                         checked={settings.otpRequired}
//                         onChange={handleChange}
//                     />

//                     <span className="dark:text-white">

//                         Require OTP Verification

//                     </span>

//                 </label>

//             </div>

//             {/* Notifications */}

//             <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-5">

//                 <h3 className="font-semibold text-lg dark:text-white mb-4">

//                     Notifications

//                 </h3>

//                 <div className="space-y-3">

//                     <label className="flex items-center gap-3">

//                         <input
//                             type="checkbox"
//                             name="emailNotification"
//                             checked={settings.emailNotification}
//                             onChange={handleChange}
//                         />

//                         <span className="dark:text-white">

//                             Email Notification

//                         </span>

//                     </label>

//                     <label className="flex items-center gap-3">

//                         <input
//                             type="checkbox"
//                             name="smsNotification"
//                             checked={settings.smsNotification}
//                             onChange={handleChange}
//                         />

//                         <span className="dark:text-white">

//                             SMS Notification

//                         </span>

//                     </label>

//                 </div>

//             </div>

//             {/* Permissions */}

//             <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-5">

//                 <h3 className="font-semibold text-lg dark:text-white mb-4">

//                     Permissions

//                 </h3>

//                 <div className="space-y-3">

//                     <label className="flex items-center gap-3">

//                         <input
//                             type="checkbox"
//                             name="allowDecline"
//                             checked={settings.allowDecline}
//                             onChange={handleChange}
//                         />

//                         <span className="dark:text-white">

//                             Allow Decline

//                         </span>

//                     </label>

//                     <label className="flex items-center gap-3">

//                         <input
//                             type="checkbox"
//                             name="allowReassign"
//                             checked={settings.allowReassign}
//                             onChange={handleChange}
//                         />

//                         <span className="dark:text-white">

//                             Allow Reassign

//                         </span>

//                     </label>

//                 </div>

//             </div>

//         </div>

//     );

// };

// export default WorkflowSettings;




const WorkflowSettings = ({settings,setSettings}) => {

    

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setSettings((prev) => ({

            ...prev,

            [name]: type === "checkbox"
                ? checked
                : value,

        }));

    };

    return (

        <div className="space-y-8">

            <div>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">

                    Workflow Settings

                </h2>

                <p className="mt-2 text-gray-500 dark:text-gray-400">

                    Configure how this workflow behaves.

                </p>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Workflow Name */}

                <div>

                    <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

                        Workflow Name

                    </label>

                    <input
                        type="text"
                        name="workflowName"
                        value={settings.workflowName}
                        onChange={handleChange}
                        placeholder="Vendor Agreement"
                        className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white outline-none"
                    />

                </div>

                {/* Expiry */}

                <div>

                    <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

                        Expiry (Days)

                    </label>

                    <select
                        name="expiryDays"
                        value={settings.expiryDays}
                        onChange={handleChange}
                        className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white"
                    >

                        {[7, 15, 30, 45, 60, 90].map((day) => (

                            <option
                                key={day}
                                value={day}
                            >

                                {day} Days

                            </option>

                        ))}

                    </select>

                </div>

            </div>

            {/* Description */}

            <div>

                <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

                    Description

                </label>

                <textarea
                    rows={4}
                    name="description"
                    value={settings.description}
                    onChange={handleChange}
                    placeholder="Agreement description..."
                    className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white outline-none"
                />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Reminder */}

                <div>

                    <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-300">

                        Reminder

                    </label>

                    <select
                        name="reminderDays"
                        value={settings.reminderDays}
                        onChange={handleChange}
                        className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white"
                    >

                        {[1,2,3,5,7].map((day)=>(

                            <option
                                key={day}
                                value={day}
                            >

                                Every {day} Day{day>1 && "s"}

                            </option>

                        ))}

                    </select>

                </div>

            </div>

            {/* Authentication */}

            <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-5">

                <h3 className="font-semibold text-lg dark:text-white mb-4">

                    Authentication

                </h3>

                <label className="flex items-center gap-3">

                    <input
                        type="checkbox"
                        name="otpRequired"
                        checked={settings.otpRequired}
                        onChange={handleChange}
                    />

                    <span className="dark:text-white">

                        Require OTP Verification

                    </span>

                </label>

            </div>

            {/* Notifications */}

            <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-5">

                <h3 className="font-semibold text-lg dark:text-white mb-4">

                    Notifications

                </h3>

                <div className="space-y-3">

                    <label className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            name="emailNotification"
                            checked={settings.emailNotification}
                            onChange={handleChange}
                        />

                        <span className="dark:text-white">

                            Email Notification

                        </span>

                    </label>

                    <label className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            name="smsNotification"
                            checked={settings.smsNotification}
                            onChange={handleChange}
                        />

                        <span className="dark:text-white">

                            SMS Notification

                        </span>

                    </label>

                </div>

            </div>

            {/* Permissions */}

            <div className="bg-gray-50 dark:bg-[#1A1F2E] rounded-xl p-5">

                <h3 className="font-semibold text-lg dark:text-white mb-4">

                    Permissions

                </h3>

                <div className="space-y-3">

                    <label className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            name="allowDecline"
                            checked={settings.allowDecline}
                            onChange={handleChange}
                        />

                        <span className="dark:text-white">

                            Allow Decline

                        </span>

                    </label>

                    <label className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            name="allowReassign"
                            checked={settings.allowReassign}
                            onChange={handleChange}
                        />

                        <span className="dark:text-white">

                            Allow Reassign

                        </span>

                    </label>

                </div>

            </div>

        </div>

    );

};

export default WorkflowSettings;