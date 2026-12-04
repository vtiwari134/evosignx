import { useState } from "react";

import SigningMode from "./SigningMode";
import SigningOrderList from "./SigningOrderList";

const SigningOrder = ({
    selectedSignatories,
}) => {

    const [
        signingMode,
        setSigningMode,
    ] = useState("SEQUENTIAL");

    return (

        <div className="space-y-8">

            <div>

                <h2 className="text-2xl font-bold dark:text-white">

                    Signing Order

                </h2>

                <p className="text-gray-500 mt-2">

                    Choose how recipients should sign this document.

                </p>

            </div>

            <SigningMode
                signingMode={signingMode}
                setSigningMode={setSigningMode}
            />

            {signingMode === "CUSTOM" && (

                <SigningOrderList
                    signatories={selectedSignatories}
                />

            )}

        </div>

    );

};

export default SigningOrder;