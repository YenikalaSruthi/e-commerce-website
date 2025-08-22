
import { useEffect, useState } from "react"
import axios from "axios";

export const UserList=()=>{
    let [users,setUsers]=useState([])
    let [usersData,setusersData]=useState([])
    let searchBox = ''
    useEffect(()=>{
        async function userData() {
            let {data}=await axios.get('https://dummyjson.com/users')
            setUsers(data.users); 
            setusersData(data.users)
        }
        userData()
    },[])

    //filter
    function filterData(e){
        searchBox=e.target.value 
        let tempData=usersData.filter(person => person.firstName.toLowerCase().includes(searchBox.toLowerCase()))
        setUsers(tempData);
        console.log(tempData);
        
    }

    //delete
    async function deleteData(person){
        console.log(person)
        let apiData=await axios.delete('https://dummyjson.com/users/'+person.id)
        let tempData=users.filter(userD=>userD.id != person.id)
        setUsers(tempData)
        console.log(apiData);
    }

    let [firstName,setName]=useState('')
    let [lastName,setLastName]=useState('')
    let [email,setEmail]=useState('')
    let [gender,setGender]=useState('')

    //edit
    function editData(person){
        setName(person.firstName)
        setLastName(person.lastName)
        setEmail(person.email)
        setGender(person.gender)    
    }

    //update

    
    
    return(
        <>
        <div className="container-fluid mt-5 shadow">
            <div className="col-5 border shadow mt-5">
                <label htmlFor="" className="m-3">Search</label>
                <input type="text" name="" id="" className="form-control " onChange={(e)=>filterData(e)}/>
                </div>
            <div className="row">
                <div className="row col-8 border shadow mt-3">
                <table className="table-hover table-light table-striped">
                    <thead>
                        <tr>
                            <th>s.no</th>
                            <th>firstname</th>
                            <th>lastname</th>
                            <th>email</th>
                            <th>gender</th>
                            <th>Edit</th>
                            <th>delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        users.map((person)=>(
                            <tr>
                                <td>{person.id}</td>
                                <td>{person.firstName}</td>
                                <td>{person.lastName}</td>
                                <td>{person.email}</td>
                                <td>{person.gender}</td>
                                <td><button className="btn btn-warning" onClick={()=>editData(person)}>Edit</button></td>
                                <td><button className="btn btn-danger" onClick={()=>deleteData(person)}>Delete</button></td>
                            </tr>
                        ))
                        }
                    </tbody>
                </table>
            </div>
            
            <div className="col-3 mx-5">
                <label htmlFor="" className="label-form">Name</label>
                <input value={firstName} type="text" className="form-control" />
                <label htmlFor="" className="label-form">Lastname</label>
                <input value={lastName} type="text" className="form-control" />
                <label htmlFor="" className="label-form">Email</label>
                <input value={email} type="text" className="form-control" />
                <label htmlFor="" className="label-form">Gender</label>
                <input value={gender} type="text" className="form-control" />

                <button className="btn btn-warning mt-4">Update</button>

            </div>
            </div>
        </div>

        </>
    )
}


  