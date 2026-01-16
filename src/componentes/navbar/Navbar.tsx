import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

function Navbar() {

    const navegate = useNavigate()
    const {handleLogout} = useContext(AuthContext)

    function sair(){
        handleLogout()
        navegate('/')
    }

    return(
        <>
        <div className="w-full flex justify-center py-4 bg-indigo-900 text-white font-bold">
            <div className="container flex justify-between text-lg mx-8">
                <Link to="/home" className="text-2xl font-bold">Blog Pessoal</Link>
                <div className="flex gap-4 ">
                    Postagens 
                    Temas
                    Cadastrar tema
                    Perfil
                    <Link to="" onClick={sair} className="hover:underline">Sair</Link>
                    
                </div>
            </div>
        </div>
        </>

    )
}
export default Navbar;