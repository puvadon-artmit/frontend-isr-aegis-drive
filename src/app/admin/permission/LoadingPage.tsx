import { SyncLoader } from "react-spinners";

export default function LoadingPage() {
  return (
    <div className="flex justify-center items-center h-screen">
      <SyncLoader color="#02345d" size={10} />
      <span className="ml-4 text-lg text-blue-600">
        กำลังตรวจสอบสิทธิ์การเข้าถึง...
      </span>
    </div>
  );
}
