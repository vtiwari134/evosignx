import { useEffect, useMemo, useState } from "react";

import { getSignatories } from "../../api/signatoryApi";

import SignatorySearch from "./SignatorySearch";
import SignatoryCard from "./SignatoryCard";
import SignatoryEmptyState from "./SignatoryEmptyState";

const SignatorySelector = ({
    selectedSignatories,
    setSelectedSignatories,
}) => {

    const [signatories, setSignatories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadSignatories();

    }, []);

    const loadSignatories = async () => {

        try {

            const response = await getSignatories();

            console.log("Signatories:", response);

            setSignatories(response.data || []);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    const filteredSignatories = useMemo(() => {

        return signatories.filter((signatory) => {

            const name =
                signatory.name?.toLowerCase() || "";

                const email =
                signatory.email?.toLowerCase() || "";

                return (

                    name.includes(search.toLowerCase()) ||

                    email.includes(search.toLowerCase())

                );

        });

    }, [search, signatories]);

    const toggleSignatory = (signatory) => {

        const exists = selectedSignatories.some(
            (item) => item.id === signatory.id
        );

        if (exists) {

            setSelectedSignatories(
                selectedSignatories.filter(
                    (item) => item.id !== signatory.id
                )
            );

        } else {

            setSelectedSignatories([
                ...selectedSignatories,
                signatory,
            ]);

        }

    };

    if (loading) {

        return (

            <div className="py-20 text-center">

                Loading Signatories...

            </div>

        );

    }

    return (

        <div className="space-y-6">

            <div>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">

                    Select Signatories

                </h2>

                <p className="text-gray-500 dark:text-gray-400 mt-2">

                    Choose one or more signatories for this workflow.

                </p>

            </div>

            <SignatorySearch
                search={search}
                setSearch={setSearch}
            />

            {filteredSignatories.length === 0 ? (

                <SignatoryEmptyState />

            ) : (

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                    {filteredSignatories.map((signatory) => (

                        <SignatoryCard
                            key={signatory.id}
                            signatory={signatory}
                            selected={selectedSignatories.some(
                                (item) =>
                                    item.id === signatory.id
                            )}
                            onToggle={toggleSignatory}
                        />

                    ))}

                </div>

            )}

        </div>

    );

};

export default SignatorySelector;