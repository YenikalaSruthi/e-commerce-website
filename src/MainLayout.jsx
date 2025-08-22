import { Header } from './Components/Header'
import { AppRouting } from './Routing/AppRouting'
import { Footer } from './Components/Footer'
import { useLocation } from 'react-router-dom'

export const MainLayout=()=>{
  let location = useLocation()
  let hideLayout = ['/']
  let showLayout = hideLayout.includes(location.pathname.toLowerCase())
  return (
    <>
     <div className="container-fluid">
      <Header/>
      <AppRouting/>
      <Footer/>
     </div>
    </>
  )
}
