import { Navigate, useLocation } from "react-router"
import okSvg from "../assets/ok.svg"

export function Confirm() {
  const location = useLocation()

  if (!location.state?.fromSubmit) {
    return <Navigate to="/" />
  }
  return (
    <div className="bg-gray-500 lg:w-[512px] rounded-xl flex flex-col items-center p-10 gap-6">
      <h1 className="text-2xl font-bold text-center text-green-100">Confirmação</h1>

      <img src={okSvg} alt="Ícone de OK" className="w-28" />

      <p className="text-sm text-gray-200 text-center">
        Sua solicitação de reembolso foi enviada com sucesso!
        Em breve, nossa equipe irá analisar os dados e entrar em contato para informar
        sobre o status do seu pedido.
      </p>

      <a href="/"
        className="w-full p-3 text-center bg-green-100 ronded-lg text-white
        hover:bg-green-200 transition ease-linear"
      >Nova solicitação</a>
    </div>
  )
}