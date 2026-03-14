import { Outlet } from 'react-router-dom';
import SideBar from './components/SideBar/SideBar';

const Dashboard = () => {
    return (
        <div className="min-h-screen flex">
            <SideBar />
            <div className="bg-pink-300 flex-1 p-6">
                <Outlet />
            </div>
        </div >
    );
};

export default Dashboard;