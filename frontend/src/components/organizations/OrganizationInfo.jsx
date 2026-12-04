// import {
//   Building2,
//   Mail,
//   Phone,
//   MapPin,
//   Hash,
//   Globe,
//   Calendar,
// } from "lucide-react";

// const OrganizationInfo = ({ organization }) => {

//   if (!organization) {
//     return null;
//   }

//   const formatDate = (date) => {
//     if (!date) {
//       return "-";
//     }

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return date;
//     }

//     return parsedDate.toLocaleString();
//   };


//   return (
//     <div className="
//       bg-white
//       dark:bg-[#252B3B]
//       rounded-2xl
//       shadow-lg
//       overflow-hidden
//     ">

//       {/* =================================
//           HEADER
//           ================================= */}

//       <div className="
//         p-8
//         border-b
//         border-gray-200
//         dark:border-gray-700
//       ">

//         <div className="flex items-center gap-5">

//           {/* Organization Icon */}

//           <div className="
//             w-20
//             h-20
//             rounded-2xl
//             bg-blue-600
//             flex
//             items-center
//             justify-center
//             text-white
//             shadow-md
//           ">

//             <Building2 size={40} />

//           </div>


//           {/* Name */}

//           <div>

//             <h2 className="
//               text-2xl
//               font-semibold
//               text-gray-900
//               dark:text-white
//             ">
//               {organization.name || "-"}
//             </h2>

//             {organization.code && (
//               <p className="
//                 text-gray-500
//                 dark:text-gray-400
//                 mt-1
//               ">
//                 Organization Code:{" "}
//                 {organization.code}
//               </p>
//             )}

//           </div>

//         </div>

//       </div>


//       {/* =================================
//           INFORMATION
//           ================================= */}

//       <div className="p-8">

//         <div className="
//           grid
//           md:grid-cols-2
//           gap-x-12
//           gap-y-8
//         ">

//           {/* Email */}

//           <InfoItem
//             icon={<Mail size={22} />}
//             label="Email"
//             value={organization.email}
//           />


//           {/* Phone */}

//           <InfoItem
//             icon={<Phone size={22} />}
//             label="Phone"
//             value={organization.phone}
//           />


//           {/* Organization Code */}

//           <InfoItem
//             icon={<Hash size={22} />}
//             label="Organization Code"
//             value={organization.code}
//           />


//           {/* Country */}

//           <InfoItem
//             icon={<Globe size={22} />}
//             label="Country"
//             value={organization.country}
//           />


//           {/* Address */}

//           <InfoItem
//             icon={<MapPin size={22} />}
//             label="Address"
//             value={organization.address}
//           />


//           {/* City */}

//           <InfoItem
//             icon={<MapPin size={22} />}
//             label="City"
//             value={organization.city}
//           />


//           {/* State */}

//           <InfoItem
//             icon={<MapPin size={22} />}
//             label="State"
//             value={organization.state}
//           />


//           {/* Postal Code */}

//           <InfoItem
//             icon={<MapPin size={22} />}
//             label="Postal Code"
//             value={organization.postal_code}
//           />

//         </div>


//         {/* =================================
//             DATES
//             ================================= */}

//         <div className="
//           grid
//           md:grid-cols-2
//           gap-8
//           mt-10
//           pt-8
//           border-t
//           border-gray-200
//           dark:border-gray-700
//         ">

//           <InfoItem
//             icon={<Calendar size={22} />}
//             label="Created At"
//             value={formatDate(
//               organization.created_at
//             )}
//           />


//           <InfoItem
//             icon={<Calendar size={22} />}
//             label="Updated At"
//             value={formatDate(
//               organization.updated_at
//             )}
//           />

//         </div>


//         {/* =================================
//             ORGANIZATION ID
//             ================================= */}

//         {organization.id && (
//           <div className="
//             mt-8
//             pt-8
//             border-t
//             border-gray-200
//             dark:border-gray-700
//           ">

//             <InfoItem
//               icon={<Hash size={22} />}
//               label="Organization ID"
//               value={organization.id}
//             />

//           </div>
//         )}

//       </div>

//     </div>
//   );
// };


// /*
// ========================================
// REUSABLE INFO ITEM
// ========================================
// */

// const InfoItem = ({
//   icon,
//   label,
//   value,
// }) => {

//   return (
//     <div className="flex items-start gap-4">

//       <div className="
//         w-10
//         h-10
//         rounded-lg
//         bg-blue-50
//         dark:bg-blue-900/20
//         flex
//         items-center
//         justify-center
//         text-blue-600
//         shrink-0
//       ">
//         {icon}
//       </div>


//       <div className="min-w-0">

//         <p className="
//           text-sm
//           text-gray-500
//           dark:text-gray-400
//           mb-1
//         ">
//           {label}
//         </p>

//         <p className="
//           font-medium
//           text-gray-900
//           dark:text-white
//           break-words
//         ">
//           {value || "-"}
//         </p>

//       </div>

//     </div>
//   );
// };


// export default OrganizationInfo;

import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Hash,
  Globe,
  Calendar,
  Users,
  FileText,
  Database,
  Clock,
} from "lucide-react";

const OrganizationInfo = ({ organization }) => {

  if (!organization) {
    return null;
  }


  const formatDate = (date) => {

    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString();
  };


  return (
    <div className="
      bg-white
      dark:bg-[#252B3B]
      rounded-2xl
      shadow-lg
      overflow-hidden
    ">

      {/* ======================================
          HEADER
      ======================================= */}

      <div className="
        p-8
        border-b
        border-gray-200
        dark:border-gray-700
      ">

        <div className="
          flex
          items-center
          gap-5
        ">

          {/* Logo / Icon */}

          <div className="
            w-20
            h-20
            rounded-2xl
            bg-blue-600
            flex
            items-center
            justify-center
            text-white
            shadow-md
            overflow-hidden
          ">

            {organization.logo_url ? (

              <img
                src={organization.logo_url}
                alt={organization.name}
                className="
                  w-full
                  h-full
                  object-cover
                "
              />

            ) : (

              <Building2 size={40} />

            )}

          </div>


          {/* Name */}

          <div>

            <h2 className="
              text-2xl
              font-semibold
              text-gray-900
              dark:text-white
            ">

              {organization.name || "-"}

            </h2>


            <div className="
              flex
              items-center
              gap-3
              mt-2
            ">

              <span className="
                text-gray-500
                dark:text-gray-400
              ">
                {organization.code || "-"}
              </span>


              <span
                className={`
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-medium
                  ${
                    organization.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }
                `}
              >

                {organization.status
                  ? organization.status
                      .charAt(0)
                      .toUpperCase() +
                    organization.status.slice(1)
                  : "Unknown"}

              </span>

            </div>

          </div>

        </div>

      </div>


      {/* ======================================
          CONTACT INFORMATION
      ======================================= */}

      <div className="p-8">

        <SectionTitle>
          Contact Information
        </SectionTitle>


        <div className="
          grid
          md:grid-cols-2
          gap-x-12
          gap-y-8
        ">

          <InfoItem
            icon={<Mail size={22} />}
            label="Contact Email"
            value={organization.contact_email}
          />


          <InfoItem
            icon={<Phone size={22} />}
            label="Contact Phone"
            value={organization.contact_phone}
          />


          <InfoItem
            icon={<MapPin size={22} />}
            label="Address"
            value={organization.address}
          />


          <InfoItem
            icon={<Globe size={22} />}
            label="Timezone"
            value={organization.timezone}
          />

        </div>


        {/* ======================================
            SUBSCRIPTION
        ======================================= */}

        <div className="
          mt-10
          pt-8
          border-t
          border-gray-200
          dark:border-gray-700
        ">

          <SectionTitle>
            Subscription & Limits
          </SectionTitle>


          <div className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
          ">

            <InfoItem
              icon={<ShieldIcon />}
              label="Subscription Plan"
              value={
                organization.subscription_plan
                  ? organization.subscription_plan
                      .charAt(0)
                      .toUpperCase() +
                    organization.subscription_plan.slice(1)
                  : "-"
              }
            />


            <InfoItem
              icon={<Users size={22} />}
              label="Maximum Users"
              value={
                organization.max_users
              }
            />


            <InfoItem
              icon={<FileText size={22} />}
              label="Maximum Documents / Month"
              value={
                organization.max_documents_per_month
              }
            />


            <InfoItem
              icon={<Database size={22} />}
              label="Data Retention"
              value={
                organization.data_retention_days
                  ? `${organization.data_retention_days} days`
                  : "-"
              }
            />

          </div>

        </div>


        {/* ======================================
            DATES
        ======================================= */}

        <div className="
          mt-10
          pt-8
          border-t
          border-gray-200
          dark:border-gray-700
        ">

          <SectionTitle>
            System Information
          </SectionTitle>


          <div className="
            grid
            md:grid-cols-2
            gap-8
          ">

            <InfoItem
              icon={<Calendar size={22} />}
              label="Created At"
              value={formatDate(
                organization.created_at
              )}
            />


            <InfoItem
              icon={<Clock size={22} />}
              label="Updated At"
              value={formatDate(
                organization.updated_at
              )}
            />


            <InfoItem
              icon={<Hash size={22} />}
              label="Organization ID"
              value={organization.id}
            />

          </div>

        </div>

      </div>

    </div>
  );
};


/*
========================================
SECTION TITLE
========================================
*/

const SectionTitle = ({ children }) => {

  return (
    <h3 className="
      text-xs
      uppercase
      tracking-wider
      font-semibold
      text-gray-500
      dark:text-gray-400
      mb-5
    ">
      {children}
    </h3>
  );

};


/*
========================================
INFO ITEM
========================================
*/

const InfoItem = ({
  icon,
  label,
  value,
}) => {

  return (
    <div className="
      flex
      items-start
      gap-4
    ">

      <div className="
        w-10
        h-10
        rounded-lg
        bg-blue-50
        dark:bg-blue-900/20
        flex
        items-center
        justify-center
        text-blue-600
        shrink-0
      ">

        {icon}

      </div>


      <div className="min-w-0">

        <p className="
          text-sm
          text-gray-500
          dark:text-gray-400
          mb-1
        ">
          {label}
        </p>


        <p className="
          font-medium
          text-gray-900
          dark:text-white
          break-words
        ">
          {value ?? "-"}
        </p>

      </div>

    </div>
  );
};


/*
========================================
SHIELD ICON
========================================
*/

const ShieldIcon = () => {

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
};


export default OrganizationInfo;