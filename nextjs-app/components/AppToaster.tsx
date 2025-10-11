import { Toaster } from "react-hot-toast";

const AppToaster = () => {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#305dd6ff",
          color: "#ffffffff",
        },
        duration: 2000,
        icon: "👏",
        iconTheme: {
          primary: "#000",
          secondary: "#fff",
        },

        // Aria
        ariaProps: {
          role: "status",
          "aria-live": "polite",
        },

        // Additional Configuration
        removeDelay: 1000,

        // Toaster instance
        toasterId: "default",
      }}
    />
  );
};

export default AppToaster;
