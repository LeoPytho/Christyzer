import React from "react";
import HeroClouds from "./HeroClouds";
import StrugglingGrowingUp from "./StrugglingGrowingUp";
import Messages from "./Messages";
import Donatur from "./Donatur";
import FanMessages from "./FanMessages";

const Home = ({ t, language }) => {
  return (
    <>
      <HeroClouds />
      <StrugglingGrowingUp />
      <Messages />
      <FanMessages />
      <Donatur />
    </>
  );
};

export default Home;
