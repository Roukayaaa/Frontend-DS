import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

// Money formatter
function moneyFormatter(num) {
  let p = Math.abs(num).toFixed(2).split('.');
  return (
    '$ ' +
    p[0]
      .split('')
      .reverse()
      .reduce(function (acc, num, i) {
        return num + (i && !(i % 3) ? ',' : '') + acc;
      }, '') +
    '.' +
    p[1]
  );
}

export const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  // Clause de garde : Vérifier si transaction est valide
  if (!transaction || typeof transaction.amount !== 'number') {
    return null; // Ou retourner un indicateur de chargement, e.g., <li>Loading...</li>
  }

  const sign = transaction.amount < 0 ? '-' : '+';

  return (
    <li className={transaction.amount < 0 ? 'minus' : 'plus'}>
      {transaction.text}
      <span>
        {sign}
        {moneyFormatter(transaction.amount)}
      </span>
      <button
        onClick={() => deleteTransaction(transaction.id)}
        className="delete-btn"
      >
        x
      </button>
    </li>
  );
};