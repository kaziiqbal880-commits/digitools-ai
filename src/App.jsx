
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './components/Banner/Banner'
import Model from './components/Model/Model'
import NavBar from './components/NavBar/NavBar'
import Cart from './components/cart/Cart'
import Footer from './components/Footer/Footer'

function App() {
  const [selected, setSelected] = useState('model')
  const [carts, setCarts] = useState([])
  // console.log(carts)


  const fetchPromise = fetch(`${import.meta.env.BASE_URL}data.json`)
    .then(res => res.json())
  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box my-10 justify-center items-center bg-transparent">
        <input onClick={() => setSelected('model')} type="radio" name="my_tabs_1" className={`tab font-bold w-40 rounded-full ${selected == 'model' ? "bg-amber-600" : ""}`}
          aria-label='Model'
          defaultChecked />

        <input onClick={() => setSelected("cart")} type="radio" name="my_tabs_1" className={`tab font-bold w-40 rounded-full ${selected == 'cart' ? "bg-amber-600" : ""}`}
          aria-label={`Cart(${carts.length}) `} />
      </div>

      {selected == 'model' && <Suspense fallback={"Loading...."}>
        <Model fetchPromise={fetchPromise} carts={carts} setCarts={setCarts} ></Model>
      </Suspense>}
      {selected == 'cart' && <Cart carts={carts} setCarts={setCarts}></Cart>}

      <Footer></Footer>

    </>
  )
}

export default App
