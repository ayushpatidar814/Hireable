import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import CreateJob from "./pages/CreateJob";
import JobApplications from "./pages/JobApplications";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/applications/my" element={<MyApplications />} />
          <Route path="/jobs/create" element={<CreateJob />} />
          <Route path="/jobs/:jobId/applications" element={<JobApplications />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
