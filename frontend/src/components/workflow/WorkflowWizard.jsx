import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DocumentSelector from "./DocumentSelector";
import SignatorySelector from "./SignatorySelector";
import SigningOrder from "./SigningOrder";
import WorkflowSettings from "./WorkflowSettings";
import WorkflowReview from "./WorkflowReview";
import WorkflowSteps from "./WorkflowSteps";

import { createWorkflow } from "../../api/workflowApi";

const WorkflowWizard = () => {

    const [currentStep, setCurrentStep] = useState(1);

    const [creating, setCreating] = useState(false);

    const [selectedDocument, setSelectedDocument] = useState(null);

    const [selectedSignatories, setSelectedSignatories] = useState([]);

    const [settings, setSettings] = useState({

        workflowName: "",

        description: "",

        expiryDays: 30,

        reminderDays: 3,

        otpRequired: false,

        emailNotification: true,

        smsNotification: false,

        allowDecline: true,

        allowReassign: false,

    });

    const navigate = useNavigate();

    const nextStep = () => {

        if (currentStep < 5) {

            setCurrentStep((prev) => prev + 1);

        }

    };

    const previousStep = () => {

        if (currentStep > 1) {

            setCurrentStep((prev) => prev - 1);

        }

    };

    const handleCreateWorkflow = async () => {

        try {

            setCreating(true);

            const payload = {

                document_id: selectedDocument.id,

                title:
                    settings.workflowName ||
                    selectedDocument.title,

                description:
                    settings.description,

                workflow_type: "SEQUENTIAL",

                steps: selectedSignatories.map(

                    (signatory, index) => ({

                        signatory_id: signatory.id,

                        step_order: index + 1,

                        step_group: 0,

                        action_type: "SIGN",

                        is_optional: false,

                    })

                ),

            };

            console.log(
                "Workflow Payload:"
            );

            console.dir(payload);

            const response =
                await createWorkflow(payload);

            // console.log(
            //     "Workflow Created:"
            // );

            // console.dir(response);

            // alert("Workflow Created Successfully");

            console.log("Workflow Created:");
            console.dir(response);

            alert("Workflow Created Successfully");

            // Redirect to Workflow List
            // navigate("/workflows");

            // Later

            navigate(`/workflows/${response.data.id}`);

        }

        catch (error) {

            console.error(error);

            console.log(

                "Backend Error:",

                error.response?.data

            );

            alert("Workflow Creation Failed");

        }

        finally {

            setCreating(false);

        }

    };

    const stepComponents = {

        1: (

            <DocumentSelector

                selectedDocument={selectedDocument}

                setSelectedDocument={setSelectedDocument}

            />

        ),

        2: (

            <SignatorySelector

                selectedSignatories={selectedSignatories}

                setSelectedSignatories={setSelectedSignatories}

            />

        ),

        3: (

            <SigningOrder

                selectedSignatories={selectedSignatories}

            />

        ),

        4: (

            <WorkflowSettings

                settings={settings}

                setSettings={setSettings}

            />

        ),

        5: (

            <WorkflowReview

                selectedDocument={selectedDocument}

                selectedSignatories={selectedSignatories}

                settings={settings}

            />

        ),

    };

    const isNextDisabled =

        (currentStep === 1 && !selectedDocument)

        ||

        (currentStep === 2 &&
            selectedSignatories.length === 0);

    return (

        <div className="space-y-8">

            <WorkflowSteps

                currentStep={currentStep}

            />

            <div
                className="
                    bg-white
                    dark:bg-[#252B3B]

                    border
                    border-gray-200
                    dark:border-gray-700

                    rounded-xl

                    shadow-sm

                    p-6
                "
            >

                {stepComponents[currentStep]}

            </div>

            <div className="flex justify-between items-center">

                <button

                    onClick={previousStep}

                    disabled={
                        currentStep === 1 ||
                        creating
                    }

                    className="
                        px-6
                        py-3

                        rounded-xl

                        border

                        border-gray-300

                        dark:border-gray-700

                        bg-white

                        dark:bg-[#252B3B]

                        text-gray-700

                        dark:text-white

                        hover:bg-gray-100

                        dark:hover:bg-[#31384B]

                        transition

                        disabled:opacity-40

                        disabled:cursor-not-allowed
                    "

                >

                    Previous

                </button>

                <button

                    onClick={

                        currentStep === 5

                            ? handleCreateWorkflow

                            : nextStep

                    }

                    disabled={

                        isNextDisabled ||

                        creating

                    }

                    className="
                        px-6
                        py-3

                        rounded-xl

                        bg-blue-600

                        hover:bg-blue-700

                        text-white

                        transition

                        disabled:opacity-50

                        disabled:cursor-not-allowed
                    "

                >

                    {

                        currentStep === 5

                            ? creating

                                ? "Creating..."

                                : "Create Workflow"

                            : "Next"

                    }

                </button>

            </div>

        </div>

    );

};

export default WorkflowWizard;