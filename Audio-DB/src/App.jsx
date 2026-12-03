import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import IemList from './pages/catalogue/IemList.jsx'
import IemDetail from './pages/catalogue/IemDetail.jsx'
import HeadphoneList from './pages/catalogue/HeadphoneList.jsx'
import HeadphoneDetail from './pages/catalogue/HeadphoneDetail.jsx'
import PlayerDetail from './pages/catalogue/PlayerDetail.jsx'
import PlayerList from './pages/catalogue/PlayerList.jsx'
import AdminHome from './pages/admin/AdminHome.jsx'
import NewListing from './pages/market/NewListing.jsx'
import ListingList from './pages/market/ListingList.jsx'
import ListingDetail from './pages/market/ListingDetail.jsx'
import Conversation from './pages/messages/Conversation.jsx'
import Inbox from './pages/messages/Inbox.jsx'
import MyProfile from './pages/profile/MyProfile.jsx'
import UserProfile from './pages/profile/UserProfile.jsx'
import TradeDetail from './pages/trades/TradeDetail.jsx'
import TradeList from './pages/trades/TradeList.jsx'
import RequireAuth from './auth/RequireAuth.jsx'


function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        <Route element={<RequireAuth />}>
          <Route path="profile/me" element={<MyProfile />} />
          <Route path="market/new" element={<NewListing />} />
          <Route path="messages" element={<Inbox />} />
          <Route path="messages/:id" element={<Conversation />} />
          <Route path="trades" element={<TradeList />} />
          <Route path="trades/:id" element={<TradeDetail />} />
          <Route path="admin" element={<AdminHome />} />
        </Route>

        <Route path="iems" element={<IemList />} />
        <Route path="iems/:id" element={<IemDetail />} />

        <Route path='headphones' element={<HeadphoneList/>}/>
        <Route path='headphones/:id' element={<HeadphoneDetail/>}/>

        <Route path='players' element={<PlayerList/>}/>  
        <Route path='players/:id' element={<PlayerDetail/>}/>

        <Route path='market' element={<ListingList/>}/>
        <Route path='market/:id' element={<ListingDetail/>}/>

        <Route path='users/:userId' element={<UserProfile/>}/>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
