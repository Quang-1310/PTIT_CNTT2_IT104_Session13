import React, { Component } from 'react'

interface User{
    id: number;
    name: string;
    age: number;
}

interface StateType{
    users: User[]
}

export default class Exercises03 extends Component<object, StateType> {
    constructor(props:object){
        super(props);
        this.state = {
            users: [
                {id:1, name:"Quang", age: 18},
                {id:2, name:"Hưng", age: 19},
                {id:3, name:"Thanh", age: 20},
            ],
        }
    }
  render() {
    const {users} = this.state;
    return (
      <>
        <table border={1} style={{width:"20%", borderCollapse:"collapse", textAlign:"center"}}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {users.map((infor)=>                    
                    <tr>
                        <td>{infor.id}</td>
                        <td>{infor.name}</td>
                        <td>{infor.age}</td>
                    </tr> ) 
 
                }
            </tbody>
        </table>
      </>
    )
  }
}
