import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Users,
  FileText,
  Database,
  Save,
  Loader2,
} from "lucide-react";

import {
  createOrganization,
  getOrganization,
  updateOrganization,
} from "../../api/organizationApi";

const OrganizationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    contact_email: "",
    contact_phone: "",
    address: "",
    logo_url: "",
    timezone: "UTC",
    subscription_plan: "enterprise",
    max_users: 1000,
    max_documents_per_month: 100000,
    data_retention_days: 365,
  });

  /*
  ========================================
  LOAD ORGANIZATION FOR EDIT
  ========================================
  */

  useEffect(() => {
    if (isEditMode) {
      loadOrganization();
    }
  }, [id]);

  const loadOrganization = async () => {
    try {
      setLoading(true);

      console.log(
        "Loading Organization:",
        id
      );

      const response =
        await getOrganization(id);

      console.log(
        "GET ORGANIZATION RESPONSE:",
        response
      );

      const organization = response?.data;

      if (!organization) {
        alert(
          "Organization details not found."
        );

        navigate("/organizations");
        return;
      }

      /*
      Map backend response
      to form state
      */

      setFormData({
        name: organization.name || "",
        code: organization.code || "",
        contact_email:
          organization.contact_email || "",
        contact_phone:
          organization.contact_phone || "",
        address:
          organization.address || "",
        logo_url:
          organization.logo_url || "",
        timezone:
          organization.timezone || "UTC",
        subscription_plan:
          organization.subscription_plan ||
          "enterprise",
        max_users:
          organization.max_users ?? 1000,
        max_documents_per_month:
          organization.max_documents_per_month ??
          100000,
        data_retention_days:
          organization.data_retention_days ??
          365,
      });

    } catch (error) {

      console.error(
        "LOAD ORGANIZATION ERROR:",
        error
      );

      console.error(
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        "Failed to load organization."
      );

      navigate("/organizations");

    } finally {

      setLoading(false);

    }
  };


  /*
  ========================================
  HANDLE INPUT
  ========================================
  */

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  /*
  ========================================
  SUBMIT
  ========================================
  */

  const handleSubmit = async (e) => {

    e.preventDefault();

    /*
    Basic validation
    */

    if (!formData.name.trim()) {
      alert(
        "Organization name is required."
      );
      return;
    }

    if (!formData.code.trim()) {
      alert(
        "Organization code is required."
      );
      return;
    }

    try {

      setSaving(true);

      /*
      Convert numeric fields
      */

      const payload = {
        name: formData.name.trim(),

        code: formData.code.trim(),

        contact_email:
          formData.contact_email.trim() || null,

        contact_phone:
          formData.contact_phone.trim() || null,

        address:
          formData.address.trim() || null,

        logo_url:
          formData.logo_url.trim() || null,

        timezone:
          formData.timezone || "UTC",

        subscription_plan:
          formData.subscription_plan,

        max_users:
          Number(formData.max_users),

        max_documents_per_month:
          Number(
            formData.max_documents_per_month
          ),

        data_retention_days:
          Number(
            formData.data_retention_days
          ),
      };


      console.log(
        "================================"
      );

      console.log(
        isEditMode
          ? "UPDATE ORGANIZATION"
          : "CREATE ORGANIZATION"
      );

      console.log(
        "Organization ID:",
        id
      );

      console.log(
        "Payload:",
        payload
      );

      console.log(
        "================================"
      );


      /*
      ========================================
      EDIT
      ========================================
      */

      if (isEditMode) {

        const response =
          await updateOrganization(
            id,
            payload
          );

        console.log(
          "UPDATE RESPONSE:",
          response
        );

        alert(
          "Organization updated successfully."
        );

      }

      /*
      ========================================
      CREATE
      ========================================
      */

      else {

        const response =
          await createOrganization(
            payload
          );

        console.log(
          "CREATE RESPONSE:",
          response
        );

        alert(
          "Organization created successfully."
        );

      }


      /*
      Return to organization list
      */

      navigate("/organizations");

    } catch (error) {

      console.error(
        "SAVE ORGANIZATION ERROR:",
        error
      );

      console.error(
        "ERROR RESPONSE:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        "Failed to save organization."
      );

    } finally {

      setSaving(false);

    }
  };


  /*
  ========================================
  LOADING
  ========================================
  */

  if (loading) {

    return (
      <div className="
        bg-white
        dark:bg-[#252B3B]
        rounded-2xl
        shadow-lg
        p-10
        flex
        items-center
        justify-center
      ">

        <Loader2
          size={28}
          className="
            animate-spin
            text-blue-600
          "
        />

        <span className="
          ml-3
          text-gray-500
          dark:text-gray-400
        ">
          Loading organization...
        </span>

      </div>
    );
  }


  return (
    <form
      onSubmit={handleSubmit}
      className="
        bg-white
        dark:bg-[#252B3B]
        rounded-2xl
        shadow-lg
        overflow-hidden
      "
    >

      {/* ==================================
          HEADER
      =================================== */}

      <div className="
        p-8
        border-b
        border-gray-200
        dark:border-gray-700
      ">

        <div className="
          flex
          items-center
          gap-4
        ">

          <div className="
            w-14
            h-14
            rounded-xl
            bg-blue-100
            dark:bg-blue-900/20
            flex
            items-center
            justify-center
          ">

            <Building2
              size={28}
              className="text-blue-600"
            />

          </div>


          <div>

            <h2 className="
              text-xl
              font-bold
              text-gray-900
              dark:text-white
            ">

              {isEditMode
                ? "Edit Organization"
                : "Create Organization"}

            </h2>

            <p className="
              text-sm
              text-gray-500
              dark:text-gray-400
              mt-1
            ">

              {isEditMode
                ? "Update organization information."
                : "Add a new organization to the system."}

            </p>

          </div>

        </div>

      </div>


      {/* ==================================
          BASIC INFORMATION
      =================================== */}

      <div className="p-8">

        <SectionTitle>
          Basic Information
        </SectionTitle>


        <div className="
          grid
          md:grid-cols-2
          gap-6
        ">

          <Input
            label="Organization Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter organization name"
            required
            icon={<Building2 size={18} />}
          />


          <Input
            label="Organization Code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="Enter organization code"
            required
            icon={<Building2 size={18} />}
          />


          <Input
            label="Contact Email"
            name="contact_email"
            type="email"
            value={formData.contact_email}
            onChange={handleChange}
            placeholder="contact@example.com"
            icon={<Mail size={18} />}
          />


          <Input
            label="Contact Phone"
            name="contact_phone"
            value={formData.contact_phone}
            onChange={handleChange}
            placeholder="9876543210"
            icon={<Phone size={18} />}
          />


          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
            icon={<MapPin size={18} />}
          />


          <Input
            label="Logo URL"
            name="logo_url"
            value={formData.logo_url}
            onChange={handleChange}
            placeholder="https://example.com/logo.png"
            icon={<Globe size={18} />}
          />

        </div>


        {/* ==================================
            SETTINGS
        =================================== */}

        <div className="
          mt-10
          pt-8
          border-t
          border-gray-200
          dark:border-gray-700
        ">

          <SectionTitle>
            Organization Settings
          </SectionTitle>


          <div className="
            grid
            md:grid-cols-2
            gap-6
          ">

            {/* Timezone */}

            <Select
              label="Timezone"
              name="timezone"
              value={formData.timezone}
              onChange={handleChange}
            >

              <option value="UTC">
                UTC
              </option>

              <option value="Asia/Kolkata">
                Asia/Kolkata
              </option>

              <option value="America/New_York">
                America/New_York
              </option>

              <option value="Europe/London">
                Europe/London
              </option>

            </Select>


            {/* Subscription */}

            <Select
              label="Subscription Plan"
              name="subscription_plan"
              value={
                formData.subscription_plan
              }
              onChange={handleChange}
            >

              <option value="enterprise">
                Enterprise
              </option>

              <option value="professional">
                Professional
              </option>

              <option value="standard">
                Standard
              </option>

              <option value="free">
                Free
              </option>

            </Select>

          </div>

        </div>


        {/* ==================================
            LIMITS
        =================================== */}

        <div className="
          mt-10
          pt-8
          border-t
          border-gray-200
          dark:border-gray-700
        ">

          <SectionTitle>
            Usage Limits
          </SectionTitle>


          <div className="
            grid
            md:grid-cols-3
            gap-6
          ">

            <Input
              label="Maximum Users"
              name="max_users"
              type="number"
              value={formData.max_users}
              onChange={handleChange}
              min="1"
              icon={<Users size={18} />}
            />


            <Input
              label="Maximum Documents / Month"
              name="max_documents_per_month"
              type="number"
              value={
                formData.max_documents_per_month
              }
              onChange={handleChange}
              min="1"
              icon={<FileText size={18} />}
            />


            <Input
              label="Data Retention (Days)"
              name="data_retention_days"
              type="number"
              value={
                formData.data_retention_days
              }
              onChange={handleChange}
              min="1"
              icon={<Database size={18} />}
            />

          </div>

        </div>

      </div>


      {/* ==================================
          ACTIONS
      =================================== */}

      <div className="
        px-8
        py-5
        border-t
        border-gray-200
        dark:border-gray-700
        flex
        flex-col-reverse
        sm:flex-row
        justify-end
        gap-3
      ">

        <button
          type="button"
          onClick={() =>
            navigate("/organizations")
          }
          disabled={saving}
          className="
            px-5
            py-3
            rounded-lg
            border
            border-gray-300
            dark:border-gray-600
            text-gray-700
            dark:text-gray-300
            hover:bg-gray-50
            dark:hover:bg-[#31384B]
            transition
            disabled:opacity-50
          "
        >
          Cancel
        </button>


        <button
          type="submit"
          disabled={saving}
          className="
            flex
            items-center
            justify-center
            gap-2
            px-6
            py-3
            rounded-lg
            bg-blue-600
            hover:bg-blue-700
            text-white
            transition
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >

          {saving ? (

            <>
              <Loader2
                size={18}
                className="animate-spin"
              />

              Saving...

            </>

          ) : (

            <>
              <Save size={18} />

              {isEditMode
                ? "Update Organization"
                : "Create Organization"}

            </>

          )}

        </button>

      </div>

    </form>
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
INPUT
========================================
*/

const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  min,
  icon,
}) => {

  return (
    <div>

      <label className="
        block
        text-sm
        font-medium
        text-gray-700
        dark:text-gray-300
        mb-2
      ">

        {label}

        {required && (
          <span className="text-red-500 ml-1">
            *
          </span>
        )}

      </label>


      <div className="relative">

        {icon && (
          <div className="
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            text-gray-400
          ">
            {icon}
          </div>
        )}


        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          className="
            w-full
            px-4
            py-3
            rounded-lg
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-[#1A1F2E]
            text-gray-900
            dark:text-white
            outline-none
            focus:ring-2
            focus:ring-blue-500
            focus:border-blue-500
          "
          style={{
            paddingLeft: icon
              ? "2.75rem"
              : undefined,
          }}
        />

      </div>

    </div>
  );
};


/*
========================================
SELECT
========================================
*/

const Select = ({
  label,
  name,
  value,
  onChange,
  children,
}) => {

  return (
    <div>

      <label className="
        block
        text-sm
        font-medium
        text-gray-700
        dark:text-gray-300
        mb-2
      ">
        {label}
      </label>


      <select
        name={name}
        value={value}
        onChange={onChange}
        className="
          w-full
          px-4
          py-3
          rounded-lg
          border
          border-gray-300
          dark:border-gray-600
          bg-white
          dark:bg-[#1A1F2E]
          text-gray-900
          dark:text-white
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      >

        {children}

      </select>

    </div>
  );
};


export default OrganizationForm;