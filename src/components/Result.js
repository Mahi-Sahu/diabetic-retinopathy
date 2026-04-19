import React from 'react'
import '../styles/Result.css'
import { auth,db } from '../firebase'
import { doc, setDoc } from 'firebase/firestore';

export default function Result(props) {
    const user=auth.currentUser;
    const saveReport= async() =>{
        if(!user){
            alert("Please login to save your report");
            return;
        }
        try{
            const reportRef=doc(db,"reports", `${user.uid}_${Date.now()}`);
            await setDoc(reportRef,{
                userId: user.uid,
                email: user.email,
                hasDR: props.result.hasDR,
                level: props.result.level,
                confidence: props.result.confidence,
                date: props.result.date
            });
            alert("report saved successfully!");
        }catch(err){
            alert(`Failed to save report ${err.messasge}`);
        }
    }

  return (
    <div className='result-wrapper'>
        <div className='result-container'>
            <h2>🩺 Diabetic Retinopathy Report</h2>
            <table className='result-table'>
                <tbody>
                    <tr>
                        <th>Patient ID</th>
                        <td>{user? user.email : "Not logged in"}</td>
                    </tr>

                    <tr>
                        <th>Diabetic Retinopathy Detected</th>
                        <td className={props.result.hasDR ? "yes" : "no"}>
                            {props.result.hasDR ? "Yes": "No"}
                        </td>
                    </tr>

                    <tr>
                        <th>Severity Level</th>
                        <td>{props.result.level}</td>
                    </tr>

                    <tr>
                        <th>Mode confidence</th>
                        <td>{props.result.confidence}%</td>
                    </tr>

                    <tr>
                        <th>Eye exam date</th>
                        <td>{props.result.date}</td>
                    </tr>
                </tbody>
            </table>
            <button className='save-btn' onClick={saveReport}>Save Report</button>
        </div>
    </div>
    
  )
}
