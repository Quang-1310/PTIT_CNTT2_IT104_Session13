import React, { Component } from 'react'

interface PropsTypes{
    content: string;
    isDone: boolean;
}

export default class TodoItem extends Component<PropsTypes> {
  render() {
    return (
    <div className="todo-item">
        <input type="checkbox" className="todo-checkbox" />
        <span className="todo-text">{this.props.content}</span>
        <div className="todo-actions">
          <button className="delete-btn">🗑️ Xóa</button>
        </div>
    </div>
    )
  }
}
