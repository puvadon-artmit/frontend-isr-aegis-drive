import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import LOGOAegisDrive from "../image/Aegis-Drive-White.png";
import Image from "next/image";
import "../css/Dropdown.css";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import DraftsIcon from "@mui/icons-material/Drafts";
import Groups2Icon from "@mui/icons-material/Groups2";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import StarBorder from "@mui/icons-material/StarBorder";
import HomeIcon from "@mui/icons-material/Home";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import { Menu, MenuItem } from "@mui/material";
import { FormattedMessage } from "react-intl";
// import { FaEarthAmericas } from "react-icons/fa6";
import PublicIcon from "@mui/icons-material/Public";
import Link from "next/link";

import Thailand from "../image/language/thailand.jpg";
import English from "../image/language/english.png";
import axios from "axios";
import { parseCookies, setCookie } from "nookies";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ArticleIcon from "@mui/icons-material/Article";
import { usePathname } from "next/navigation";
import BuildCircleIcon from '@mui/icons-material/BuildCircle';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import DiscountIcon from '@mui/icons-material/Discount';
import "../css/nevbar-dropdaw.css"

interface UserProfile {
  firstname: string;
  lastname: string;
  email: string;
  status: string;
}

const Navbar = () => {
  const pathname = usePathname();
  const [isOpenMobile, setIsMobile] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const articleDropdownRef = useRef<HTMLDivElement>(null);
  const helpDropdownRef = useRef<HTMLDivElement>(null);
  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  const [open2, setOpen2] = useState(true);
  const [open3, setOpen3] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [locale, setLocale] = useState<"en" | "th" | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string>("");

  // ฟังก์ชันสำหรับเรียกดูโปรไฟล์
  // const fetchUserProfile = async () => {
  //   try {
  //     const response = await axios.get('http://localhost:6767/api/user/get-by-profile', {
  //       withCredentials: true,
  //     });

  //     if (response.data.status === "success") {
  //       setUserProfile(response.data.result);
  //       console.log('User profile:', response.data.result);
  //     }

  //   } catch (error: any) {
  //     setError(error.response?.data?.message || 'Failed to fetch profile!');
  //   }
  // };

  // useEffect(() => {
  //   fetchUserProfile();
  // }, []);

  const handleClick = () => {
    setOpen(!open);
  };

  const handleClick2 = () => {
    setOpen2(!open2);
  };

  useEffect(() => {
    // ปิด collapse เมื่อคอมโพเนนต์ถูกโหลดใหม่
    setOpen(false);
    setOpen2(false);
    setOpen3(false);
  }, []);

  const toggleDropdown = (dropdownName: string) => {
    setActiveDropdown((prev) => (prev === dropdownName ? null : dropdownName));
  };

  const toggleMobile = () => {
    setIsMobile(!isOpenMobile);
  };

  useEffect(() => {
    setMounted(true);

    const handleClickOutside = (event: MouseEvent) => {
      if (
        (articleDropdownRef.current &&
          articleDropdownRef.current.contains(event.target as Node)) ||
        (helpDropdownRef.current &&
          helpDropdownRef.current.contains(event.target as Node)) ||
        (serviceDropdownRef.current &&
          serviceDropdownRef.current.contains(event.target as Node))
      ) {
        return;
      }
      setActiveDropdown(null);
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!mounted) return null;

  // const changeLanguage = (lang: "en" | "th") => {
  //   setLocale(lang);
  //   localStorage.setItem("locale", lang);
  //   window.location.reload();
  // };

  const changeLanguage = (lang: "en" | "th") => {
    setCookie(null, "locale", lang, {
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
    });

    setLocale(lang);
    window.location.reload();
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getItemClass = (paths: string[]) => {
    return paths.some((path) => pathname === path)
      ? "bg-[#02345d] text-white rounded-full"
      : "hover:bg-[#02345d] text-black";
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 p-2 z-50 transition-colors duration-300 ${
        isScrolled ? "bg-[#02345d]/80" : "bg-[#02345d]"
      }`}
    >
      <div className="max-w-8xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="text-white text-xl font-bold">
            <Image src={LOGOAegisDrive} width={120} height={120} alt="LOGOAegisDrive" />
          </Link>
        </div>

       {/* <div className="hidden lg:flex space-x-6 items-center"> */}
       <div className="hidden lg:flex ipad:hidden space-x-6 items-center [@media(min-width:1024px)_and_(max-width:1166px)]:hidden">
          <div className="relative" ref={serviceDropdownRef}>
            <button
              onClick={() => toggleDropdown("service")}
              className={`text-white focus:outline-none text-lg flex items-center ${
                activeDropdown === "service" ? "dropdown-active" : ""
              }`}
            >
              <FormattedMessage id="Insurance_products" />
              <motion.div
                animate={{ rotate: activeDropdown === "service" ? 180 : 0 }}
                transition={{ duration: 0.5 }}
                className="ml-1"
              >
                {activeDropdown === "service" ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )}
              </motion.div>
            </button>

            {activeDropdown === "service" && (
              <div className="nevbar-dropdaw absolute left-1/2 transform -translate-x-1/2 mt-4 w-48 border-black bg-gray-50 rounded-lg shadow-lg py-2 z-10">
                <Link
                  href={"/check-insurance/car"}
                  className="block px-4 py-2 text-black hover:bg-gray-200 rounded-t-lg"
                >
                  ประกันรถยนต์
                </Link>

                <Link
                  href={"/check-insurance/electric-car"}
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ประกันรถยนต์ไฟฟ้า EV
                </Link>

                <Link
                  href={"/check-insurance/van"}
                  className="block px-4 py-2 text-black hover:bg-gray-200 rounded-b-lg"
                >
                  ประกันรถตู้
                </Link>
                {/* <a
                  href="#"
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ประกันสุขภาพ
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ประกันชีวิต
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ประกันอุบัตติเหตุ
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ประกันอัคคีภัย
                </a> */}
              </div>
            )}
          </div>

          <div className="relative" ref={helpDropdownRef}>
            <button
              onClick={() => toggleDropdown("help")}
              className={`text-white focus:outline-none text-lg flex items-center ${
                activeDropdown === "help" ? "dropdown-active" : ""
              }`}
            >
              <FormattedMessage id="Promotion" />
              <motion.div
                animate={{ rotate: activeDropdown === "help" ? 180 : 0 }}
                transition={{ duration: 0.5 }}
                className="ml-1"
              >
                {activeDropdown === "help" ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )}
              </motion.div>
            </button>

            {activeDropdown === "help" && (
              <div className="nevbar-dropdaw absolute left-1/2 transform -translate-x-1/2 mt-4 w-60 border-black bg-gray-50 rounded-lg shadow-lg py-2 z-10">
                <Link
                  href={"/how-to-buy-car-insurance"}
                  className="block px-4 py-2 text-black hover:bg-gray-200 rounded-t-lg"
                >
                  ขั้นตอนการซื้อประกันรถยนต์
                </Link>
                <Link
                  href={"/check-policy"}
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ตรวจสอบกรมธรรม์
                </Link>
                {/* <a
                  href="#"
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  เคลมประกันออนไลน์
                </a> */}

                <Link
                  href={"/questions"}
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  คำถามที่พบบ่อย
                </Link>
                <Link
                  href={"/contact-garage"}
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                  ค้นหาอู่ซ่อม
                </Link>
                <Link
                  href={"/insurance-claim"}
                  className="block px-4 py-2 text-black hover:bg-gray-200 rounded-b-lg"
                >
                 เคลมประกัน
                </Link>
              </div>
            )}
          </div>

          <div className="relative" ref={articleDropdownRef}>
            <button
              onClick={() => toggleDropdown("article")}
              className={`text-white focus:outline-none text-lg flex items-center ${
                activeDropdown === "article" ? "dropdown-active" : ""
              }`}
            >
              <FormattedMessage id="Article" />
              <motion.div
                animate={{ rotate: activeDropdown === "article" ? 180 : 0 }}
                transition={{ duration: 0.5 }}
                className="ml-1"
              >
                {activeDropdown === "article" ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )}
              </motion.div>
            </button>

            {activeDropdown === "article" && (
              <div className="nevbar-dropdaw absolute left-1/2 transform -translate-x-1/2 mt-4 w-48 border-black bg-gray-50 rounded-lg shadow-lg py-2 z-10">
                <Link
                  href={{pathname: "/promotion"}}
                  className="block px-4 py-2 text-black hover:bg-gray-200 rounded-t-lg"
                >
                  โปโมชั่น
                </Link>

                <Link
                  href={{
                    pathname: "/article",
                    query: { type: "highlighted" },
                  }}
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                   บทความเด่น
                </Link>
                <Link
                  href={{
                    pathname: "/article",
                    query: { type: "car-facts" },
                  }}
                  className="block px-4 py-2 text-black hover:bg-gray-200"
                >
                   บทความเรื่องรถน่ารู้
                </Link>
                <Link
                  href={{
                    pathname: "/article",
                    query: { type: "lifestyle" },
                  }}
                  className="block px-4 py-2 text-black hover:bg-gray-200 rounded-b-lg"
                >
                   บทความไลฟ์สไตล์
                </Link>
              </div>
            )}
          </div>

          <Link href="/about-us" className="text-white text-lg">
            <FormattedMessage id="About" />
          </Link>

          <Link href="/contact-us" className="text-white text-lg">
            <FormattedMessage id="Contact" />
          </Link>

          <div className="flex justify-end ml-8 mt-2">
            <a href={`tel:${"0247369802"}`} rel="noopener noreferrer">
              <button
                type="button"
                className="text-gray-900 bg-gray-300 border border-gray-800 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2"
              >
                <LocalPhoneIcon className="mr-2" />
                024 XXX XXXX 9802
              </button>
            </a>

            {/* <button
                type="button"
                className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2"
              >
                {userProfile ? (
              <div className='flex items-center text-black'>
                <p className='mr-1'>ผู้ใช้ :</p> {userProfile.firstname}
              </div>
                ) : (
                  <FormattedMessage id="Singin" />
                )}
              </button> */}

            <button
              onClick={handleMenuClick}
              className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2"
            >
              <PublicIcon className="mr-2"  sx={{ color: "#1E90FF", backgroundColor: "#32CD32", borderRadius: "50%"}} />
              <FormattedMessage id="Language" />
            </button>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem
                onClick={() => {
                  changeLanguage("th");
                  handleClose();
                }}
              >
                <ListItemIcon>
                  <Image
                    src={Thailand}
                    alt="Thai"
                    width={24}
                    height={24}
                    style={{ marginRight: 8 }}
                  />
                </ListItemIcon>
                ไทย
              </MenuItem>
              <MenuItem
                onClick={() => {
                  changeLanguage("en");
                  handleClose();
                }}
              >
                <ListItemIcon>
                  <Image
                    src={English}
                    alt="English"
                    width={24}
                    height={24}
                    style={{ marginRight: 8 }}
                  />
                </ListItemIcon>
                English
              </MenuItem>
            </Menu>
          </div>
        </div>

        {/* ใข้มือถือ */}
        <div className="sm:flex md:flex lg:hidden [@media(min-width:1024px)_and_(max-width:1166px)]:flex items-center space-x-4">

          <button
            onClick={toggleMobile}
            className="text-white focus:outline-none"
          >
            <motion.div
              animate={{ rotate: isOpenMobile ? 180 : 0 }}
              transition={{ duration: 0.5 }}
            >
              {isOpenMobile ? <CloseIcon /> : <MenuIcon />}
            </motion.div>
          </button>

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: isOpenMobile ? 0 : "100%" }}
            transition={{ duration: 0.5 }}
            className={`fixed top-[57px] right-0 bottom-0 w-56 h-full shadow-lg py-2 bg-slate-800" bg-white object-cover opacity-[0.94] z-50`}
          >
            <List
              sx={{ width: "100%", maxWidth: 360 }}
              component="nav"
              aria-labelledby="nested-list-subheader"
            >
              <li
                className={`mt-2 rounded-full p-2  ml-2 mr-2 ${getItemClass([
                  "/",
                ])} hover:text-white`}
              >
                <a href="/" className="flex items-center w-full text-left">
                  <HomeIcon className="text-gray-500 mr-8" />
                  หน้าหลัก
                </a>
              </li>

              <li
                className={`mt-2 rounded-full p-2  ml-2 mr-2 ${getItemClass([
                  "/contact-garage",
                ])} hover:text-white`}
              >
                <a
                  href="/contact-garage"
                  className="flex items-center w-full text-left"
                >
                  <BuildCircleIcon className="text-gray-500 mr-8" />
                  ค้นหาอู่ซ่อม
                </a>
              </li>
              <li
                className={`mt-2 rounded-full p-2  ml-2 mr-2 ${getItemClass([
                  "insurance-claim",
                ])} hover:text-white`}
              >
                <a
                  href="/insurance-claim"
                  className="flex items-center w-full text-left"
                >
                  <HealthAndSafetyIcon className="text-gray-500 mr-8" />
                  เคลมประกัน
                </a>
              </li>
              <li
                className={`mt-2 rounded-full p-2  ml-2 mr-2 ${getItemClass([
                  "promotion",
                ])} hover:text-white`}
              >
                <a
                  href="/promotion"
                  className="flex items-center w-full text-left"
                >
                  <DiscountIcon className="text-gray-500 mr-8" />
                  โปรโมชั่น
                </a>
              </li>

              <li className="mt-2 rounded-full flex items-center justify-between w-full">
                <button
                  onClick={handleClick}
                  className={`flex items-center w-full text-left px-4 py-2 rounded-full ${getItemClass(
                    ["/how-to-buy-car-insurance", "/check-policy", "/questions"]
                  )}`}
                >
                  <SupportAgentIcon className="text-gray-500 mr-8" />
                  <p>บริการ</p>
                  <div className="pl-4">
                    {open ? (
                      <ExpandLess className="text-gray-400" />
                    ) : (
                      <ExpandMore className="text-gray-400" />
                    )}
                  </div>
                </button>
              </li>

              <Collapse in={open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding className="ml-8">
                  {/* ขั้นตอนการซื้อประกันรถยนต์ */}

                  <div className="ml-7 p-2">
                    <Link
                      href={"/how-to-buy-car-insurance"}
                      className="text-black w-full text-left"
                    >
                      ขั้นตอนการซื้อประกันรถยนต์
                    </Link>
                  </div>

                  {/* ตรวจสอบกรมธรรม์ */}
                  <div className="hover:bg-blue-600 hover:rounded-full hover:border hover:border-blue-500 ml-7 p-2">
                    <Link
                      href={"/check-policy"}
                      className="text-black hover:text-white w-full text-left"
                    >
                      ตรวจสอบกรมธรรม์
                    </Link>
                  </div>

                  {/* คำถามที่พบบ่อย */}
                  <div className="hover:bg-blue-600 hover:rounded-full hover:border hover:border-blue-500 ml-7 p-2">
                    <Link
                      href={"/questions"}
                      className="text-black hover:text-white  w-full text-left"
                    >
                      คำถามที่พบบ่อย
                    </Link>
                  </div>
                </List>
              </Collapse>

              <li className="mt-2 rounded-full flex items-center justify-between w-full">
                <button
                  onClick={handleClick2}
                  className={`flex items-center w-full text-left px-4 py-2 rounded-full ${getItemClass(
                    ["/article"]
                  )}`}
                >
                  <ArticleIcon className="text-gray-500 mr-8" />
                  <p>บทความ</p>
                  <div className="pl-4">
                    {open2 ? (
                      <ExpandLess className="text-gray-400" />
                    ) : (
                      <ExpandMore className="text-gray-400" />
                    )}
                  </div>
                </button>
              </li>

              <Collapse in={open2} timeout="auto" unmountOnExit>
                <List component="div" disablePadding className="ml-8">
                  <div className="hover:bg-blue-600 hover:rounded-full hover:border hover:border-blue-500 ml-7 p-2">
                    <Link
                      href={{
                        pathname: "/article",
                        query: { type: "highlighted" },
                      }}
                      className="text-black hover:text-white  w-full text-left"
                    >
                      บทความทั้งหมด
                    </Link>
                  </div>

                  <div className="hover:bg-blue-600 hover:rounded-full hover:border hover:border-blue-500 ml-7 p-2">
                    <Link
                      href={{
                        pathname: "/article",
                        query: { type: "highlighted" },
                      }}
                      className="text-black hover:text-white w-full text-left"
                    >
                      บทความเด่น
                    </Link>
                  </div>

                  <div className="hover:bg-blue-600 hover:rounded-full hover:border hover:border-blue-500 ml-7 p-2">
                    <Link
                      href={{
                        pathname: "/article",
                        query: { type: "car-facts" },
                      }}
                      className="text-black hover:text-white  w-full text-left"
                    >
                      บทความเรื่องรถน่ารู้
                    </Link>
                  </div>
                  <div className="hover:bg-blue-600 hover:rounded-full hover:border hover:border-blue-500 ml-7 p-2">
                    <Link
                      href={{
                        pathname: "/article",
                        query: { type: "lifestyle" },
                      }}
                      className="text-black hover:text-white  w-full text-left"
                    >
                      บทความไลฟ์สไตล์
                    </Link>
                  </div>
                </List>
              </Collapse>


              <li
                className={`mt-2 rounded-full p-2  ml-2 mr-2 ${getItemClass([
                  "/about-us",
                ])} hover:text-white`}
              >
                <a
                  href="/about-us"
                  className="flex items-center w-full text-left"
                >
                  <Groups2Icon className="text-gray-500 mr-8" />
                  เกี่ยวกับเรา
                </a>
              </li>

              <li
                className={`mt-2 rounded-full p-2 ml-2 mr-2 ${getItemClass([
                  "/contact-us",
                ])} hover:text-white`}
              >
                <a
                  href="/contact-us"
                  className="flex items-center w-full text-left"
                >
                  <DraftsIcon className="text-gray-500 mr-8" />
                  ติดต่อเรา
                </a>
              </li>
            </List>
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
