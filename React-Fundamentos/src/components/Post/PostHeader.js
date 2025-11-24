import React from "react";
import PropTypes from "prop-types";
import Button from "../Button";

function PostHeader({post, onRemove}){
  return(
    <>
      <strong>
      {
        post.read ? <s>{post.title}</s> : post.title
      }
      </strong>
      <Button onClick={() => onRemove(post.id)}>
        Remover
      </Button>
    </>
  )
}

export default PostHeader;

PostHeader.propTypes = {
  onRemove: PropTypes.func.isRequired,
  post: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    read: PropTypes.bool.isRequired
  }).isRequired,
};