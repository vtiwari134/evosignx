const RecentActivities = () => {
  const rows = [
    {
      doc: "Service_Agreement_v4.pdf",
      workflow: "#WF-98234",
      creator: "Aryan",
      status: "Completed",
      date: "Oct 12, 2023",
    },
    {
      doc: "Employment_Contract.docx",
      workflow: "#WF-98235",
      creator: "Sarah ",
      status: "Pending",
      date: "Oct 14, 2023",
    },
    {
      doc: "NDA_Partnership_2024.pdf",
      workflow: "#WF-98236",
      creator: "Rahul",
      status: "In Progress",
      date: "Oct 15, 2023",
    },
  ];

  return (
    <div
      className="
    //   bg-white
    //   dark:bg-[#252B3B]
    //   rounded-xl
    //   mt-6
    //   overflow-hidden
        bg-white
        text-black
        dark:bg-[#252B3B]
        dark:text-white
      "
    >
      <div className="p-6 border-b">
        <h2 className="text-3xl font-semibold">
          Recent Activities
        </h2>
      </div>

      <table className="w-full">

        <thead className="bg-gray-50 dark:bg-[#1A1F2E] dark:text-gray-200 text-gray-700">

          <tr>
            <th className="text-left p-4">
              Document
            </th>

            <th className="text-left">
              Workflow
            </th>

            <th className="text-left">
              Created By
            </th>

            <th>Status</th>

            <th>Date</th>

          </tr>

        </thead>

        <tbody>

          {rows.map((row) => (
            <tr
              key={row.workflow}
              className="border-t"
            >
              <td className="p-4">
                {row.doc}
              </td>

              <td>{row.workflow}</td>

              <td>{row.creator}</td>

              <td>{row.status}</td>

              <td>{row.date}</td>
            </tr>
          ))}

        </tbody>

      </table>
    </div>
  );
};

export default RecentActivities;