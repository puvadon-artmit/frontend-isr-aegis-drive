"use client";
import { useEffect, useState, MouseEvent, useCallback } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Menu,
  MenuItem,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  Popover,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import axios from "axios";
import { useRouter } from "next/navigation";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import SwitchAccountIcon from "@mui/icons-material/SwitchAccount";
import Container from "@mui/material/Container";
import { Kanit } from "next/font/google";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const theme = createTheme({
  typography: {
    fontFamily: kanit.style.fontFamily,
  },
});

export default function AdminNavbar() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string>("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [openProfileDialog, setOpenProfileDialog] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [roleAnchorEl, setRoleAnchorEl] = useState<null | HTMLElement>(null);
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [roles, setRoles] = useState<{ name: string; secretcode: string }[]>(
    []
  ); 

  const fetchUserProfile = useCallback(async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}user/get-by-profile`,
        { withCredentials: true }
      );
  
      if (response.data.status === "success") {
        const { result } = response.data;
        setUserProfile(result);
  
        const rolesData = result.role_name || [];
        setRoles(rolesData);
  
        const savedSecretcode = localStorage.getItem("userPermission");
  
        if (savedSecretcode) {
          setSelectedRole(savedSecretcode); 
        } else if (rolesData.length > 0) {
          setSelectedRole(rolesData[0].secretcode);
          localStorage.setItem("userPermission", rolesData[0].secretcode); 
        }
      } else {
        router.push("/sign-in");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to fetch profile!");
      router.push("/sign-in");
    }
  }, [router]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRole(localStorage.getItem("userPermission"));
    }
    fetchUserProfile();
  }, [fetchUserProfile]);

  useEffect(() => {
  }, [selectedRole, roles]); 

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}user/sign-out`,
        {},
        { withCredentials: true }
      );
      console.log("Logged out successfully");
      setUserProfile(null);
      router.push("/sign-in");
    } catch (error: any) {
      console.error(
        "Logout failed:",
        error.response?.data?.message || error.message
      );
      setError("Failed to log out!");
    }
  };

  const handleViewProfile = () => {
    setOpenProfileDialog(true);
    setAnchorEl(null);
  };

  const handleCloseDialog = () => {
    setOpenProfileDialog(false);
  };

  const handleRoleChange = (newSecretcode: string) => {
    setSelectedRole(newSecretcode);
    localStorage.setItem("userPermission", newSecretcode);
    window.location.reload();
    setRoleAnchorEl(null);
  };

  const handleRoleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setRoleAnchorEl(event.currentTarget);
  };

  return (
    <ThemeProvider theme={theme}>
      <div>
        <AppBar position="static" style={{ backgroundColor: "#02345d" }}>
          <Toolbar className="flex justify-between items-center">
            <Typography variant="h6" className="font-bold">
              ISR BY Aegis Drive
            </Typography>

            <div className="hidden md:flex space-x-4 mr-2">
              <Box className="bg-white rounded-3xl shadow-md p-1 hover:bg-gray-200">
                <button
                  className="text-gray-500 flex items-center space-x-2 p-2"
                  onClick={handleMenuClick}
                >
                  <AccountCircleIcon />
                  {userProfile ? (
                    <span className="text-black">
                      ผู้ใช้ : {userProfile.firstname}
                    </span>
                  ) : (
                    <span className="text-black">Loading...</span>
                  )}
                </button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  <div
                    onClick={handleViewProfile}
                    className="pl-4 pr-4 p-2 flex items-center space-x-2 cursor-pointer hover:bg-gray-200 rounded-full text-sm"
                  >
                    <PersonIcon className="text-xl mb-1" />
                    <p>ดูโปรไฟล์</p>
                  </div>
                  <hr className="w-28 h-[2px] mx-auto bg-gray-100 border-0 rounded mt-1 mb-1" />

                  <div className="relative">
                    <MenuItem onClick={handleRoleMenuClick}>
                      <span className="flex items-center space-x-2">
                        <SwitchAccountIcon className="text-xl mb-1" />
                        <p>บทบาท</p>
                      </span>
                    </MenuItem>
                  </div>
                  <hr className="w-28 h-[2px] mx-auto bg-gray-100 border-0 rounded mt-1 mb-1" />
                  <div
                    onClick={handleLogout}
                    className="pl-4 pr-4 p-2 flex items-center space-x-2 cursor-pointer hover:bg-gray-200 rounded-full"
                  >
                    <LogoutIcon className="text-xl" />
                    <p>ออกจากระบบ</p>
                  </div>
                </Menu>
              </Box>
            </div>
          </Toolbar>
        </AppBar>

        {/* Profile Dialog */}
        <Dialog
          open={openProfileDialog}
          onClose={handleCloseDialog}
          maxWidth="xs"
          fullWidth
        >
          <h1 className="text-xl text-center mt-4">ข้อมูลผู้ใช้</h1>
          <DialogContent>
            {userProfile ? (
              <div>
                <p className="text-center">
                  <strong>ชื่อ:</strong> {userProfile.firstname}{" "}
                  {userProfile.lastname}
                </p>
                <p className="mt-1 text-center">
                  <strong>username :</strong> {userProfile.username}
                </p>
                <p className="mt-1 text-center">
                  <strong>อีเมล:</strong> {userProfile.email}
                </p>
              </div>
            ) : (
              <p>กำลังโหลดข้อมูล...</p>
            )}
          </DialogContent>
          <DialogActions>
            <button
              type="button"
              onClick={handleCloseDialog}
              className="text-white bg-blue-500 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
            >
              ปิด
            </button>
          </DialogActions>
        </Dialog>

        <Popover
          anchorEl={roleAnchorEl}
          open={Boolean(roleAnchorEl)}
          onClose={() => setRoleAnchorEl(null)}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          {roles && roles.length > 0 ? (
            roles.map((roleItem) => (
              <MenuItem
                key={roleItem.secretcode}
                onClick={() => handleRoleChange(roleItem.secretcode)}
              >
                <span className="flex items-center space-x-2">
                  {selectedRole === roleItem.secretcode && (
                    <span className="text-green-500 text-xl">●</span>
                  )}
                  <span>{roleItem.name}</span>
                </span>
              </MenuItem>
            ))
          ) : (
            <div>Loading roles...</div>
          )}
        </Popover>
      </div>
    </ThemeProvider>
  );
}
