import { use, useEffect, useState } from 'react'
import './App.css'

function App() {
  
  //link na REST-API
  const API_URL = 'https://www.johanovsti.eu/RestAPI/api.php/filmy';
  //pole pro nacteni vsech dat
  const [data, setData] = useState([]);

  //budeme potrebovat pole unikatnich zanru

  const [zanry, setZanry] = useState([]);

  //potrebujeme useeffect ktery zavola data z API a ulozi je do pole data
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        //vytahnu si do pole unikatni zanry

        //nakrmit zanry unikatnimi hodnotami
        const zanryUnikat = [...new Set(data.map((film) => film.zanr))];
        setZanry(zanryUnikat);
        //co to dela?
        //1. projde cele data pole a z kazdeho objektu vezme hodnotu zanr
        //2. vytvori z toho nove pole
        //3. new Set odstrani duplicitni hodnoty
        //4. [...new Set(...)] prevede Set zpatky na pole
        //5. ulozi to do stavu (state) zanry
      })
        .catch((error) => console.error('Error fetching data: ', error));
    }, []);

    //vytahne vyfiltrovana data ze vsech 
    const vyfiltrovanaData = () => {
      return data.filter((film) => {
       //filtrovani podle nazvu
       const nazevMatch = film.nazev.toLowerCase().includes(nazev.toLowerCase());
        //filtrovani podle zanru
        let maZadanyZanr = true;
        if(zanr !== '') {
          maZadanyZanr = (film.zanr === zanr);
        }

        //vysledek musi odpovidat obema filtrum naraz
        return nazevMatch && maZadanyZanr;
      });
    };


  //kvuli filtrovani
  //v nazvech filtrujeme pres text. pole
  const [nazev, setNazev] = useState('');
  //v zanrech filtrujeme pres select
  const [zanr, setZanr] = useState('');
  return (
    <>
      <div>
        <h1>Filtr filmu</h1>
      </div>
    </>
  )
}

export default App
