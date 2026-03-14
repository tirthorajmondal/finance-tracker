
const StateCard = ({ title, value, bg = 'bg-white', text = 'text-gray-600', icon, color = '' }) => {
    return (
        <div className={`${bg} ${text} p-5 rounded-xl shadow hover:scale-[1.03] transition-transform`}>
            <p className="text-xs md:text-sm opacity-90">{title}</p>
            <p className="text-lg lg:text-3xl font-bold mt-2">
                {value}
                {icon && <span className="ml-2 text-2xl">{icon}</span>}
                {color && <span className={`ml-1 ${color}`}></span>}
            </p>
        </div>
    );

};

export default StateCard;