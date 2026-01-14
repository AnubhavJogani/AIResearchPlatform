import React, { useState } from 'react'

const MainPage = ({ startResearch }) => {

    const [input, setInput] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        startResearch(input);
    }

    return (
        <div className="flex-1 min-w-screen flex items-center justify-center flex-col bg-gray-800 p-3">
            <h1 className="text-4xl font-bold text-blue-600">Deep Research, Automated.</h1>
            <h3 className="text-lg text-white mt-4">Our autonomous agent network finds, synthesizes, and reports on complex topics in minutes — not hours.</h3>
            <form className='flex flex-col lg:flex-row gap-4 items-center mt-6' onSubmit={handleSubmit}>
                <input className="p-4 rounded-lg w-full lg:w-200 bg-amber-50 focus:outline-none" 
                    type="text" 
                    placeholder='e.g., The impact of 2026 AI regulations on European startups'
                    value={input}
                    onChange={(e) => setInput(e.target.value)} />
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-lg active:scale-95"
                >
                    Launch Agents
                </button>
            </form>
            <p className="mt-4 text-sm text-slate-400 font-medium italic">Powered by GPT-4o-mini & AWS Step Functions</p>
        </div>
    )
}

export default MainPage