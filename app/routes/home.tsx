import type { Route } from "./+types/home";
import { useState } from 'react';

// vite -> rollup -> typescript/JSX -> js -> intepretador

export default function Home() {

  const [people, setPeople] = useState([
    {
      id: 0,
      name: 'Creola Katherine Johnson',
      profession: 'mathematician',
    }, {
      id: 1,
      name: 'Mario José Molina-Pasquel Henríquez',
      profession: 'chemist',
    }, {
      id: 2,
      name: 'Mohammad Abdus Salam',
      profession: 'physicist',
    }, {
      id: 3,
      name: 'Percy Lavon Julian',
      profession: 'chemist',  
    }, {
      id: 4,
      name: 'Subrahmanyan Chandrasekhar',
      profession: 'astrophysicist',
    }
  ]);

  // const chemists = people.filter(person => person.profession === 'chemist');

  // const listItems = ;

  // const listItems2 = chemists.map(person => <li key={person.id}>{person.name} - {person.profession}</li>);

  const removeListItem = (id: number) => {
    setPeople(people.filter(person => person.id !== id));
  }
  const reorderListUp = (id: number) => {
    const index = people.findIndex(person => person.id === id);
    if (index > 0) {
      const newPeople = [...people];
      const temp = newPeople[index - 1];
      newPeople[index - 1] = newPeople[index];
      newPeople[index] = temp;

      // const items = people.splice(index - 1, 2);
      // people.splice(index - 1, 0, items[1], items[0]);

      setPeople(newPeople);
    }
  }
  const reorderListDown = (id: number) => {
    const index = people.findIndex(person => person.id === id);
    if (index < people.length - 1) {
      const newPeople = [...people];
      const temp = newPeople[index + 1];
      newPeople[index + 1] = newPeople[index];
      newPeople[index] = temp;
      setPeople(newPeople);
    }
  }
  return (
    <div>
      <form id="formulario-padrao">
        <label htmlFor="nome">Nome:</label>
        <input type="text" id="nome" name="nome" />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" />

        <button type="submit">Enviar</button>
      </form>
      <ul>
        {people.map(person => (
          <li key={person.id}>
            {person.name} - {person.profession}
            <button onClick={() => removeListItem(person.id)}>Remove</button>
            <button onClick={() => reorderListUp(person.id)}>Up</button>
            <button onClick={() => reorderListDown(person.id)}>Down</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
