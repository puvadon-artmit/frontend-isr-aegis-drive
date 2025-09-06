"use client";
import React, { useEffect, useState } from "react";
import { usePermissions } from "../permission/Permission";
import { SyncLoader } from "react-spinners";
import { MaterialReactTable } from "material-react-table";
import { usePermissionGuard } from "../hooks/PermissionGuard"; 
import LoadingPage from "../permission/LoadingPage";
import axios from "axios";
import { MRT_Cell } from "material-react-table"; 

export default function Content() {
  const { hasMenuPermission } = usePermissions();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  usePermissionGuard(hasMenuPermission, "/admin/dashboard");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:6767/api/permission/get-all-role");
        setData(response.data.data);
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <LoadingPage />;
  }

  const columns = [
    {
      accessorKey: "role_name",
      header: "Role Name",
    },
    {
      accessorKey: "secretcode",
      header: "Secret Code",
    },
    {
      accessorKey: "created_at",
      header: "Created At",
      Cell: ({ cell }: { cell: MRT_Cell<any> }) => 
        new Date(cell.getValue<string>()).toLocaleString(),
    },
    {
      accessorKey: "permissions",
      header: "Permissions",
      Cell: ({ cell }: { cell: MRT_Cell<any> }) =>
        cell.getValue<any[]>()?.map((permission) => (
          <div key={permission.permission_id}>
            <strong className="text-green-600">{permission.permission_name}</strong>
          </div>
        )),
    },
    {
      accessorKey: "permissions",
      header: "Description",
      Cell: ({ cell }: { cell: MRT_Cell<any> }) =>
        cell.getValue<any[]>()?.map((permission) => (
          <div key={permission.permission_id}>
            <strong className="text-black">{permission.description}</strong>
          </div>
        )),
    },
  ];

  return (
    <div>
      <h1>Roles</h1>
      <MaterialReactTable
        columns={columns}
        data={data}
        enableRowSelection={false}
        enableColumnFilters={true}
        enablePagination={true}
        enableSorting={true}
      />
    </div>
  );
}
