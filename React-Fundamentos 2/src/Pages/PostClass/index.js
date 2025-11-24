import React from "react";

export default class PostClass extends React.Component {
  constructor(props){
    super(props);
    const { search } = this.props.location;

    this.queryParams = new URLSearchParams(search);
  }

  handleNavigatePosts = () =>  {
    this.props.history.push('/posts');
  }

 

  render(){
    const { id } = this.props.match.params;

    return (
      <>
        <h1> Post Class :D </h1>
        <h3> ID: {id}</h3>
        <h3> QueryParams: {this.queryParams.get('queryParams')}</h3>
        <button onClick={() => this.props.history.goBack()}> Back</button>
        <button onClick={this.handleNavigatePosts}> Back to posts</button>
      </>
    )
  }
}