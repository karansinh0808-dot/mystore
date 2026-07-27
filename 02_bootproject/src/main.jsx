import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Heropage from './Heropage.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Count from './Count.jsx';
import Text from './Text.jsx';
import Student from './Student.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Heropage/> */}
    <Count/>
    <Text/>
    <Student/>
  </StrictMode>,
)
