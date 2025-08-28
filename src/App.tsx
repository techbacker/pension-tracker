import PensionTracker from './components/PensionTracker/PensionTracker'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-left text-gray-800 mb-8">
          Retirement Planner
        </h1>
        <PensionTracker />
      </div>
    </div>
  )
}

export default App
