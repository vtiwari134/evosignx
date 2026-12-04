import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getSignatory } from "../../api/signatoryApi";

const SignatoryInfo = ({ id }) => {

    const [loading, setLoading] = useState(true);

    const [signatory, setSignatory] = useState(null);

    useEffect(() => {

        loadSignatory();

    }, [id]);

    const loadSignatory = async () => {

        try {

            const response =
                await getSignatory(id);

            console.log(
                "Signatory Details:",
                response
            );

            setSignatory(response.data);

            

        }

        catch (error) {

            console.log(error);

             console.log("Full Error:", error);

            console.log("Backend Response:");

            console.dir(error.response);

            console.log("Backend Data:");

            console.dir(error.response?.data);


        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-10">

                Loading...

            </div>

        );

    }

    if (!signatory) {

        return (

            <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-10">

                Signatory not found.

            </div>

        );

    }

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <div>

                    <p className="text-gray-500">

                        Name

                    </p>

                    <h2 className="text-xl font-semibold dark:text-white">

                        {signatory.name}

                    </h2>

                </div>

                <div>

                    <p className="text-gray-500">

                        Email

                    </p>

                    <h2 className="dark:text-white">

                        {signatory.email}

                    </h2>

                </div>

                <div>

                    <p className="text-gray-500">

                        Type

                    </p>

                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">

                        {signatory.signatory_type}

                    </span>

                </div>

                <div>

                    <p className="text-gray-500">

                        ID

                    </p>

                    <h2 className="dark:text-white break-all">

                        {signatory.id}

                    </h2>

                </div>

            </div>

            <div className="mt-10">

                <Link
                    to={`/signatories/${signatory.id}/edit`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                >

                    Edit Signatory

                </Link>

            </div>

        </div>

    );

};

export default SignatoryInfo;