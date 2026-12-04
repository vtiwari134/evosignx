import { User, CheckCircle } from "lucide-react";

const SignatoryCard = ({
    signatory,
    selected,
    onToggle,
}) => {

    return (

        <div
            onClick={() => onToggle(signatory)}
            className={`
                cursor-pointer
                rounded-xl
                border-2
                p-5
                transition-all
                duration-300

                ${
                    selected
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-400"
                }

                bg-white
                dark:bg-[#252B3B]
            `}
        >

            <div className="flex justify-between">

                <div className="flex gap-4">

                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">

                        <User className="text-blue-600" />

                    </div>

                    <div>

                        <h3 className="font-semibold text-gray-900 dark:text-white">
                            {signatory.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {signatory.email}
                        </p>

                        <div className="mt-3 flex gap-2">

                            <span
                                className="
                                    px-3
                                    py-1
                                    rounded-full
                                    text-xs
                                    font-medium

                                    bg-blue-100
                                    text-blue-700

                                    dark:bg-blue-900/30
                                    dark:text-blue-300
                                "
                            >

                                {signatory.signatory_type}

                            </span>

                        </div>

                    </div>

                </div>

                {selected && (

                    <CheckCircle className="text-blue-600" />

                )}

            </div>

        </div>

    );

};

export default SignatoryCard;