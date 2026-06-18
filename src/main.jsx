import React from 'react'
import ReactDOM from 'react-dom/client'

import {Provider} from 'react-redux'
import {configureStore, combineReducers} from '@reduxjs/toolkit'
import destinationReducer from './reducers/destinationReducers'
import categoryReducer from './reducers/categoryReducer'
import App from './App'

const rootReducer = combineReducers({
  destinationState: destinationReducer,
  categoryState: categoryReducer,
})

const store = configureStore({
  reducer: rootReducer,
})

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)
