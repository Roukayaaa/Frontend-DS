import React from 'react';
import { AddTransaction } from '../components/Addtransaction';
import { TransactionList } from '../components/TransactionList';
import { IncomeExpenses } from '../components/IncomeExpenses';
import {Balance} from'../components/Balance';

const Application = () => {
  return (
    <div className="container">
      <Balance/> 
      <IncomeExpenses />
      <TransactionList />
      <AddTransaction />  
    </div>
    
  );
};

export default Application;
