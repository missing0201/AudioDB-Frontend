import { Outlet } from "react-router";
import NavBar from './NavBar'

export default function Layout(){
    return(
        <>
        <NavBar />
        <main className="max-w-6xl mx-auto p-6">
            <Outlet />
        </main>
        </>
    )
}
