//create a card component using react and tailwind css also add image
const Card = (props) => {
    console.log(props.user);
    
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-bold mb-2">{props.user}</h2>
      <p className="text-gray-700 mb-2">Age: {props.age}</p>
      
      <img

        src="https://images.unsplash.com/photo-1791395533950-7e07f40cb224?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D"
        alt="Card Image"
        className="mb-4 rounded"
      />
      <p className="text-gray-700">Card content goes here.</p>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Click me
      </button>
    </div>
  );
}

export default Card