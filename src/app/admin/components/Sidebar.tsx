"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  List,
  ListItem,
  Collapse,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ArticleIcon from "@mui/icons-material/Article";
import GroupIcon from "@mui/icons-material/Group";
import RateReviewIcon from "@mui/icons-material/RateReview";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { usePermissions } from "../permission/Permission";
import Swal from "sweetalert2";
import { SyncLoader } from "react-spinners";
import LoadingSidebar from "../permission/LoadingSidebar";
import GarageIcon from '@mui/icons-material/Garage';

export default function Sidebar() {
  const theme = useTheme();
  const [openArticleMenu, setOpenArticleMenu] = useState(false);
  const [openCarInfoMenu, setOpenCarInfoMenu] = useState(false);
  const { hasMenuPermission, hasMenuUser } = usePermissions();
  const router = useRouter();

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const plan_id_from_query = searchParams ? searchParams.get("plan_id") : null;
  const plan_id_from_path = pathname ? pathname.split("/").pop() : null;

  const plan_id = plan_id_from_query || plan_id_from_path || "default_plan_id";

  const [dynamicId, setDynamicId] = useState(plan_id);

  const handleToggleArticleMenu = () => {
    setOpenArticleMenu(!openArticleMenu);
  };

  const handleToggleCarInfoMenu = () => {
    setOpenCarInfoMenu(!openCarInfoMenu);
  };

  const getItemClass = (paths: string[]) => {
    return paths.some((path) => pathname === path)
      ? "bg-[#02345d] text-white rounded-full"
      : "hover:bg-[#02345d] text-black";
  };

  const handleButtonClick = (buttonType: string, event: React.MouseEvent) => {
    const permissionMap: {
      [key: string]: {
        hasPermission: boolean;
        message: string;
        redirectPath: string;
      };
    } = {
      button_menu_permission: {
        hasPermission: hasMenuPermission || false,
        message: "คุณไม่มีสิทธิ์ใช้งานจัดการสิทธิ์ผู้ใช้งาน",
        redirectPath: "/admin/manage-rights",
      },
      button_menu_user: {
        hasPermission: hasMenuUser || false,
        message: "คุณไม่มีสิทธิ์ใช้งานจัดการข้อมูลผู้ใช้งาน",
        redirectPath: "/admin/manage-user",
      },
    };

    const permission = permissionMap[buttonType];

    if (permission) {
      if (!permission.hasPermission) {
        event.preventDefault(); 

        Swal.fire({
          icon: "error",
          title: "ไม่มีสิทธิ์!",
          text: permission.message,
        });
      } else {
        console.log(`${buttonType} button clicked`);
        router.push(permission.redirectPath); 
      }
    } else {
      console.log("Invalid button type");
    }
  };

  if (hasMenuPermission === null) {
    return (
      <LoadingSidebar/>
    );
  }

  return (
    <Box
      sx={{
        width: 250,
        bgcolor: theme.palette.background.paper,
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
        overflowY: "auto",
        padding: "4px",
      }}
    >
      <List>
        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/dashboard",
          ])} hover:text-white`}
        >
          <HomeIcon className="mr-2" />
          <Link href="/admin/dashboard">
            <p>หน้าหลัก</p>
          </Link>
        </ListItem>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />
        {/* ข้อมูลรถยนต์ Dropdown */}
        <div
          onClick={handleToggleCarInfoMenu}
          className={`mt-2 rounded-full flex items-center gap-2 ${getItemClass([
            "/admin/manage-cars/car",
            "/admin/manage-cars/ev-car",
            "/admin/manage-cars/van",
          ])} hover:text-white hover:bg-[#02345d] cursor-pointer p-2`}
        >
          <DirectionsCarIcon className="ml-2" />
          <p className="ml-1">ข้อมูลรถยนต์</p>
          <ExpandMoreIcon
            className={`${openCarInfoMenu ? "rotate-180" : ""}`}
          />
        </div>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

        {openCarInfoMenu && (
          <div className="space-y-2 mt-2 text-black">
            <div className="ml-8 pl-4">
              <Link href="/admin/manage-cars/car">
                <p>รถยนต์</p>
              </Link>
            </div>
            <div className="ml-8 pl-4">
              <Link href="/admin/manage-cars/ev-car">
                <p>รถ EV</p>
              </Link>
            </div>
            <div className="ml-8 pl-4">
              <Link href="/admin/manage-cars/van">
                <p>รถตู้</p>
              </Link>
            </div>
          </div>
        )}

        {/* จัดการแผนประกัน */}
        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-insurance-plans",
            `/admin/manage-insurance-plans/car-matching/${dynamicId}`,
          ])} hover:text-white`}
        >
          <AssignmentIcon className="mr-2" />
          <Link href="/admin/manage-insurance-plans">
            <p>จัดการแผนประกัน</p>
          </Link>
        </ListItem>
        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-garage",])} hover:text-white`}
        >
          <GarageIcon className="mr-2" />
          <Link href="/admin/manage-garage">
            <p>จัดการอู่ซ่อม</p>
          </Link>
        </ListItem>
        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/complaint",
          ])} hover:text-white`}
        >
          <ReportProblemIcon className="mr-2" />
          <Link href="/admin/complaint">
            <p>คำร้องเรียน</p>
          </Link>
        </ListItem>
        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />
        {/* บทความ Dropdown */}

        <div
          onClick={handleToggleArticleMenu}
          className={`mt-2 rounded-full flex items-center gap-2 ${getItemClass([
            "/admin/manage-articles/featured-articles",
            "/admin/manage-articles/car-facts",
            "/admin/manage-articles/lifestyle",
          ])} hover:text-white hover:bg-[#02345d] cursor-pointer p-2`}
        >
          <ArticleIcon className="ml-2" />
          <p className="ml-1">จัดการบทความ</p>
          <ExpandMoreIcon
            className={`${openArticleMenu ? "rotate-180" : ""}`}
          />
        </div>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

        {openArticleMenu && (
          <div className="space-y-2 mt-2">
            <div className="ml-8 pl-4">
              <Link href="/admin/manage-articles/featured-articles">
                <p className="text-black">บทความเด่น</p>
              </Link>
            </div>
            <div className="ml-8 pl-4">
              <Link href="/admin/manage-articles/car-facts">
                <p className="text-black">เรื่องรถน่ารู้</p>
              </Link>
            </div>
            <div className="ml-8 pl-4">
              <Link href="/admin/manage-articles/lifestyle">
                <p className="text-black">ไลฟ์สไตล์</p>
              </Link>
            </div>
          </div>
        )}

        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-user",
          ])} hover:text-white`}
          onClick={(event) => handleButtonClick("button_menu_user", event)}
        >
          <GroupIcon className="mr-2" />

          <p>จัดการสมาชิก</p>
        </ListItem>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />
        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-review",
          ])} hover:text-white`}
        >
          <RateReviewIcon className="mr-2" />
          <Link href="/admin/manage-review">
            <p>จัดการรีวิว</p>
          </Link>
        </ListItem>
        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-question",
          ])} hover:text-white`}
        >
          <QuestionAnswerIcon className="mr-2" />
          <Link href="/admin/manage-question">
            <p>จัดการคำถามที่พบบ่อย</p>
          </Link>
        </ListItem>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />
        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-rights",
          ])} hover:text-white`}
          onClick={(event) =>
            handleButtonClick("button_menu_permission", event)
          }
        >
          <AdminPanelSettingsIcon className="mr-2" />
          <p>จัดการสิทธิ์ผู้ใช้งาน</p>
        </ListItem>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />
      </List>
    </Box>
  );
}
