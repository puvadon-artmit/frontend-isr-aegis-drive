"use client"; 

import { usePathname } from "next/navigation"; 
import AcceptCookies from "./Accept_cookies";
import Contact_Chat from "./Contact_Chat";
import { useEffect, useState } from "react";
import { parseCookies } from "nookies"; 

const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname(); 
  const isAdminPage = pathname ? pathname.startsWith('/admin') : false; 
  const isSignInOrInsurancePage = pathname ? 
    pathname === '/sign-in' || 
    pathname.startsWith('/check-insurance') || 
    pathname === '/plan_insurance' || 
    pathname === '/compare-insurance' || 
    pathname === '/contact-us' 
    : false;

  const [cookiesAccepted, setCookiesAccepted] = useState(false);

  useEffect(() => {
    const cookies = parseCookies();
    if (cookies["cookies-accepted-isr-by-aegis-drive"]) {
      setCookiesAccepted(true);
    }
  }, []);

  const handleCookiesAccepted = () => {
    setCookiesAccepted(true);
  };

  return (
    <>
      {children}
      {!isAdminPage && !isSignInOrInsurancePage && (
        <AcceptCookies onAccept={handleCookiesAccepted} />
      )}
      {!isAdminPage && cookiesAccepted && !isSignInOrInsurancePage && <Contact_Chat />} 
    </>
  );
};

export default LayoutWrapper;
