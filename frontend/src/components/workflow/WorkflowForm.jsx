import { useState } from "react";

const WorkflowForm = ({ isEdit = false }) => {

  const [steps, setSteps] = useState([
    {
      approver: "",
      order: 1,
    },
  ]);

  const addStep = () => {
    setSteps([
      ...steps,
      {
        approver: "",
        order: steps.length + 1,
      },
    ]);
  };

  const removeStep = (index) => {
    const updated = steps.filter((_, i) => i !== index);

    updated.forEach((step, i) => {
      step.order = i + 1;
    });

    setSteps(updated);
  };

  const handleChange = (index, field, value) => {
    const updated = [...steps];

    updated[index][field] = value;

    setSteps(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Workflow Submitted");

    console.log(steps);

    alert("Workflow API will be connected later.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
      bg-white
      dark:bg-[#252B3B]
      rounded-xl
      shadow
      p-8
      space-y-8
      "
    >

      {/* Workflow Name */}

      <div>

        <label className="block mb-2 font-medium dark:text-white">

          Workflow Title

        </label>

        <input
          type="text"
          placeholder="Employment Agreement Workflow"
          className="
          w-full
          border
          rounded-lg
          p-3
          bg-white
          dark:bg-[#1A1F2E]
          dark:border-gray-700
          dark:text-white
          "
        />

      </div>

      {/* Document */}

      <div>

        <label className="block mb-2 font-medium dark:text-white">

          Select Document

        </label>

        <select
          className="
          w-full
          border
          rounded-lg
          p-3
          bg-white
          dark:bg-[#1A1F2E]
          dark:border-gray-700
          dark:text-white
          "
        >

          <option>Select Document</option>

          <option>Employment Contract</option>

          <option>NDA Agreement</option>

          <option>Offer Letter</option>

        </select>

      </div>

      {/* Workflow Type */}

      <div>

        <label className="block mb-3 font-medium dark:text-white">

          Workflow Type

        </label>

        <div className="flex gap-6">

          <label className="flex items-center gap-2 dark:text-white">

            <input
              type="radio"
              name="type"
              defaultChecked
            />

            Sequential

          </label>

          <label className="flex items-center gap-2 dark:text-white">

            <input
              type="radio"
              name="type"
            />

            Parallel

          </label>

        </div>

      </div>

      {/* Steps */}

      <div>

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-xl font-semibold dark:text-white">

            Workflow Steps

          </h2>

          <button
            type="button"
            onClick={addStep}
            className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-lg
            "
          >

            + Add Step

          </button>

        </div>

        <div className="space-y-4">

          {steps.map((step, index) => (

            <div
              key={index}
              className="
              border
              dark:border-gray-700
              rounded-lg
              p-5
              "
            >

              <div className="flex justify-between items-center mb-4">

                <h3 className="font-semibold dark:text-white">

                  Step {step.order}

                </h3>

                {steps.length > 1 && (

                  <button
                    type="button"
                    onClick={() => removeStep(index)}
                    className="text-red-500"
                  >

                    Remove

                  </button>

                )}

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <label className="block mb-2 dark:text-white">

                    Approver

                  </label>

                  <input
                    type="text"
                    value={step.approver}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "approver",
                        e.target.value
                      )
                    }
                    className="
                    w-full
                    border
                    rounded-lg
                    p-3
                    bg-white
                    dark:bg-[#1A1F2E]
                    dark:border-gray-700
                    dark:text-white
                    "
                  />

                </div>

                <div>

                  <label className="block mb-2 dark:text-white">

                    Signing Order

                  </label>

                  <input
                    value={step.order}
                    readOnly
                    className="
                    w-full
                    border
                    rounded-lg
                    p-3
                    bg-gray-100
                    dark:bg-[#1A1F2E]
                    dark:border-gray-700
                    dark:text-white
                    "
                  />

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Buttons */}

      <div className="flex justify-end gap-4">

        <button
          type="button"
          className="
          border
          px-6
          py-3
          rounded-lg
          dark:text-white
          "
        >

          Cancel

        </button>

        {/* <button
          type="submit"
          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-8
          py-3
          rounded-lg
          "
        >

          Create Workflow

        </button> */}

        <button
            type="submit"
            className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-8
            py-3
            rounded-lg
            "
        >
            {isEdit ? "Update Workflow" : "Create Workflow"}
        </button>

      </div>

    </form>
  );
};

export default WorkflowForm;