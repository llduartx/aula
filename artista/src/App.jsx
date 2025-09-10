import { useState } from 'react'
import './App.css'
import {useForm} from "react-hook-form"

function App() {
  const { register, handleSubmit, reset, setFocus } = useForm()

   const Artistas = [
     {
      nome:'Tom Hollando',
      personagem: 'Homem Aranha',
      idade: '29',
      casado: 'não',
     },
     {
      nome: 'Paul Walker',
      personagem: 'Brian ',
      idade: '40',
      casado: 'não',
     },
     {
       nome: 'Al Pacino',
       personagem: 'Tony Montana',
       idade: '85',
       casado: 'não',
     },
     {
      nome: 'Robert Downey Jr.',
      personagem: 'Homem de Ferro',
      idade: '60',
      casado: 'sim',
    },
    
   ]
  
  function verificarArtista(data){
    const nome = data.nome;
    const personagem = data.personagem;
    const idade = Number(data.idade);
    const casado = data.casado;
  }

  function limparForm() {
    setFocus("nome")
    reset({
      nome: "",
      personagem: "",
      idade: null,
      casado: null,
    })
  }





  return (
    <>
      <div>
        <h2>Quem é o Artista?</h2>
      </div>
      <hr />

      <form>

      <p>
        <label htmlFor="nome">Nome do Artista:</label>
        <input type="text" id='nome' required {...register('nome')}/>
      </p>

      <p>
        <label htmlFor="personagem">Qual personagem ele interpreta?</label>
        <input type="text" id='cidade' required {...register('personagem')}/>
      </p>

      <p>
        <label htmlFor="idade">Quantos anos ele tem?</label>
        <input type="number" id='idade' required {...register('idade')}/>
      </p>

      <p>
        <label htmlFor="casado">Esse artista é casado?</label>
        <input type="radio" id='casado' value= 'sim' required {...register('casado')}/>sim
        <input type="radio" value= 'não' required {...register('casado')}/>não
      </p>

      <input type="submit" value="Verificar Artista" className='btn' />
      <input type="reset" value="Limpar Dados" className='btn reset' />

      </form>
    </>
  )
}

export default App
