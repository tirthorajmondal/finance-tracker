import { NavLink, useNavigate } from 'react-router-dom';
import { Home, LayoutDashboard, ReceiptText, BarChart2, HandGrab, Hand } from 'lucide-react';
import { useState } from 'react';

const SideBar = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [pressed, setPressed] = useState(false);
    const navigate= useNavigate();
    const navItems = [
        { icon: Home, label: 'home', path: '/' },
        { icon: LayoutDashboard, label: 'overview', path: '/dashboard' },
        { icon: ReceiptText, label: 'transactions', path: '/dashboard/transactions' },
        { icon: BarChart2, label: 'graph', path: '/dashboard/graph' },
    ];

    return (
        <aside className={`transition-all duration-1000 ${sidebarCollapsed ? 'w-[76px] ' : ' w-[164px] lg:w-[228px]'}  bg-blue-900 text-white flex flex-col relative`}>
            <div
                onClick={() => {
                    // setPressed(true)
                    setSidebarCollapsed(!sidebarCollapsed)
                    // setInterval(() => { 
                    //     setPressed(false)
                    // }, 500);
                    // setPressed(false)
                }}
                // onPointerDown={() => setPressed(true)}
                // onPointerUp={() => setPressed(false)}

                className="absolute -translate-y-1/2 top-1/2 -right-2 w-5 h-5 -rotate-90 cursor-pointer ">
                {pressed ? < HandGrab />
                    : <Hand />}
            </div>
            {/* Profile */}
            <div
                onClick={() => navigate('/profile')}
                className="border-b p-3 border-blue-800 cursor-pointer">
                <div className="flex items-center">
                    <div className="p-2 rounded-full bg-blue-700 flex items-center justify-center text-base lg:text-xl font-bold ml-2 ">
                        JD
                    </div>
                    <div className={`transition-all duration-150 ${sidebarCollapsed ? 'hidden ml-0' : 'block ml-3'} `}>
                        <h3 className="font-semibold text-nowrap">JOHN DON</h3>
                        <p className="text-blue-300 text-xs md:text-sm hidden md:block ">johndon@company.com</p>
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-4 space-y-1">
                {navItems.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === '/' || link.path === '/dashboard'}
                        title={link.label}
                        className={({ isActive }) =>
                            `w-full flex items-center px-3 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-800' : 'hover:bg-blue-800'
                            }`
                        }
                    >
                        <link.icon className="w-5 h-5" />
                        <span className={` text-sm capitalize ${sidebarCollapsed ? 'hidden ml-0' : 'block ml-3'}`}>{link.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
        // {<aside className={`transition-all duration-200 ${sidebarCollapsed ? 'w-fit ' : 'w-64'}  bg-blue-900 text-white flex flex-col relative`}>
        //     <button
        //         onClick={() => {
        //             // setPressed(true)
        //             setSidebarCollapsed(!sidebarCollapsed)
        //             // setInterval(() => { 
        //             //     setPressed(false)
        //             // }, 500);
        //             // setPressed(false)
        //         }}
        //         // onPointerDown={() => setPressed(true)}
        //         // onPointerUp={() => setPressed(false)}

        //         className="absolute -translate-y-1/2 top-1/2 -right-2 w-5 h-5 -rotate-90 cursor-pointer">
        //         {pressed ? < HandGrab />
        //             : <Hand />}
        //     </button>
        //     {/* Profile */}
        //     <div className="border-b p-3 border-blue-800 bg-yellow-200">
        //         <div className="flex items-center gap-3">
        //             <div className="p-2 rounded-full bg-blue-700 flex items-center justify-center text-base lg:text-xl font-bold">
        //                 JD
        //             </div>
        //             <div className={`${sidebarCollapsed ? 'hidden' : 'block'} transition-all duration-150`}>
        //                 <h3 className="font-semibold">JOHN DON</h3>
        //                 <p className="text-blue-300 text-xs md:text-sm">johndon@company.com</p>
        //             </div>
        //         </div>
        //     </div>

        //     {/* Nav */}
        //     <nav className="flex-1 px-4 py-6 space-y-1">
        //         {navItems.map((link) => (
        // <NavLink
        //     key={link.path}
        //     to={link.path}
        //     end={link.path === '/'}
        //     title={link.label}
        //     className={({ isActive }) =>
        //         `w-fit lg:w-full flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-800' : 'hover:bg-blue-800'
        //         }`
        //     }
        // >
        //     <link.icon className="w-5 h-5" />
        //     <span className={` text-sm capitalize ${sidebarCollapsed ? 'hidden' : 'block ml-3'}`}>{link.label}</span>
        // </NavLink>
        //         ))}
        //     </nav>
        // </aside>}
    );
};

export default SideBar;