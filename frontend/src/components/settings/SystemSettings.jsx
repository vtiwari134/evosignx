import {
  Server,
  Database,
  HardDrive,
  Monitor,
  ShieldCheck,
  Clock,
  Cpu,
  Globe,
} from "lucide-react";

const SystemSettings = () => {

  const systemInfo = [
    {
      title: "Frontend Version",
      value: "v2.0.1",
      icon: Monitor,
      color: "text-blue-600",
    },
    {
      title: "Backend Version",
      value: "v1.8.4",
      icon: Server,
      color: "text-green-600",
    },
    {
      title: "Environment",
      value: "Production",
      icon: Globe,
      color: "text-purple-600",
    },
    {
      title: "Database",
      value: "Connected",
      icon: Database,
      color: "text-emerald-600",
    },
    {
      title: "Storage",
      value: "Healthy",
      icon: HardDrive,
      color: "text-orange-500",
    },
    {
      title: "License",
      value: "Enterprise",
      icon: ShieldCheck,
      color: "text-indigo-600",
    },
    {
      title: "Build Number",
      value: "2026.07.001",
      icon: Cpu,
      color: "text-pink-600",
    },
    {
      title: "Last Deployment",
      value: "28 Jun 2026 • 11:45 AM",
      icon: Clock,
      color: "text-cyan-600",
    },
  ];

  return (

    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold dark:text-white">
          System Information
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          View application, infrastructure and deployment information.
        </p>

      </div>

      {/* Cards */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          {systemInfo.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="
                  rounded-xl
                  border
                  border-gray-200
                  dark:border-gray-700
                  p-5
                  bg-gray-50
                  dark:bg-[#1A1F2E]
                  hover:shadow-lg
                  transition
                "
              >

                <div className="flex items-center justify-between">

                  <Icon
                    size={30}
                    className={item.color}
                  />

                  <span
                    className="
                      text-xs
                      uppercase
                      text-gray-400
                    "
                  >
                    INFO
                  </span>

                </div>

                <h3
                  className="
                    mt-6
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-2
                    text-lg
                    font-bold
                    text-gray-900
                    dark:text-white
                  "
                >
                  {item.value}
                </p>

              </div>

            );

          })}

        </div>

      </div>

      {/* Footer */}

      <div
        className="
          border-t
          border-gray-200
          dark:border-gray-700
          px-8
          py-5
        "
      >

        <p
          className="
            text-sm
            text-gray-500
            dark:text-gray-400
          "
        >
          This information is read-only and reflects the current
          application environment. Live data can be connected using
          backend APIs in a future update.
        </p>

      </div>

    </div>

  );

};

export default SystemSettings;