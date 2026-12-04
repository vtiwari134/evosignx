import {
  FileText,
  PlayCircle,
  // PauseCircle,
  // RotateCcw,
  CheckCircle,
  XCircle,
} from "lucide-react";

const WorkflowTimeline = ({ workflow }) => {
  const events = [
    {
      title: "Workflow Created",
      date: workflow.created_at,
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Workflow Launched",
      date: workflow.launched_at,
      icon: PlayCircle,
      color: "text-green-600",
    },
    {
      title: "Workflow Completed",
      date: workflow.completed_at,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Workflow Cancelled",
      date: workflow.cancelled_at,
      icon: XCircle,
      color: "text-red-600",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Workflow Timeline */}

      <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

        <h2 className="text-2xl font-semibold dark:text-white mb-8">
          Workflow Timeline
        </h2>

        <div className="space-y-8">

          {events.map((event, index) => {

            const Icon = event.icon;

            return (

              <div
                key={index}
                className="flex gap-5"
              >

                <div className="flex flex-col items-center">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-full
                      bg-gray-100
                      dark:bg-[#1A1F2E]
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <Icon
                      size={22}
                      className={event.color}
                    />

                  </div>

                  {index !== events.length - 1 && (

                    <div
                      className="
                        w-1
                        flex-1
                        bg-gray-300
                        dark:bg-gray-700
                        mt-2
                      "
                    />

                  )}

                </div>

                <div>

                  <h3 className="font-semibold text-lg dark:text-white">
                    {event.title}
                  </h3>

                  <p className="text-gray-500 dark:text-gray-400 mt-1">

                    {event.date
                      ? new Date(event.date).toLocaleString()
                      : "Not Available"}

                  </p>

                </div>

              </div>

            );

          })}

        </div>

      </div>

      {/* Approval Progress */}

      <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

          <h2 className="text-2xl font-semibold dark:text-white mb-6">

              Approval Progress

          </h2>

          <div
              className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  py-12
                  text-center
              "
          >

              <div
                  className="
                      w-16
                      h-16
                      rounded-full
                      bg-blue-100
                      dark:bg-blue-900/20
                      flex
                      items-center
                      justify-center
                      mb-4
                  "
              >

                  <FileText
                      size={30}
                      className="text-blue-600"
                  />

              </div>

              <h3
                  className="
                      text-lg
                      font-semibold
                      text-gray-900
                      dark:text-white
                  "
              >

                  Approval History

              </h3>

              <p
                  className="
                      mt-2
                      max-w-md
                      text-gray-500
                      dark:text-gray-400
                  "
              >

                  Approval history will appear here once the workflow
                  begins processing and signatories start taking action.

              </p>

          </div>

        </div>

    </div>
  );
};

export default WorkflowTimeline;