import React from "react";
import'./Table.css';
const Table=()=>{
    return(
        <>
        <center>
            <h1>Difference between State and Props</h1>
        <table>
            <tr className="mm">
             <th>Feature </th>
                <th>State</th>
                <th>Props</th>
            </tr>
            <tr className="nn">
                <td>Mutable</td>
                <td>Yes</td>
                <td>No</td>
            </tr>
            <tr className="bb">
                <td>Owned by</td>
                <td>component</td>
                <td>Parent component</td>
                   </tr>
            <tr className="vv">
                <td>Updated by</td>
                <td>component</td>
                <td>Parent component</td>
                   </tr>
            {/* <tr className="xx">
                <td>Accessibility</td>
                <td>Only accessible within the component where it's defined.</td>
                <td>Accessible to the child component that receives them.</td>
            </tr> */}
                <tr className="cc">
                <td>Analogy</td>
                <td>Like local variables inside a function.</td>
                <td>Like function parameters or arguments.</td>
            </tr>
        </table>
        </center>
        </>
    )
}
export default Table