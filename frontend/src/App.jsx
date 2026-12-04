

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import WorkflowCreator from "./pages/WorkflowCreator";
import ProtectedRoute from "./components/ProtectedRoute";
import AuditLogs from "./pages/AuditLogs";
import ResetEmailSent from "./pages/ResetEmailSent";

import Documents from "./pages/Documents";
import UploadDocument from "./pages/UploadDocument";
import DocumentDetails from "./pages/DocumentDetails";
import EditDocument from "./pages/EditDocument";



// User Management
import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import UserDetails from "./pages/UserDetails";
import EditUser from "./pages/EditUser";
import ChangePassword from "./pages/ChangePassword";

// workflow
import Workflows from "./pages/Workflows";
import WorkflowDetails from "./pages/WorkflowDetails";
import EditWorkflow from "./pages/EditWorkflow";


//signatories

import Signatories from "./pages/Signatories";
import CreateSignatory from "./pages/CreateSignatory";
import SignatoryDetails from "./pages/SignatoryDetails";
import EditSignatory from "./pages/EditSignatory";

// tracking
import Tracking from "./pages/Tracking";
import TrackingDetails from "./pages/TrackingDetails";


// settings
import Settings from "./pages/Settings";

// signing 
import SigningPage from "./pages/SigningPage";


//Roles

import Roles from "./pages/roles/Roles";
import CreateRole from "./pages/roles/CreateRole";
import EditRole from "./pages/roles/EditRole";
import RoleDetails from "./pages/roles/RoleDetails";


// Organization

import Organizations from "./pages/organizations/Organizations";
import CreateOrganization from "./pages/organizations/CreateOrganization";
import EditOrganization from "./pages/organizations/EditOrganization";
import OrganizationDetails from "./pages/organizations/OrganizationDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        <Route
          path="/reset-email-sent"
          element={<ResetEmailSent />}
        />

        

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/documents"
          element={
            <ProtectedRoute>
              <Documents />
            </ProtectedRoute>
          }
        />

        <Route
            path="/documents/upload"
            element={
                <ProtectedRoute>
                    <UploadDocument />
                </ProtectedRoute>
            }
        />

        <Route
            path="/documents/:id"
            element={
                <ProtectedRoute>

                    <DocumentDetails />

                </ProtectedRoute>
            }
        />

        <Route
            path="/documents/:id/edit"
            element={
                <ProtectedRoute>
                    <EditDocument />
                </ProtectedRoute>
            }
        />

        {/* =========================
                  USER MANAGEMENT
            ========================= */}

            <Route
              path="/users"
              element={
                <ProtectedRoute>
                  <Users />
                </ProtectedRoute>
              }
            />

            <Route
              path="/users/create"
              element={
                <ProtectedRoute>
                  <CreateUser />
                </ProtectedRoute>
              }
            />

            <Route
              path="/users/:id"
              element={
                <ProtectedRoute>
                  <UserDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/users/:id/edit"
              element={
                <ProtectedRoute>
                  <EditUser />
                </ProtectedRoute>
              }
            />

            <Route
              path="/change-password"
              element={
                <ProtectedRoute>
                  <ChangePassword />
                </ProtectedRoute>
              }
            />

        <Route
          path="/workflow-creator"
          element={<WorkflowCreator />}
        />


        {/* ================= Workflow ================= */}

        <Route
          path="/workflows"
          element={
            <ProtectedRoute>
              <Workflows />
            </ProtectedRoute>
          }
        />

        <Route
          path="/workflows/create"
          element={
            <ProtectedRoute>
              <WorkflowCreator />
            </ProtectedRoute>
          }
        />

        <Route
          path="/workflows/:id"
          element={
            <ProtectedRoute>
              <WorkflowDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/workflows/:id/edit"
          element={
            <ProtectedRoute>
              <EditWorkflow />
            </ProtectedRoute>
          }
        />


        {/* ================= Signatory ================= */}

        <Route
          path="/signatories"
          element={
            <ProtectedRoute>
              <Signatories />
            </ProtectedRoute>
          }
        />

        <Route
          path="/signatories/create"
          element={
            <ProtectedRoute>
              <CreateSignatory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/signatories/:id"
          element={
            <ProtectedRoute>
              <SignatoryDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/signatories/:id/edit"
          element={
            <ProtectedRoute>
              <EditSignatory />
            </ProtectedRoute>
          }
        />

        {/* ================= tracking ================= */}


        <Route
          path="/tracking"
          element={
          <ProtectedRoute>
          <Tracking/>
          </ProtectedRoute>
          }
        />

        <Route
          path="/tracking/:id"
          element={
          <ProtectedRoute>
          <TrackingDetails/>
          </ProtectedRoute>
          }
        />


        {/* ================= organization ================= */}

        <Route
          path="/organizations"
          element={<Organizations />}
        />

        <Route
          path="/organizations/create"
          element={<CreateOrganization />}
        />

        <Route
          path="/organizations/:id/edit"
          element={<EditOrganization />}
        />

        <Route
          path="/organizations/:id"
          element={<OrganizationDetails />}
        />

        {/* ================= setting ================= */}

        <Route
            path="/settings"
            element={
                <ProtectedRoute>
                    <Settings />
                </ProtectedRoute>
            }
        />

        <Route
          path="/test-sign"
          element={<SigningPage />}
        />

        <Route
          path="/sign/:token"
          element={<SigningPage />}
        />

       

        <Route
          path="/audit-logs"
          element={<AuditLogs />}
        />


        <Route
          path="/roles"
          element={
            <ProtectedRoute>
              <Roles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/roles/create"
          element={
            <ProtectedRoute>
              <CreateRole />
            </ProtectedRoute>
          }
        />

        <Route
          path="/roles/:id"
          element={
            <ProtectedRoute>
              <RoleDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/roles/:id/edit"
          element={
            <ProtectedRoute>
              <EditRole />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
