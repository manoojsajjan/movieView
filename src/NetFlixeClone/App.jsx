import React from 'react'
import Register from './Register/Register'
import {Route,Router,Switch,BrowserRouter} from 'react-router-dom'
import Login from './Login/Login'
import Home from './Home/Home'
import HomePage from './HomePage/HomePage'
import Profile from './Profile/Profile'
import View from './MovieView/View'
import Search from './Searching/Search'
import { MoviesListExplore } from './MoviesListExplorer/MoviesListExplore'
export default function App() {

  return (
    <div>
       <BrowserRouter>
       <Switch>
        <Route path="/" exact component={Home}/>
        <Route path="/register"  exact component={Register}/>
        <Route path="/login"  exact component={Login}/>
        <Route path="/homePage/:id" exact component={HomePage}/>
        <Route path="/homePage/:id/Explore" exact component={MoviesListExplore}/>
        <Route path="/homePage/:id/profile" exact component={Profile}/>
        <Route path="/homePage/:id/search" exact component={Search}/>
        <Route path="/homePage/:id/:vid" exact component={View}/>
       </Switch>
       </BrowserRouter>
    </div>
  )
}
