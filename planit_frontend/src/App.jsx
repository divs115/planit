import {useState} from 'react';
import logo from './assets/logo.png';

function App() {
  const [activeTab, setActiveTab] = useState(null);
  const tabs = ['All Boards', 'Calendar', 'Settings'];

  return (
    <div className="min-h-screen bg-[#B1D3F1] p-8">
      <header className="flex items-center justify-between w-full px-12">
        <img 
          src={logo} 
          alt="Planit Logo" 
          className="h-35 w-auto object-contain" 
        />

        <div className="flex gap-15">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ 
                backgroundColor: activeTab === tab ? '#46B1E1' : '#83CBEB',
                borderColor: '#747474'
              }}
              className="px-20 py-3 rounded-t-lg font-semibold shadow-sm border-t-2 transition-colors duration-200"
            >
              {tab}
            </button>
          ))}
        </div>

        <div>
          <button className="bg-[#F7BEA4] hover:bg-[#F5A987] px-12 py-2 rounded-lg font-bold shadow-md border-2 border-[#747474] transition-colors duration-200">
            New Board
          </button>
        </div>
        </header>
        
    </div>
  );
}

export default App;