import { useState } from "react";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import SettingsSidebar from "../components/settings/SettingsSidebar";

import GeneralSettings from "../components/settings/GeneralSettings";
import OrganizationSettings from "../components/settings/OrganizationSettings";
import PermissionSettings from "../components/settings/PermissionSettings";
import SecuritySettings from "../components/settings/SecuritySettings";
import AppearanceSettings from "../components/settings/AppearanceSettings";
import TimingSettings from "../components/settings/TimingSettings";
import SystemSettings from "../components/settings/SystemSettings";
import HealthCheck from "../components/settings/HealthCheck";
import RetentionSettings from "../components/settings/RetentionSettings";

const Settings = () => {

    const [activeTab,setActiveTab]=useState("general");

    const renderContent=()=>{

        switch(activeTab){

            case "general":
                return <GeneralSettings/>;

            case "organization":
                return <OrganizationSettings/>;

            case "permissions":
                return <PermissionSettings/>;

            case "security":
                return <SecuritySettings/>;

            // case "notifications":
            //     return <NotificationSettings/>;

            case "appearance":
                return <AppearanceSettings/>;

            case "timing":
                return <TimingSettings/>;

            case "system":
                return <SystemSettings/>;

            case "health":
                return <HealthCheck/>;

            case "retention":
                return <RetentionSettings/>;

            default:
                return <GeneralSettings/>;

        }

    }

    return(

        <DashboardLayout>

            <div className="max-w-7xl mx-auto">

                <BackButton/>

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                        Settings

                    </h1>

                    <p className="mt-2 text-gray-500 dark:text-gray-400">

                        Manage application configuration, security and system preferences.

                    </p>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    <SettingsSidebar

                        activeTab={activeTab}

                        setActiveTab={setActiveTab}

                    />

                    <div className="lg:col-span-3">

                        {renderContent()}

                    </div>

                </div>

            </div>

        </DashboardLayout>

    )

}

export default Settings;