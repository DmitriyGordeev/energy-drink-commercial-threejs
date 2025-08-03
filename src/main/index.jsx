import React from 'react';
import {Provider} from 'react-redux';
import {createRoot} from 'react-dom/client';

import Store from './store';
import App from "./App";
import './index.css'

const root_element = document.getElementById('app');
const root = createRoot(root_element);
root.render(
    <Provider store={Store}>
        <div>
            <App/>
        </div>
    </Provider>,
);