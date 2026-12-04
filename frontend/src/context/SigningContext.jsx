// import { createContext, useContext, useState } from "react";

// const SigningContext = createContext();

// export function SigningProvider({ children }) {

//     const [signature, setSignature] = useState(null);

//     const [signatureMethod, setSignatureMethod] = useState(null);

//     const [activeField, setActiveField] = useState(null);

//     const [currentField, setCurrentField] = useState(0);

//     const [completedFields, setCompletedFields] = useState([]);

//     const placedSignatures = [
//         {
//             id: "sig-1",
//             page: 0,
//             x: 135,
//             y: 420,
//             width: 150,
//             height: 50,
//             image: "data:image/png;base64,..."
//         }
//     ];

//     const value = {

//         signature,

//         setSignature,

//         signatureMethod,

//         setSignatureMethod,

//         activeField,

//         setActiveField,

//         currentField,

//         setCurrentField,

//         completedFields,

//         setCompletedFields,

//     };

//     return (

//         <SigningContext.Provider value={value}>

//             {children}

//         </SigningContext.Provider>

//     );

// }

// export function useSigningContext(){

//     return useContext(SigningContext);

// }


import { createContext, useContext, useState } from "react";

const SigningContext = createContext(null);

export function SigningProvider({ children }) {

    // Current signature selected for placement
    const [signature, setSignature] = useState(null);

    // draw | type | upload
    const [signatureMethod, setSignatureMethod] = useState(null);

    // Active signing field
    const [activeField, setActiveField] = useState(null);

    // Current field index
    const [currentField, setCurrentField] = useState(0);

    // Completed signing fields
    const [completedFields, setCompletedFields] = useState([]);

    /**
     * All signatures placed on the document.
     *
     * Example:
     * [
     *   {
     *      id,
     *      page,
     *      x,
     *      y,
     *      width,
     *      height,
     *      image
     *   }
     * ]
     */
    const [placedSignatures, setPlacedSignatures] = useState([]);

    const addPlacedSignature = (signatureData) => {

        setPlacedSignatures((prev) => [

            ...prev,

            signatureData,

        ]);

    };

    const updatePlacedSignature = (id, updatedData) => {

        setPlacedSignatures((prev) =>

            prev.map((item) =>

                item.id === id

                    ? { ...item, ...updatedData }

                    : item

            )

        );

    };

    const removePlacedSignature = (id) => {

        setPlacedSignatures((prev) =>

            prev.filter((item) => item.id !== id)

        );

    };

    const clearPlacedSignatures = () => {

        setPlacedSignatures([]);

    };

    const value = {

        signature,
        setSignature,

        signatureMethod,
        setSignatureMethod,

        activeField,
        setActiveField,

        currentField,
        setCurrentField,

        completedFields,
        setCompletedFields,

        placedSignatures,
        setPlacedSignatures,

        addPlacedSignature,
        updatePlacedSignature,
        removePlacedSignature,
        clearPlacedSignatures,

    };

    return (

        <SigningContext.Provider value={value}>

            {children}

        </SigningContext.Provider>

    );

}

export function useSigningContext() {

    return useContext(SigningContext);

}