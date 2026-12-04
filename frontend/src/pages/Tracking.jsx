import { useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import SearchTracking from "../components/tracking/SearchTracking";
import TrackingTable from "../components/tracking/TrackingTable";

const Tracking = () => {

    const [search,setSearch]=useState("");

    return(

        <DashboardLayout>

            <div className="max-w-7xl mx-auto">

                <BackButton/>

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                            Tracking

                        </h1>

                        <p className="text-gray-500 dark:text-gray-400 mt-2">

                            Track document signing progress.

                        </p>

                    </div>

                </div>

                <SearchTracking

                    search={search}

                    setSearch={setSearch}

                />

                <TrackingTable/>

            </div>

        </DashboardLayout>

    );

};

export default Tracking;