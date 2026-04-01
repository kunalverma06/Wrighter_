
import Sidebar from "./Sidebar";
import Writing, { Notes } from "./WritingScreen"



interface Values {
  id: number,
  title:string,
  contentvalue:string
}

const Output = ({content:{Values}})=>{
    return(
        <div>
            {/* <Sidebar content={conte}></Sidebar>
            <Writing/> */}
            
        </div>
    )
}
export default Output;