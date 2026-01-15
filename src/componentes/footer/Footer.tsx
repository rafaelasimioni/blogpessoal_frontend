import { GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

function Footer() {
    let data = new Date().getFullYear();
  return (
   <>
   <div className="flex justify-center bg-indigo-900 text-white">
    <div className="container flex flex-col items-center py-4">
        <p className="text-xl font-bold">
            Blog Pessoal Generation | Copyright: {data}
        </p>
        <p className="text-lg">Acesse nossas redes sociais</p>
        <div className="flex gap-2 py-2">
            <a href="https://www.linkedin.com/in/rafaela-simioni-de-%C3%A1vila-a26a75277/" target="_blank"><LinkedinLogoIcon size={48} weight="bold" className="hover:text-gray-300"/></a>
            <a href=""><InstagramLogoIcon size={48} weight="bold" className="hover:text-gray-300"/></a>
            <a href="https://github.com/rafaelasimioni" target="_blank"><GithubLogoIcon size={48} weight="bold" className="hover:text-gray-300"/>
</a>
            
        </div>
    </div>
   </div>
   </>
  );
}
export default Footer;