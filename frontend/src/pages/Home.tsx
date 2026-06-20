import {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

interface Item {
      name : string;
      price: number;
}
function Home() {

  const [loggedInUser] = useState<string | null>(() => {
  return localStorage.getItem('loggedInUser');
});
  const [products, setProducts] = useState<Item[]>([]);
  const navigate = useNavigate();

  // useEffect(()=>{
  //    const value = localStorage.getItem('loggedInUser');
  //    console.log(value);
  //    setLoggedInUser(value);
  // }, [])

  const handleLogout = ()=>{

      localStorage.removeItem('token');
      localStorage.removeItem('loggedInUser')
      handleSuccess('User Loggedout');
      setTimeout(()=>{
        navigate('/login');
      }, 1000)
  }

  useEffect(() => {
  const fetchData = async () => {
    try {
      const url = "http://localhost:8080/products";
      const response = await fetch(url, {
        headers: {
          Authorization: localStorage.getItem('token') || ''
        }
      });
      const result = await response.json();
      setProducts(result);
    } catch (err) {
      handleError(err);
    }
  };

  fetchData();
}, []);
  // const fetchProducts = async ()=>{

  //       try {
  //         const url = "http://localhost:8080/products";
  //         const headers = {
  //              headers: {
  //                   'Authorization' : localStorage.getItem('token'),
  //              }
  //         }
  //         const response = await fetch(url, headers);
  //         const result = await response.json();
  //         console.log(result);
  //         setProducts(result);
  //       } catch (err) {
  //         handleError(err);
  //       }
  // } 

  // useEffect(()=>{
  //    fetchProducts();
  // }, []);

  return (
     <div>
         <h1>Home</h1>
        <h1>{loggedInUser}</h1>
        <button onClick={handleLogout}>Logout</button>
        <div>
           {
                products.map((item, idx)=>(

                   <ul key={idx}>
                    <span >{item.name} : {item.price}</span>
                   </ul>
                ))
           }
        </div>
        <ToastContainer />
     </div>
  )
}

export default Home