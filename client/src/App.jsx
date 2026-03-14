import Resultchart from './components/Resultchart';
import StateCard from './components/StateCard';
import SideBar from './pages/Dashboard/components/SideBar/SideBar';

export default function App() {

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <SideBar />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Stats */}
        <header className="bg-white shadow-sm p-6">
          <div className="grid grid-cols -1 sm: grid-cols-2 lg:grid-cols-4 gap-5">
            <StateCard title="Earning" value="$628" bg="bg-blue-600" text="text-white" />
            <StateCard title="Share" value="2434" bg="bg-green-600" text="text-white" />
            <StateCard title="Likes" value="1259" bg="bg-pink-600" text="text-white" />
            <StateCard title="Rating" value="8.5 ★" bg="bg-yellow-600" text="text-white" />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left + Center (2/3) */}
            <div className="lg:col-span-2 space-y-6">
              <Resultchart />
              <AreaSection />
            </div>

            {/* Right column */}
            <div className="space-y-6">
              <PerformanceDonut />
              <div className="bg-white rounded-xl shadow p-6 text-gray-600">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p className="mt-3">Sed do eiusmod tempor incididunt ut labore...</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}



// function ResultChart() {
//   return (
//     <div className="bg-white rounded-xl shadow p-6">
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-lg font-semibold">Result</h2>
//         <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition">
//           Check Now
//         </button>
//       </div>
//       <div className="h-64 bg-gray-50 rounded flex items-end justify-around px-6 pt-4 pb-8">
//         {/* Simple bar visualization */}
//         <Bar height="35" color="bg-blue-500" month="JAN" />
//         <Bar height="55" color="bg-orange-500" month="FEB" />
//         <Bar height="30" color="bg-blue-500" month="MAR" />
//         <Bar height="70" color="bg-orange-500" month="APR" highlight />
//         <Bar height="45" color="bg-blue-500" month="MAY" />
//         <Bar height="25" color="bg-orange-500" month="JUN" />
//         <Bar height="40" color="bg-blue-500" month="JUL" />
//         <Bar height="50" color="bg-orange-500" month="AUG" />
//         <Bar height="35" color="bg-blue-500" month="SEP" />
//       </div>
//       <div className="flex justify-between mt-3 text-xs text-gray-500 px-6">
//         <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span>
//         <span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>2020</span>
//       </div>
//     </div>
//   );
// }

function Bar({ height, color, month, highlight = false }) {
  return (
    <div className="relative w-10 group">
      {highlight && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-xs px-2 py-1 rounded">
          26.8%
        </span>
      )}
      <div
        className={`${color} rounded-t w-full transition-all group-hover:opacity-90`}
        style={{ height: `${height}%` }}
      />
      {month && <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">{month}</span>}
    </div>
  );
}

function AreaSection() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-medium mb-4">Lorem ipsum</h3>
          <div className="h-56 bg-linear-to-t from-orange-400/20 via-blue-300/30 to-transparent rounded-lg relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-4/5 bg-linear-to-t from-orange-500/50 to-transparent"></div>
          </div>
        </div>
        <div>
          <h3 className="font-medium mb-4">Calendar / Info</h3>
          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <div key={d} className="font-bold text-gray-400">{d}</div>
            ))}
            {Array.from({ length: 31 }, (_, i) => (
              <div
                key={i}
                className={`py-2 rounded ${i === 2 ? 'bg-orange-100 text-orange-700 font-medium' : ''}`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PerformanceDonut() {
  return (
    <div className="bg-white rounded-xl shadow p-6 text-center">
      <h2 className="text-lg font-semibold mb-5">Performance</h2>
      <div className="relative w-44 h-44 mx-auto">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#f3f4f6" strokeWidth="14" />
          <circle
            cx="50" cy="50" r="38"
            fill="none"
            stroke="#f97316"
            strokeWidth="14"
            strokeDasharray="238.76"
            strokeDashoffset="238.76 * 0.55"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-orange-500">
          45%
        </div>
      </div>
      <p className="text-gray-500 mt-5">Lorem ipsum dolor sit amet</p>
      <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg transition">
        Check Now
      </button>
    </div>
  );
}