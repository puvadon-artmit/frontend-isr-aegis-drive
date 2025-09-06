"use client"
import React from 'react';
import { usePermissions } from './Permission';
import Swal from 'sweetalert2';

export default function Content() {
  const { hasAddUserPermission, hasEditUserPermission, hasEditPasswordPermission } = usePermissions();

  const handleButtonClick = (buttonType: string) => {
    const permissionMap: { [key: string]: { hasPermission: boolean, message: string } } = {
      'add_user': {
        hasPermission: hasAddUserPermission || false,
        message: 'คุณไม่มีสิทธิ์ในการเพิ่มผู้ใช้งาน'
      },
      'edit_user': {
        hasPermission: hasEditUserPermission || false,
        message: 'คุณไม่มีสิทธิ์ในการแก้ไขผู้ใช้งาน'
      },
      'button_edit_password': {
        hasPermission: hasEditPasswordPermission || false,
        message: 'คุณไม่มีสิทธิ์ในการแก้รหัสผ่านผู้ใช้งาน'
      }
    };

    const permission = permissionMap[buttonType];

    if (permission) {
      if (!permission.hasPermission) {
        Swal.fire({
          icon: 'error',
          title: 'ไม่มีสิทธิ์!',
          text: permission.message,
        });
      } else {
        console.log(`${buttonType} button clicked`);
      }
    } else {
      console.log("Invalid button type");
    }
  };

  return (
    <div>
      {/* ตัวอย่างการใช้งาน */}
      <button onClick={() => handleButtonClick('add_user')} className="px-4 py-2 bg-blue-500 text-white rounded">เพิ่มผู้ใช้งาน</button>
      <button onClick={() => handleButtonClick('edit_user')} className="px-4 py-2 bg-blue-500 text-white rounded">แก้ไขผู้ใช้งาน</button>
      <button onClick={() => handleButtonClick('button_edit_password')} className="px-4 py-2 bg-blue-500 text-white rounded">แก้ไขรหัสผ่าน</button>
    </div>
  );
}
