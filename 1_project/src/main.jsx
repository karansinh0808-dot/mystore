import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Heropage from './Heropage'
import Onlinesection from './Onlinesection'
import Expertsection from './Expertsection'
import Supportesection from './Supportesection'
import Studentsection from './Studentsection'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Heropage/>
    <Onlinesection/>
    <Expertsection/>
    <Supportesection/>
    <Studentsection/>
  </StrictMode>,
)
