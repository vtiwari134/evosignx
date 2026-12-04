import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

const documents=[

{

id:1,

document:"Employment.pdf",

workflow:"Employment Workflow",

currentSigner:"HR Manager",

completed:"1 / 3",

status:"In Progress"

},

{

id:2,

document:"Offer Letter.pdf",

workflow:"Offer Workflow",

currentSigner:"Completed",

completed:"3 / 3",

status:"Completed"

},

{

id:3,

document:"NDA.pdf",

workflow:"NDA Workflow",

currentSigner:"CEO",

completed:"2 / 4",

status:"Pending"

}

];

const TrackingTable=()=>{

return(

<div className="bg-white dark:bg-[#252B3B] rounded-xl shadow overflow-hidden">

<table className="w-full">

<thead className="bg-gray-100 dark:bg-[#1A1F2E]">

<tr>

<th className="p-4 text-left dark:text-white">Document</th>

<th className="p-4 text-left dark:text-white">Workflow</th>

<th className="p-4 text-left dark:text-white">Current Signer</th>

<th className="p-4 text-left dark:text-white">Completed</th>

<th className="p-4 text-left dark:text-white">Status</th>

<th className="p-4 text-center dark:text-white">Action</th>

</tr>

</thead>

<tbody>

{

documents.map((doc)=>(

<tr

key={doc.id}

className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-[#31384B]"

>

<td className="p-4 dark:text-white">

{doc.document}

</td>

<td className="p-4 dark:text-gray-300">

{doc.workflow}

</td>

<td className="p-4 dark:text-gray-300">

{doc.currentSigner}

</td>

<td className="p-4">

<span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">

{doc.completed}

</span>

</td>

<td className="p-4">

<span

className={`px-3 py-1 rounded-full text-sm

${doc.status==="Completed"

?

"bg-green-100 text-green-700"

:

doc.status==="Pending"

?

"bg-yellow-100 text-yellow-700"

:

"bg-blue-100 text-blue-700"

}`}

>

{doc.status}

</span>

</td>

<td className="p-4">

<div className="flex justify-center">

<Link to={`/tracking/${doc.id}`}>

<Eye

size={18}

className="text-blue-600 hover:text-blue-800"

/>

</Link>

</div>

</td>

</tr>

))

}

</tbody>

</table>

</div>

);

};

export default TrackingTable;