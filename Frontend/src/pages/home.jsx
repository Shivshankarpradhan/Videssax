import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contex/AuthContext';

function HomeComponent() {


    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");


    const {addToUserHistory} = useContext(AuthContext);
    let handleJoinVideoCall = async () => {
        await addToUserHistory(meetingCode)
        navigate(`/${meetingCode}`)
    }

    return (
        <>

            <div className="navBar">

                <div style={{ display: "flex", alignItems: "center", marginLeft:"10px" }}>

                    <h2>VIDESSAX</h2>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap:"30px", fontSize:"1.5rem" ,backgroundcolor:" rgba(240, 217, 191, 0.598)"}}>
                    <IconButton onClick={
                        () => {
                            navigate("/history")
                        }
                    }>
                        <RestoreIcon />
                    </IconButton>
                    <p>History</p>

                    <Button onClick={() => {
                        localStorage.removeItem("token")
                        navigate("/Auth")
                    }} style={{backgroundColor:"#e81010ff", color:"white", marginRight:"10px"}}>
                        Logout
                    </Button>
                </div>


            </div>


            <div className="meetContainer">
                <div className="leftPanel" style={{textAlign:"center"}}>
                    <div style={{fontSize:"1.5rem", fontWeight:"bolder"}}>
                        <h2>Providing Quality Video Call </h2><h2>Just Like Quality Education</h2>

                        <div style={{ display: 'flex', gap: "10px",  marginTop:"20px"}}>

                            <TextField onChange={e => setMeetingCode(e.target.value)} id="outlined-basic" label="Meeting Code" variant="outlined" />
                            <Button onClick={handleJoinVideoCall} variant='contained' style={{width:"25%"}}>Join</Button>

                        </div>
                    </div>
                </div>
                <div className='rightPanel'>
                    <img srcSet='/hand-drawn-flat-design-connecting-people-infographic.png' alt="" />
                </div>
            </div>
        </>
    )
}


export default withAuth(HomeComponent)