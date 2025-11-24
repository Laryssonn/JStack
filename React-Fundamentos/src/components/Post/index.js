import React from "react";
import PropTypes from "prop-types";
import PostHeader from "./PostHeader";
import { Container, Subtitle, Rate} from "./styles.js";

console.log(Subtitle);

//Props (Properties)
export default function Post({post, onRemove}){
  return (
    <Container removed={post.removed}>
      <PostHeader 
        post={post}
        onRemove={onRemove}
      />
      <Subtitle> {post.subtitle}</Subtitle>
      <Rate>  Media: {post.likes /2} </Rate> 
    </Container>
  );
}

Post.propTypes = {
  onRemove: PropTypes.func.isRequired,
  post: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    likes: PropTypes.number.isRequired,
    read: PropTypes.bool.isRequired,
    removed: PropTypes.bool.isRequired,
  }).isRequired,
};