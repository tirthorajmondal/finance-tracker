import React from 'react';

const BalanceCard = ({title, amount}) => {
    return (
        <div className=''>
            <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
                <div>
                    <p className="text-sm text-gray-500">{title}</p>
                    <p className="text-2xl font-semibold text-gray-800">${amount}</p>
                </div>
               
            </div>

        </div>
    );
};

export default BalanceCard;