import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Cadastro from './pages/cadastro/Cadastro'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import ListaTemas from './componentes/tema/listatemas/ListaTema'
import FormTema from './componentes/tema/formtema/FormTema'
import DeletarTema from './componentes/tema/deletartema/DeletarTema'
import ListaPostagens from './componentes/postagem/listapostagens/ListaPostagens'
import FormPostagem from './componentes/postagem/formpostagem/FormPostagem'
import DeletarPostagem from './componentes/postagem/deletarpostagem/DeletarPostagem'
import Footer from './componentes/footer/Footer'
import Navbar from './componentes/navbar/Navbar'
import Perfil from './pages/perfil/Perfil'
import { ToastContainer } from 'react-toastify'

function App() {
	return (
		<>
			<AuthProvider>
				<ToastContainer/>
				<BrowserRouter>
					<Navbar />
					<div className="min-h-[80vh]">
						<Routes>
							<Route path="/" element={<Login />} />
							<Route path="/home" element={<Home />} />
							<Route path="/cadastro"	element={<Cadastro />}/>
							<Route path="/temas" element={<ListaTemas />} />
							<Route path="/cadastrartema" element={<FormTema />} />
							<Route path="/editartema/:id" element={<FormTema />} />
							<Route path="/deletartema/:id" element={<DeletarTema />} />
							<Route path="/postagens" element={<ListaPostagens />} />
							<Route path="/cadastrarpostagem" element={<FormPostagem />} />
							<Route path="/editarpostagem/:id" element={<FormPostagem />} />
							<Route path="/deletarpostagem/:id" element={<DeletarPostagem />} />
							<Route path="/perfil" element={<Perfil/>}/>
						</Routes>
					</div>
					<Footer />
				</BrowserRouter>
			</AuthProvider>
		</>
	)
}

export default App