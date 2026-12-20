async function init(){
  const c=getSaved();
  if(c.url && c.key){
    try{
      connect(c.url,c.key);
      const {data,error}=await supabaseClient.auth.getSession();
      if(error) throw error;
      currentUser=data.session?.user||null;
      await refreshAuthUI();
    }catch(e){
      console.warn("Supabase bağlantı hatası:",e);
      supabaseClient=null;
    }
  }
  loadProducts();
}
