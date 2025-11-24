import React, { useMemo } from "react";
import { useParams, useLocation } from "react-router-dom";

export default function Post(){
  const { id } = useParams();
  const { search } = useLocation();
  const queryParams = useMemo(() => new URLSearchParams(search), [search]);
  
  console.log(search)
  console.log(queryParams.get('queryParams'));
  
  return(
      <>
        <div> <h1> Post page ID:{id}</h1> </div>
      </>
    )
}