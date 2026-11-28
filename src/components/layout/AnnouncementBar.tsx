import { Zap } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#153B70] px-4 py-2.5 text-center text-xs font-medium text-white sm:text-sm">
      <span className="inline-flex items-center gap-2">
        <Zap size={14} className="text-yellow-300" />

        Welcome to PIXORA — Discover more. Shop smarter.

        <span className="hidden text-blue-200 sm:inline">
          Enjoy exclusive deals on selected products.
        </span>
      </span>
    </div>
  );
}
