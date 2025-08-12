"use client";

import React, {useState, useEffect} from 'react';
import Web3Modal from "web3modal";
import { ethers } from 'ethers';
import Image from "next/image";
import { JsonRpcProvider } from "ethers";
import { formatEther } from "ethers";
import creator from "../app/creator1.png";
import wallet from "../app/wallet.png";
import css from "../app/globals.css"

const Home = () => {

  const [currentAccount, setCurrentAccount]=useState('');
  const [connect, setConnect]= useState(false);
  const [balance, setBalance]= useState('');

  const failMessage = "Please install MetaMask and connect your wallet";
  const successMessage= "Your Account Successfully connected to MetaMask";
  
//Infura API 
  const INFURA_ID= "5b6419d921c545faafd6e2fcf4cb6892";
  const provider= new JsonRpcProvider ('https://mainnet.infura.io/v3/5b6419d921c545faafd6e2fcf4cb6892');

  const checkIFWalletConnected= async()=>{
    if(!window.ethereum) return;

//check for accounts
    const accounts=await window.ethereum.request({method:"eth_accounts"});
    //console.log(accounts);

//if more than 1 accounts, use first one
    if(accounts.length){
      setCurrentAccount(accounts[0]);
    } else {
      console.log("fail");
    }

    const address="0x56072C95FAA701256059aa122697B133aDEd9279";
    const balance=await provider.getBalance(address);
    //convert from hex to coins
    const showBalance=`${formatEther(balance)} ETH\n`;
    //console.log(showBalance); 
    setBalance(showBalance);
  };

  const CWallet=async()=>{
    if(!window.ethereum) return console.log(failMessage);

//ethereum method
    const accounts=await window.ethereum.request({method: "eth_requestAccounts"})

    setCurrentAccount(accounts[0]);

    window.location.reload();
  };

  useEffect(() =>{
  checkIFWalletConnected();
  },[]);

//Logout or disconnect from wallet
  useEffect(()=>{
    async function accountChanged(){
      window.ethereum.on("accountsChanged", async function(){
        const accounts=await window.ethereum.request({
          method: "eth_accounts",
        });
      
        if(accounts.length){
          setCurrentAccount(accounts[0])
        } else{
        window.location.reload();
        }
      });
    }
    accountChanged();
  },[]);

  return(
    <div className='card-container'>
      {!currentAccount?"": <span className="pro">PRO</span>}
      <Image src={creator} alt='profile' width={80} height={80}/>
      <h3>Check Ether</h3>

      {!currentAccount ?(
        <div>
          <div className='message'>
            <p>{failMessage}</p>
          </div>

          <Image src={wallet} alt='ether' width={100} height={100}/>
          <p>Welcome to ether account balance checker</p>
        </div>
      ): (
        <div>
          <h6>Verified <span className='tick'>&#10004;</span></h6>
          <p>Ether account and balance checker <br/> find account details</p>
          <div className='buttons'>
            <button className='primary ghost' onClick={()=>{}}> Ether Account Details </button>
          </div>
        </div>
      )} 

      {!currentAccount && !connect ? (
        <div className='buttons'>
          <button className='primary' onClick={ CWallet}>Connect Wallet</button>
          </div>
      ):(
        <div className='skills'>
          <h6>Your Ether</h6>
          <ul>
            <li>Account</li>
            <li>{currentAccount}</li>
            <li>Balance</li>
            <li>{balance}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Home;
