"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const usePermissionGuard = (hasPermission: boolean | null, redirectPath: string) => {
  const router = useRouter();

  useEffect(() => {
    if (hasPermission === false) {
      router.push(redirectPath);
    }
  }, [hasPermission, redirectPath, router]);
};
