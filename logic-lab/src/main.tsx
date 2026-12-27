import { createRoot } from 'react-dom/client'
import { App } from './App'
import { initStorage } from './core/storage'
import 'katex/dist/katex.min.css'
import './styles.css'
import './reader.css'
import './tools.css'
import './mobile.css'

void initStorage().then(() => createRoot(document.getElementById('root')!).render(<App />))
