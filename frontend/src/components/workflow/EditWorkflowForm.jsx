import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { getWorkflow,updateWorkflow } from "../../api/workflowApi";

const EditWorkflowForm = ({ workflowId }) => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [fetching, setFetching] = useState(true);

    const [formData, setFormData] = useState({
        // title: workflow?.title || "",
        // description: workflow?.description || "",
        // expires_at: workflow?.expires_at
        //     ? workflow.expires_at.slice(0, 16)
        //     : "",
        title: "",
        description: "",
        expires_at: "",
    });



    const loadWorkflow = async () => {

        try {

            setFetching(true);

            const response = await getWorkflow(workflowId);

            const data = response.data;

            console.log("Workflow Details:", data);

            setFormData({

                title: data.title || "",

                description: data.description || "",

                expires_at: data.expires_at
                    ? data.expires_at.slice(0, 16)
                    : "",

            });

        }

        catch (error) {

            console.log(error);

            toast.error(
                "Unable to load workflow."
            );

            navigate("/workflows");

        }

        finally {

            setFetching(false);

        }

    };

        useEffect(() => {

            loadWorkflow();

        }, [workflowId]);

    const handleChange = (e) => {

        setFormData((prev) => ({

            ...prev,

            [e.target.name]: e.target.value,

        }));

    };

    const validate = () => {

        if (!formData.title.trim()) {

            toast.error(
                "Workflow title is required."
            );

            return false;

        }

        return true;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate()) return;

        try {

            setLoading(true);

            // const payload = {

            //     title: formData.title,

            //     workflow_type:
            //         formData.workflow_type,

            // };

            const payload = {
                title: formData.title || null,
                description: formData.description || null,
                expires_at: formData.expires_at || null,
            };

            console.log(
                "Update Payload:",
                payload
            );

            await updateWorkflow(
                workflowId,
                payload
            );

            toast.success(
                "Workflow updated successfully."
            );

            navigate("/workflows");

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Failed to update workflow."

            );

        }

        finally {

            setLoading(false);

        }

    };

    const inputClass = `
        w-full
        rounded-lg
        border
        border-gray-300
        dark:border-gray-700
        bg-white
        dark:bg-[#1A1F2E]
        dark:text-white
        p-3
        focus:ring-2
        focus:ring-blue-500
        focus:outline-none
    `;

    if (fetching) {

        return (

            <div
                className="
                    bg-white
                    dark:bg-[#252B3B]
                    rounded-xl
                    shadow
                    p-16
                    flex
                    justify-center
                    items-center
                "
            >

                <div className="text-lg font-medium text-gray-600 dark:text-gray-300">

                    Loading Workflow...

                </div>

            </div>

        );

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="
                bg-white
                dark:bg-[#252B3B]
                rounded-xl
                shadow
                p-6
                md:p-8
                space-y-6
            "
        >

            <div className="space-y-8">

                {/* Basic Information */}

                <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">

                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                        Basic Information
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* Workflow Title */}

                        <div>

                            <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">

                                Workflow Title *

                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className={inputClass}
                                disabled={loading}
                                placeholder="Enter workflow title"
                            />

                        </div>

                        {/* Expiration */}

                        <div>

                            <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">

                                Expiration Date & Time

                            </label>

                            <input
                                type="datetime-local"
                                name="expires_at"
                                value={formData.expires_at}
                                onChange={handleChange}
                                className={inputClass}
                                disabled={loading}
                            />

                        </div>

                    </div>

                    {/* Description */}

                    <div className="mt-6">

                        <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">

                            Description

                        </label>

                        <textarea
                            rows={5}
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className={inputClass}
                            disabled={loading}
                            placeholder="Enter workflow description"
                        />

                    </div>

                </div>

                {/* Buttons */}

                <div
                    className="
                        flex
                        flex-col-reverse
                        sm:flex-row
                        justify-end
                        gap-4
                    "
                >

                    <button
                        type="button"
                        onClick={() => navigate("/workflows")}
                        disabled={loading}
                        className="
                            px-6
                            py-3
                            rounded-lg
                            border
                            border-gray-300
                            dark:border-gray-600
                            text-gray-700
                            dark:text-white
                            hover:bg-gray-100
                            dark:hover:bg-[#1A1F2E]
                            transition
                        "
                    >

                        Cancel

                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            px-6
                            py-3
                            rounded-lg
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            transition
                            disabled:opacity-50
                        "
                    >

                        {loading ? "Updating..." : "Update Workflow"}

                    </button>

                </div>

            </div>

        </form>

    );

};

export default EditWorkflowForm;