import React, { Component } from 'react'
import ListItem from './ListItem'

export default class List extends Component {
    // handleclickMethod(event: React.MouseEvent){
    //     console.log("Phương thúc click của lớp");
        
    // }

  render() {
    function handleClick(event:React.MouseEvent){ //Viết hàm bên trong render thì gọi hàm không cần this và ngược lại
        console.log(event);
        
    }
    return (
      <>
        <h1 onClick={handleClick}>Demo Props</h1>
        <ul>
            <ListItem content="prop được truyền từ cha" id={5}>
                <h3>Nội dung bên trong</h3>
            </ListItem>
        </ul>
      </>
    )
  }
}
