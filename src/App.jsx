// apps/web/src/App.jsx
import React, { useState } from 'react';
import MainPage from './components/MainPage';
import AgentBoard from './components/AgentBoard';

function App() {
  const [researchTopic, setResearchTopic] = useState(null);

  const startResearch = (topic) => {
    setResearchTopic(topic);
    console.log("Starting research for:", topic);
  };

  return (
    <div className="min-h-screen flex flex-col bg-amber-50 font-sans antialiased">
      <nav className="p-6 flex-none">
        <div className="text-2xl font-bold text-blue-600">Research.AI</div>
      </nav>

      <main className="flex-1 flex flex-col">
        {!researchTopic ? (
          <MainPage startResearch={startResearch} />
        ) : (
          <AgentBoard topic={researchTopic} onReset={() => setResearchTopic(null)} />
        )}
      </main>
    </div>
  );
}

export default App;
