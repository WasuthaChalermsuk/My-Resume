import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { store } from './app/store' // <-- 1. นำเข้า store ของเรา
import { Provider } from 'react-redux' // <-- 2. นำเข้า Provider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <-- 3. หุ้ม <App /> ด้วย <Provider> และส่ง store เข้าไป */}
    <Provider store={store}> 
      <App />
    </Provider>
  </React.StrictMode>,
)