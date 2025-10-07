import supabase from "../database.js"

export async function postData(id,role,text) {
  let postData = await supabase.from("Rinara").insert({
    id:id,
    role:role,
    text:text
  })
  return postData
}