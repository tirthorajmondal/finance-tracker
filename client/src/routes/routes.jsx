
import { createBrowserRouter, Link } from 'react-router-dom';
import RootLayout from './../layouts/RootLayout';
import Home from './../pages/Home/Home';
import Dashboard from './../pages/Dashboard/Dashboard';
import Resultchart from '../components/Resultchart';
import Transactions from '../pages/Dashboard/components/Transactions/Transactions';
import Overview from '../pages/Dashboard/Overview/Overview';


const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        errorElement: <div className='h-screen flex flex-col justify-center items-center'>
            <h1 className='text-red-700 text-7xl'>Page Not Found</h1>
        </div>,
        children: [
            {
                index: true,
                path: '/',
                element: <Home />
            },
            {
                path: '/dashboard',
                element: <Dashboard />,
                errorElement: <div className='h-screen flex flex-col justify-center items-center'>
                    <h1 className='text-red-700 text-7xl'>Page Not Found</h1>
                    <Link to={-1} className='text-blue-500 underline mt-10'>Go Back</Link>
                </div>,
                children: [
                    {
                        index: true,
                        element: <Overview />
                    },
                    {
                        path: 'graph',
                        element: <Resultchart />
                    },
                    {

                        path: 'transactions',
                        element: <Transactions />
                    }
                ]
            },
        ]
    },
])
export default router;