"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  List,
  ListItem,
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


export default function LoadingSidebar() {
  const theme = useTheme();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const plan_id_from_query = searchParams ? searchParams.get("plan_id") : null;
  const plan_id_from_path = pathname ? pathname.split("/").pop() : null;

  const plan_id = plan_id_from_query || plan_id_from_path || "default_plan_id";

  const [dynamicId, setDynamicId] = useState(plan_id);


  const getItemClass = (paths: string[]) => {
    return paths.some((path) => pathname === path)
      ? "bg-[#02345d] text-white rounded-full"
      : "hover:bg-[#02345d] text-black";
  };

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
          className={`mt-2 rounded-full flex items-center gap-2 ${getItemClass([
            "/admin/manage-cars/car",
            "/admin/manage-cars/ev-car",
            "/admin/manage-cars/van",
          ])} hover:text-white hover:bg-[#02345d] cursor-pointer p-2`}
        >
          <DirectionsCarIcon className="ml-2" />
          <p className="ml-1">ข้อมูลรถยนต์</p>
          <ExpandMoreIcon
          />
        </div>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

  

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
          className={`mt-2 rounded-full flex items-center gap-2 ${getItemClass([
            "/admin/manage-articles/featured-articles",
            "/admin/manage-articles/car-facts",
            "/admin/manage-articles/lifestyle",
          ])} hover:text-white hover:bg-[#02345d] cursor-pointer p-2`}
        >
          <ArticleIcon className="ml-2" />
          <p className="ml-1">จัดการบทความ</p>
          <ExpandMoreIcon
          />
        </div>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />

        <ListItem
          className={`mt-2 rounded-full ${getItemClass([
            "/admin/manage-user",
          ])} hover:text-white`}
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
        >
          <AdminPanelSettingsIcon className="mr-2" />
          <p>จัดการสิทธิ์ผู้ใช้งาน</p>
        </ListItem>

        <hr className="w-52 h-[2px] mx-auto bg-gray-100 border-0 rounded" />
      </List>
    </Box>
  )
}