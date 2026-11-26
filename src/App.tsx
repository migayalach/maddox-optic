import { useEffect } from "react";
import { supabase } from "./services";

function App() {
  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase.from("estado").select("*");

      console.log(error ? error.message : "Supabase conectado correctamente");
    }

    testConnection();
  }, []);

  return <h1 className="text-3xl font-bold">Sistema Óptica</h1>;
}

export default App;
