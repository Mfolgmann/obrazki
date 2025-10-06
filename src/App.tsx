import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import * as React from "react";
import {useState} from "react";

const listaZdjec = [
    {id: 0, alt: "Mak", filename: "obraz1.jpg", category:1, downloads: 35},
    {id: 1, alt:"Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43},
    {id: 2, alt:"Dalmatyńczyk", filename: "obraz3.jpg", category:2, downloads: 2},
    {id: 3, alt:"Świnka morska", filename: "obraz4.jpg", category:2, downloads: 53},
    {id: 4, alt:"Rotwailer", filename: "obraz5.jpg", category:2, downloads: 43},
    {id: 5, alt:"Audi", filename: "obraz6.jpg", category:3, downloads: 11},
    {id: 6, alt:"kotki", filename: "obraz7.jpg", category:2, downloads: 22},
    {id: 7, alt:"Róża", filename: "obraz8.jpg", category:1, downloads: 33},
    {id: 8, alt:"Świnka morska", filename: "obraz9.jpg", category:2, downloads: 123},
    {id: 9, alt:"Foksterier", filename: "obraz10.jpg", category:2, downloads: 22},
    {id: 10, alt:"Szczeniak", filename: "obraz11.jpg", category:2, downloads: 12},
    {id: 11, alt:"Garbus", filename: "obraz12.jpg", category:3, downloads: 321}
]

function App() {
        const [pobrania, setPobrania] = useState(0);

        const [kwiaty, setKwiaty] = useState(true);

        const [zwierzeta, setZwierzeta] = useState(true);

        const [samochody, setSamochody] = useState(true);



  return (
      <>
          <h2>Kategora zdjec</h2>
          {
              kwiaty && <h1>Kwiaty</h1>
          }
          {
              zwierzeta && <h1>Zwierzeta</h1>
          }
          {
              samochody && <h1>Samochody</h1>
          }


          <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" id="kwaiaty"
                     checked={kwiaty} onClick={()=> {
                  setKwiaty(!kwiaty);
                  console.log(kwiaty);
              }
              }



              />
              <label className="form-check-label" htmlFor="kwaiaty">kwaiaty</label>
          </div>

          <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" id="zwierzeta"
                     checked={zwierzeta} onClick={()=> {setZwierzeta(!zwierzeta);}}


              />
              <label className="form-check-label" htmlFor="zwierzeta">zwierzeta</label>
          </div>


          <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" id="samochody"
                     checked={samochody} onClick={()=> {setSamochody(!samochody);}}



              />
              <label className="form-check-label" htmlFor="samochody">samochody</label>
          </div>

          {
              listaZdjec.map(elem => (
                    <div>
                        <img src={`src/assets/${elem.filename}`} alt={elem.alt} />
                        <p>pobran {elem.downloads}</p>
                        <button type="button" className="btn btn-success"
                           onClick={() =>{
                            elem.downloads++;
                            console.log(elem.downloads);
                            setPobrania(elem.downloads);
                           }}

                        >Pobierz</button>

                    </div>
              ))
          }


          <button type="button" className="btn btn-success">Pobierz</button>
      </>
  )
}

export default App
