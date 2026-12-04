import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import SearchSignatory from "../components/signatories/SearchSignatory";
import SignatoryTable from "../components/signatories/SignatoryTable";
import { getSignatories, deleteSignatory } from "../api/signatoryApi";
import BulkImportModal from "../components/signatories/BulkImportModal";

const Signatories = () => {

    const [search, setSearch] = useState("");

    const [signatories, setSignatories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showBulkImport, setShowBulkImport] = useState(false);

    const handleDelete = async (id) => {
    
    const confirmed = window.confirm(
            "Are you sure you want to delete this signatory?"
        );

        if (!confirmed) return;

        try {

            const response = await deleteSignatory(id);

            console.log("Delete Response:", response);

            alert("Signatory deleted successfully.");

            loadSignatories();

        }

        catch (error) {

            console.error(error);

            alert("Failed to delete signatory.");

        }

    };

    // const loadSignatories = async () => {

    //     try {

    //         const response =
    //             await getSignatories();

    //         console.log(
    //             "Signatories:",
    //             response
    //         );

    //         setSignatories(
    //             response.data
    //         );

    //         console.log("State before set:", response.data);

    //     }

    //     catch (error) {

    //         console.log(error);

    //     }

    //     finally {

    //         setLoading(false);

    //     }

    // };

    const loadSignatories = async () => {

        try {

            setLoading(true);

            const response =
                await getSignatories();

            setSignatories(
                response.data
            );

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadSignatories();
        // console.log("Response:", response);
        // console.log("Data:", response.data);
        // console.log("Length:", response.data.length);

    }, []);

    return (

        <DashboardLayout>

            <div className="max-w-7xl mx-auto">

                <BackButton />

                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

                    <div>

                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                            Signatory Management

                        </h1>

                        <p className="text-gray-500 dark:text-gray-400 mt-2">

                            Manage all signatories available for document signing.

                        </p>

                    </div>

                    {/* <Link
                        to="/signatories/create"
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg shadow-md transition"
                    >

                        <Plus size={20} />

                        Bulk Import

                    </Link>

                    <Link
                        to="/signatories/create"
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg shadow-md transition"
                    >

                        <Plus size={20} />

                        Create Signatory

                    </Link> */}

                    <div className="flex gap-3">

                        <button

                            onClick={() =>
                                setShowBulkImport(true)
                            }

                            className="
                                bg-green-600
                                hover:bg-green-700

                                text-white

                                px-5
                                py-3

                                rounded-lg

                                shadow-md

                                transition
                            "
                        >

                            Bulk Import

                        </button>

                        <Link

                            to="/signatories/create"

                            className="
                                flex
                                items-center
                                gap-2

                                bg-blue-600
                                hover:bg-blue-700

                                text-white

                                px-5
                                py-3

                                rounded-lg

                                shadow-md

                                transition
                            "

                        >

                            <Plus size={20} />

                            Create Signatory

                        </Link>

                    </div>

                </div>

                <SearchSignatory

                    search={search}

                    setSearch={setSearch}

                />

                
                

                <SignatoryTable

                    signatories={signatories}

                    onDelete={handleDelete}

                />

            </div>

            {

            showBulkImport && (

                <BulkImportModal

                    onClose={() =>
                        setShowBulkImport(false)
                    }

                    onSuccess={() => {

                        loadSignatories();

                    }}

                />

            )

        }

        </DashboardLayout>

    );

};

export default Signatories;