import { createRoot } from 'react-dom/client'
import './index.css'
import Router from "../src/Router"
import { Provider } from 'react-redux'
import store from './redux/store'

import "primereact/resources/themes/lara-light-cyan/theme.css";


createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
      <Router />
    </Provider>
)