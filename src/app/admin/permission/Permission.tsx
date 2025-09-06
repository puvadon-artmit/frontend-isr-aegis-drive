"use client"
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

interface Permission {
  permission_name: string;
  component_rights: { component_name: string }[];
}

interface PermissionResponse {
  permissions: Permission[];
}

export const usePermissions = () => {
  const [hasAddUserPermission, setHasAddUserPermission] = useState<boolean | null>(null);
  const [hasEditUserPermission, setHasEditUserPermission] = useState<boolean | null>(null);
  const [hasEditPasswordPermission, setHasEditPasswordPermission] = useState<boolean | null>(null);
  const [hasMenuPermission, setHasMenuPermission] = useState<boolean | null>(null);
  const [hasMenuUser, setHasMenuUser] = useState<boolean | null>(null);

  const checkPermission = useCallback(async () => {
    try {
      const secretcode = localStorage.getItem("userPermission");
      if (!secretcode) {
        console.log("ไม่พบรหัส role ใน localStorage");
        return;
      }

      const response = await axios.get<PermissionResponse[]>(
        `${process.env.NEXT_PUBLIC_API_URL}permission/get-by-secretcode?secretcode=${secretcode}`
      );

      if (response.data && response.data.length > 0) {
        const permissionsData = response.data[0].permissions;

        setHasAddUserPermission(
          permissionsData.some(
            (permission) =>
              permission.permission_name === 'add_user' &&
              permission.component_rights.some(
                (component) => component.component_name === 'button_adduser'
              )
          )
        );

        setHasEditUserPermission(
          permissionsData.some(
            (permission) =>
              permission.permission_name === 'edit_user' &&
              permission.component_rights.some(
                (component) => component.component_name === 'button_edit'
              )
          )
        );

        setHasEditPasswordPermission(
          permissionsData.some(
            (permission) =>
              permission.permission_name === 'edit_password' &&
              permission.component_rights.some(
                (component) => component.component_name === 'button_edit_password'
              )
          )
        );

        setHasMenuPermission(
          permissionsData.some(
            (permission) =>
              permission.permission_name === 'menu_permission' &&
              permission.component_rights.some(
                (component) => component.component_name === 'button_menu_permission'
              )
          )
        );

        setHasMenuUser(
          permissionsData.some(
            (permission) =>
              permission.permission_name === 'manage_user' &&
              permission.component_rights.some(
                (component) => component.component_name === 'button_menu_user'
              )
          )
        );
      } else {
        setHasMenuPermission(false);
        setHasMenuUser(false);
      }
    } catch (error) {
      console.error("ไม่สามารถดึงข้อมูลสิทธิ์ได้:", error);
      setHasMenuPermission(false);
      setHasMenuUser(false);
    }
  }, []);

  useEffect(() => {
    checkPermission();
  }, [checkPermission]);

  return { hasAddUserPermission, hasEditUserPermission, hasEditPasswordPermission, hasMenuPermission, hasMenuUser };
};