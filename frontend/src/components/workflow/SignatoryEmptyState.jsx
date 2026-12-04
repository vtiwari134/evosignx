import { Users } from "lucide-react";

const SignatoryEmptyState = () => {

    return (

        <div className="py-20 text-center">

            <Users
                size={50}
                className="mx-auto text-gray-400"
            />

            <h2 className="mt-4 text-xl font-semibold dark:text-white">

                No Signatories Found

            </h2>

            <p className="text-gray-500 mt-2">

                Create a signatory before continuing.

            </p>

        </div>

    );

};

export default SignatoryEmptyState;