import React from 'react'
import Pick from './components/pick'
import Trainnav from './trainnav'
import AddTodo from './redux/containers/AddTodo';
import VisibleTodoList from './redux/containers/VisibleTodoList';
import Footer from './redux/components1/Footer';

function train() {
    return (
        <div>
        <br/>
        <br/>
        <br/>
        <Pick/>
         <br></br>
        <br/>
        <br/>
        <Trainnav/>
    
        <br/>
        <AddTodo/>
        
    <VisibleTodoList />
    <br></br>
    <Footer />
        </div>
    )
}

export default train
