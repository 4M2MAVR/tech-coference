import { Outlet } from "react-router";

export default function CenteredLayout() {
    return (
        <div classname="min-h-dvh flex flex-col items-center justify-center min-h-screen">
            <div className="w-96 border border-gray-500 rounded-lg p-8">
                <Outlet />
            </div>
        </div>
    )
}