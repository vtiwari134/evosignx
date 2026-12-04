const SigningOrderList = ({
    signatories,
}) => {

    return (

        <div className="space-y-4 mt-8">

            {signatories.map(
                (signatory, index) => (

                    <div
                        key={signatory.id}
                        className="
                            flex
                            justify-between
                            items-center

                            p-4

                            rounded-xl

                            border

                            dark:border-gray-700
                        "
                    >

                        <div>

                            <h3 className="font-semibold dark:text-white">

                                {signatory.name}

                            </h3>

                            <p className="text-sm text-gray-500">

                                {signatory.email}

                            </p>

                        </div>

                        <span
                            className="
                                px-4
                                py-2

                                rounded-full

                                bg-blue-100

                                text-blue-700

                                text-sm
                            "
                        >

                            Order {index + 1}

                        </span>

                    </div>

                )
            )}

        </div>

    );

};

export default SigningOrderList;