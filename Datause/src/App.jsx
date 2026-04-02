import React from 'react'
import data from './component/dummy';
import Child from './component/child';

const App = () => {
  return (
    <div>
      <div style={{
  display: "flex",
  flexWrap: "wrap",   // allows next line if space ends
  // gap: "10px",
  justifyContent: "center"
}}>
         {data.products.map((item) => (
        <Child key={item.id} product={item} />
      ))}
      </div>
    </div>
  )
}

export default App
