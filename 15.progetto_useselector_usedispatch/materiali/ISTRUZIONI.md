# CineShelf - stadio 9: la watchlist con useSelector e useDispatch

La watchlist diventa reale: un bottone sulle card e nel dettaglio salva o
rimuove il film, la pagina `/watchlist` mostra i film salvati e la navbar
tiene il conteggio.

## Prima di avviare

Serve il file `.env` con la tua chiave OMDb (vedi `.env.example`).

## Come si avvia

```bash
npm install
npm run dev
```

## Prompt usato a lezione

Incolla questo testo nel coding agent (è lo stesso della lezione):

```
Nel progetto CineShelf crea src/components/WatchlistButton.jsx: riceve la
prop movie, usa useSelector per sapere se il film è già in watchlist
(confronto per imdbID) e useDispatch per inviare addMovie o removeMovie al
click; nel payload di addMovie salva solo imdbID, Title, Year, Type e
Poster. Il testo del bottone è 'Aggiungi alla watchlist' o 'Rimuovi dalla
watchlist'. Usalo dentro MovieCard, fuori dal Link, e nella pagina
MovieDetail sotto la locandina. Crea src/pages/Watchlist.jsx sulla rotta
/watchlist che mostra i film salvati riusando MovieList, o un messaggio
con un link alla ricerca se è vuota. Nella Navbar aggiungi il link
Watchlist con il conteggio dei film salvati. Stili in file CSS separati,
niente librerie.
```

## Cosa contiene di nuovo

- `src/components/WatchlistButton.jsx`: il componente che parla con lo store.
  `useSelector` legge se il film è già salvato; `useDispatch` restituisce la
  funzione `dispatch` con cui inviare le azioni `addMovie` e `removeMovie`.
  Salva solo i cinque campi che servono alla card, così i film aggiunti dal
  dettaglio hanno la stessa forma di quelli aggiunti dalla ricerca.
- `src/components/MovieCard.jsx`: il `Link` ora avvolge solo locandina e
  titolo; il bottone sta fuori dal link, altrimenti un click sul bottone
  farebbe anche navigare.
- `src/pages/Watchlist.jsx`: legge `state.watchlist.items` e riusa
  `MovieList`; se la lista è vuota rimanda alla ricerca.
- `src/components/Navbar.jsx`: nuovo link "Watchlist" con il contatore
  letto dallo store.
- `src/App.jsx`: la rotta `/watchlist`.

## Il giro completo di un click

1. Click sul bottone: `dispatch(addMovie(film))` crea l'azione
   `{ type: 'watchlist/addMovie', payload: film }` e la invia allo store.
2. Lo store passa l'azione al reducer dello slice, che produce il nuovo stato.
3. Ogni componente con un `useSelector` interessato si ri-renderizza:
   il bottone cambia testo, il contatore in navbar sale, la pagina watchlist
   mostra la card.

## Cosa verificare

1. Aggiungendo un film dalla ricerca il contatore in navbar passa a 1 e il
   bottone diventa "Rimuovi dalla watchlist".
2. Lo stesso film risulta salvato anche aprendo la sua pagina di dettaglio.
3. In `/watchlist` la rimozione fa sparire la card e aggiorna il contatore.
4. Nelle Redux DevTools ogni click compare come azione con il suo payload.
5. Ricaricando la pagina la watchlist si svuota: lo risolviamo nel prossimo stadio.
