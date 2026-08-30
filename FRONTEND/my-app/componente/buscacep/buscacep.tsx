"use client";

import { useRef, useState } from "react";
import style from "./style.module.css";
import Showenderec from "@/componente/showenderec/showenede";




function Buscacep() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [cep_state, setCep_state] = useState("");
  const [cep_value, setCep_value] = useState("");

 //----------------------------------------------------------------- 
  function submite(event: React.SubmitEvent<HTMLFormElement>)
  {
    event.preventDefault();
    let cep = inputRef.current?.value;
    
    if (cep) 
    {
      setCep_state(cep);
    }

  }

//-----------------------------------------------------------------
  function handleCep(event: React.ChangeEvent<HTMLInputElement>) 
  {
  let valor = event.target.value.replace(/\D/g, "");

  if (valor.length > 5)
  {
    valor = `${valor.slice(0, 5)}-${valor.slice(5, 8)}`;
  }

  setCep_value(valor);

}
//-----------------------------------------------------------------


  return (
    <>
      <div className={style.container}>
        <h1>Buscar CEP</h1>

        <p className={style.description}>
          Digite o CEP para consultar o endereço.
        </p>

        <form className={style.form} onSubmit={submite}>
          <label htmlFor="cep">CEP</label>

          <div className={style.inputGroup}>
            <input   ref={inputRef}  id="cep"   type="text"  placeholder="00000-000"  maxLength={9} onChange={handleCep} value={cep_value} />
            <button type="submit">    Buscar  </button>
          </div>
        </form>
      </div>

      <Showenderec  cep={cep_state}  />
       
    </>
  );
}

export default Buscacep;
