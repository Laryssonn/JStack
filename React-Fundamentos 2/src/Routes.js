import React from "react";
import { Route, Switch, useLocation } from "react-router-dom";
import { useTransition, animated } from "react-spring";
import Home from "./Pages/Home";
import { Posts } from "./Pages/Posts";
import NotFound from "./Pages/NotFound";
import Post from "./Pages/Post";
import PostClass from "./Pages/PostClass";



export default function Routes(){
  const location = useLocation();
  const trasition = useTransition(location,{
    from:{opacity: 0},
    enter: {opacity: 1},
    leave: {opacity: 0},
    exitBeforeEnter: true,
  });

  return trasition((props, item) => (
    <animated.div style={props}>
      <Switch location={item}>
        <Route path="/posts/:id" component={Post} />
        <Route path="/postsClass/:id" component={PostClass} />
        <Route exact path="/posts" component={Posts} />
        <Route exact path="/" component={Home} />
        <Route  path="*" component={NotFound} />
      </Switch>
    </animated.div>
  ));
}