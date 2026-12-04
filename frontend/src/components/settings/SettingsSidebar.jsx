import {
    Settings,
    Building2,
    Users,
    Shield,
    Palette,
    Clock3,
    Monitor,
    HeartPulse,
    Archive,
} from "lucide-react";

const menus=[

{
label:"General",
value:"general",
icon:Settings,
},

{
label:"Organization",
value:"organization",
icon:Building2,
},

{
label:"User Permissions",
value:"permissions",
icon:Users,
},

{
label:"Security",
value:"security",
icon:Shield,
},

// {
// label:"Notifications",
// value:"notifications",
// icon:Bell,
// },

{
label:"Appearance",
value:"appearance",
icon:Palette,
},

{
label:"Working Hours",
value:"timing",
icon:Clock3,
},

{
label:"System Information",
value:"system",
icon:Monitor,
},

{
label:"Health Check",
value:"health",
icon:HeartPulse,
},

{
label:"Audit & Retention",
value:"retention",
icon:Archive,
},

];

const SettingsSidebar=({

activeTab,

setActiveTab,

})=>{

return(

<div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 p-3">

{

menus.map((menu)=>{

const Icon=menu.icon;

return(

<button

key={menu.value}

onClick={()=>setActiveTab(menu.value)}

className={`

w-full

flex

items-center

gap-3

px-4

py-3

rounded-lg

mb-2

transition

${
activeTab===menu.value
?

"bg-blue-600 text-white"

:

"text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#1A1F2E]"

}

`}

>

<Icon size={18}/>

<span>

{menu.label}

</span>

</button>

)

})

}

</div>

)

}

export default SettingsSidebar;