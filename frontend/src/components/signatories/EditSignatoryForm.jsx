

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
    getSignatory,
    updateSignatory,
} from "../../api/signatoryApi";

const EditSignatoryForm = ({ signatoryId }) => {

    const navigate = useNavigate();

    const { id } = useParams();

    const [loading, setLoading] = useState(false);

    const [fetching, setFetching] = useState(true);

    const [formData, setFormData] = useState({

        first_name: "",

        last_name: "",

        email: "",

        phone: "",

        company: "",

        signatory_type: "INTERNAL",

    });

    /*
    ==========================
    LOAD SIGNATORY
    ==========================
    */

    useEffect(() => {

        loadSignatory();

    }, [signatoryId]);

    const loadSignatory = async () => {

    try {

        setFetching(true);

        const response = await getSignatory(signatoryId);

        const data = response.data;

        console.log("Signatory:", data);

        const nameParts = (data.name || "").trim().split(" ");

        setFormData({

            first_name: nameParts[0] || "",

            last_name: nameParts.slice(1).join(" "),

            email: data.email || "",

            phone: data.phone || "",

            company: data.company || "",

            signatory_type:
                data.signatory_type || "INTERNAL",

        });

    }

    catch (error) {

        console.log(error);

        toast.error(
            "Unable to load signatory."
        );

        navigate("/signatories");

    }

    finally {

        setFetching(false);

    }

};

    /*
    ==========================
    HANDLE INPUT
    ==========================
    */

    const handleChange = (e) => {

        setFormData((prev) => ({

            ...prev,

            [e.target.name]:
                e.target.value,

        }));

    };

    /*
    ==========================
    UPDATE SIGNATORY
    ==========================
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        /*
        Validation
        */

        if (!formData.first_name.trim()) {

            toast.error(
                "First Name is required"
            );

            return;

        }

        if (!formData.last_name.trim()) {

            toast.error(
                "Last Name is required"
            );

            return;

        }

        if (!formData.email.trim()) {

            toast.error(
                "Email is required"
            );

            return;

        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailRegex.test(
                formData.email
            )
        ) {

            toast.error(
                "Invalid email address"
            );

            return;

        }

        if (!formData.phone.trim()) {

            toast.error(
                "Phone Number is required"
            );

            return;

        }

        if (!formData.company.trim()) {

            toast.error(
                "Company is required"
            );

            return;

        }

        try {

            setLoading(true);

            const payload = {

                email:
                    formData.email,

                name:
                    `${formData.first_name} ${formData.last_name}`,

                phone:
                    formData.phone,

                company:
                    formData.company,

                signatory_type:
                    formData.signatory_type,

            };

            console.log(
                "Update Payload:",
                payload
            );

            await updateSignatory(
                signatoryId,
                payload
            );

            toast.success(
                "Signatory updated successfully."
            );

            navigate("/signatories");

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data
                    ?.message ||

                "Unable to update signatory."

            );

        }

        finally {

            setLoading(false);

        }

    };

    /*
    ==========================
    LOADING SCREEN
    ==========================
    */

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

                <div
                    className="
                        text-lg
                        font-medium
                        text-gray-600
                        dark:text-gray-300
                    "
                >

                    Loading Signatory...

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

                space-y-8
            "
        >

            <div>

                <h2
                    className="
                        text-2xl

                        font-bold

                        dark:text-white
                    "
                >

                    Edit Signatory

                </h2>

                <p
                    className="
                        mt-2

                        text-gray-500

                        dark:text-gray-400
                    "
                >

                    Update signatory details.

                </p>

            </div>

            <div
                className="
                    grid

                    grid-cols-1

                    md:grid-cols-2

                    gap-6
                "
            >

                {/* First Name */}

                <div>

                    <label
                        className="
                            block

                            mb-2

                            font-medium

                            dark:text-white
                        "
                    >

                        First Name *

                    </label>

                    <input

                        type="text"

                        name="first_name"

                        value={formData.first_name}

                        onChange={handleChange}

                        disabled={loading}

                        className="
                            w-full

                            rounded-xl

                            border

                            border-gray-300

                            dark:border-gray-700

                            bg-white

                            dark:bg-[#1A1F2E]

                            dark:text-white

                            p-3

                            outline-none

                            focus:ring-2

                            focus:ring-blue-500
                        "
                    />

                </div>

                                {/* Last Name */}

                <div>

                    <label
                        className="
                            block
                            mb-2
                            font-medium
                            dark:text-white
                        "
                    >

                        Last Name *

                    </label>

                    <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        disabled={loading}
                        className="
                            w-full
                            rounded-xl
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-[#1A1F2E]
                            dark:text-white
                            p-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                </div>

                {/* Email */}

                <div>

                    <label
                        className="
                            block
                            mb-2
                            font-medium
                            dark:text-white
                        "
                    >

                        Email *

                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={loading}
                        className="
                            w-full
                            rounded-xl
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-[#1A1F2E]
                            dark:text-white
                            p-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                </div>

                {/* Phone */}

                <div>

                    <label
                        className="
                            block
                            mb-2
                            font-medium
                            dark:text-white
                        "
                    >

                        Phone Number *

                    </label>

                    <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={loading}
                        className="
                            w-full
                            rounded-xl
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-[#1A1F2E]
                            dark:text-white
                            p-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                </div>

                {/* Company */}

                <div>

                    <label
                        className="
                            block
                            mb-2
                            font-medium
                            dark:text-white
                        "
                    >

                        Company *

                    </label>

                    <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        disabled={loading}
                        className="
                            w-full
                            rounded-xl
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-[#1A1F2E]
                            dark:text-white
                            p-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                </div>

                {/* Signatory Type */}

                <div>

                    <label
                        className="
                            block
                            mb-2
                            font-medium
                            dark:text-white
                        "
                    >

                        Signatory Type *

                    </label>

                    <select
                        name="signatory_type"
                        value={formData.signatory_type}
                        onChange={handleChange}
                        disabled={loading}
                        className="
                            w-full
                            rounded-xl
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-[#1A1F2E]
                            dark:text-white
                            p-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    >

                        <option value="INTERNAL">

                            INTERNAL

                        </option>

                        <option value="EXTERNAL">

                            EXTERNAL

                        </option>

                    </select>

                </div>

            </div>

            {/* Footer Buttons */}

            <div
                className="
                    flex
                    flex-col
                    sm:flex-row
                    justify-end
                    gap-4
                    pt-4
                    border-t
                    border-gray-200
                    dark:border-gray-700
                "
            >

                <button

                    type="button"

                    onClick={() =>
                        navigate("/signatories")
                    }

                    disabled={loading}

                    className="
                        w-full
                        sm:w-auto

                        px-6
                        py-3

                        rounded-xl

                        border

                        border-gray-300
                        dark:border-gray-700

                        bg-white
                        dark:bg-[#1A1F2E]

                        text-gray-700
                        dark:text-white

                        hover:bg-gray-100
                        dark:hover:bg-[#31384B]

                        transition
                    "
                >

                    Cancel

                </button>

                <button

                    type="submit"

                    disabled={loading}

                    className="
                        w-full
                        sm:w-auto

                        px-8
                        py-3

                        rounded-xl

                        bg-blue-600

                        hover:bg-blue-700

                        text-white

                        font-semibold

                        transition

                        disabled:opacity-60

                        disabled:cursor-not-allowed
                    "
                >

                    {

                        loading

                            ? "Updating..."

                            : "Update Signatory"

                    }

                </button>

            </div>

        </form>

    );

};

export default EditSignatoryForm;