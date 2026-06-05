import {useState} from 'react'
import { supabase } from "./supabase";
function App() {
  const [formData,setFormData] = useState({
    name:'',
    email:'',
    phone:'',
    password:''
  })
  const handleChange = (e) =>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value,
    })
  }
  const handleSubmit = async (e)=>{
    e.preventDefault();
    const {data,error} = await supabase
    .from('users')
    .insert([{
      name:formData.name,
      email:formData.email,
      phone:formData.phone,
      password:formData.password,
    }])
    if(error){
      console.log(error);
      alert('error saving data')
    }else{
      console.log(data);
      alert('data saved successfully')
      setFormData({
        name:'',
        email:'',
        phone:'',
        password:'',
      })
    }
  }
  return (
    <div>
      <h1>user registration</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
          type='text'
          placeholder='name'
          name='name'
          value={formData.name}
          onChange={handleChange}
          />
        </div>
        <div>
          <input
          type='email'
          placeholder='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          />
        </div>
        <div>
          <input
          type='text'
          placeholder='phone'
          name='phone'
          value={formData.phone}
          onChange={handleChange}
          />
        </div>
        <div>
          <input
          type='password'
          placeholder='password'
          name='password'
          value={formData.password}
          onChange={handleChange}
          />
        </div>
        <button type='submit'>register</button>
      </form>
    </div>
  )
}
export default App