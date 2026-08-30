import { useContext, useEffect, useState } from 'react';
import style from './style.module.css'


import dynamic from "next/dynamic";


const Mapa = dynamic(
  () => import("@/componente/mapa/map"),
  {
    ssr: false,
    loading: () => (
      <p>Carregando mapa...</p>
    ),
  }
);

interface ShowEnderecoProps {
  cep :string;

}


function Showenderec({cep}:ShowEnderecoProps)
{

  const cep_api = cep.replace("-", "");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [uf, setUf] = useState("");
  const [regiao, seRegiao] = useState("");

  const [complemento, seComplemento] = useState("");
  const [ddd, setDdd] = useState("");

  async function buscarCep() 
 {
  try {
    
    if(cep_api)
    {
      const resposta = await fetch(`http://rodrigocsjs.sytes.net:8080/consulta?cep=${cep_api}`, { method: "GET"});

      const dado = await resposta.json();
      setLogradouro(dado.logradouro);
      setBairro(dado.bairro);
      setCidade(dado.localidade);
      setEstado(dado.estado);
      setUf(dado.uf);
      seRegiao(dado.regiao);

      if(dado.complemento == "")
      {
        seComplemento("***********************");
      }
      else
          {
              seComplemento(dado.complemento);
          }
      
      setDdd(dado.ddd);
    }
  } 
  catch (error) 
  {
    console.error("ERRO:", error);
  }
}

  

 useEffect(() => {

  buscarCep();

 },[cep]) ;

 const endereco =    `${logradouro} , ${bairro} , ${cidade} , ${estado}`;


return (
    <> 
       <div className={style.container}>

        <div className={style.cep}>CEP {cep}</div>
        <div className={style.linha}>
              <div className={style.logradouro}>Logradouro: </div> <div>{logradouro}</div>
        </div>

        <div className={style.linha}>
              <div className={style.bairro}>Bairro: </div> <div>{bairro}</div>
        </div>

         <div className={style.linha}>
              <div className={style.bairro}>Cidade: </div> <div>{cidade}</div>
        </div>

        <div className={style.linha}>
              <div className={style.bairro}>Estado: </div> <div>{estado}</div> <div className={style.uf}>UF: </div> <div>{uf}</div>
        </div>

        <div className={style.linha}>
              <div className={style.bairro}>Região: </div> <div>{regiao}</div> 
        </div>

        <div className={style.linha}>
              <div className={style.bairro}>Complem.: </div> <div>{complemento}</div> <div className={style.ddd}>DDD: </div> <div>{ddd}</div> 
        </div>

             <Mapa endereco={endereco} /> 
      </div>  
     
     
 
    </>
    
  );

}

export default Showenderec;