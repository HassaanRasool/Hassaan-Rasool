import React from "react";
import dynamic from "next/dynamic";

const NoSSRProvider = ({ children }) => <React.Fragment>{children}</React.Fragment>;

export default dynamic(() => Promise.resolve(NoSSRProvider), {
  ssr: false,
});
