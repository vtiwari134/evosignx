const SigningMode = ({
    signingMode,
    setSigningMode,
}) => {

    const options = [

        {
            value: "SEQUENTIAL",
            label: "Sequential",
            description:
                "Recipients sign one after another.",
        },

        {
            value: "PARALLEL",
            label: "Parallel",
            description:
                "All recipients receive the document together.",
        },

        {
            value: "CUSTOM",
            label: "Custom Order",
            description:
                "Define the signing order manually.",
        },

    ];

    return (

        <div className="space-y-4">

            {options.map((option) => (

                <label
                    key={option.value}
                    className={`
                        flex
                        items-start
                        gap-4

                        p-5

                        rounded-xl

                        cursor-pointer

                        border-2

                        transition

                        ${
                            signingMode === option.value
                                ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                                : "border-gray-200 dark:border-gray-700"
                        }
                    `}
                >

                    <input
                        type="radio"
                        checked={
                            signingMode === option.value
                        }
                        onChange={() =>
                            setSigningMode(option.value)
                        }
                    />

                    <div>

                        <h3 className="font-semibold dark:text-white">

                            {option.label}

                        </h3>

                        <p className="text-sm text-gray-500">

                            {option.description}

                        </p>

                    </div>

                </label>

            ))}

        </div>

    );

};

export default SigningMode;