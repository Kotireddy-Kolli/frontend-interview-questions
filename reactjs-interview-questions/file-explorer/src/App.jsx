import { useState } from 'react'
import explorer from './data/folderData'
import './App.css'
import { FileExplorer } from './components/fileexplorer';

function App() {
  console.log(explorer)
  const [explorerData, setExplorerData] = useState(explorer);

  return (
    <>
      <FileExplorer explorer={explorerData}/>
    </>
  )
}

export default App
