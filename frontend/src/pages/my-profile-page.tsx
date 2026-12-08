
import { useAuth } from "../context/auth-context";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import NavBar from "@/components/nav-bar";
import { User, Mail, AtSign, ArrowLeft } from "lucide-react";

const MyProfilePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const profile = user?.profile;

  return (
    <div className="min-h-screen bg-black text-white">
      <NavBar />

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        <Button
          variant="outline"
          className="mb-6 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-blue-600 rounded-full p-4">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">My Profile</h1>
              <p className="text-gray-400">Your account information</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 border-b border-gray-800 pb-5">
              <User className="text-blue-400 mt-1" />
              <div>
                <p className="text-sm text-gray-400">Full Name</p>
                <p className="text-lg font-medium">
                  {profile?.name || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-b border-gray-800 pb-5">
              <AtSign className="text-blue-400 mt-1" />
              <div>
                <p className="text-sm text-gray-400">Username</p>
                <p className="text-lg font-medium">
                  {profile?.preferred_username || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-b border-gray-800 pb-5">
              <Mail className="text-blue-400 mt-1" />
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-lg font-medium">
                  {profile?.email || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <User className="text-blue-400 mt-1" />
              <div>
                <p className="text-sm text-gray-400">Email Verified</p>
                <p className="text-lg font-medium">
                  {profile?.email_verified ? "Verified" : "Not verified"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfilePage;

