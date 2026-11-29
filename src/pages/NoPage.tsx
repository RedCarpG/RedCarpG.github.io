import { NavLink } from "react-router-dom"
import './NoPage.scss'

export default function NoPage() {
    return (
        <div id="noPage">
            <h1> 404 </h1>
            <p> This page does not exist. </p>
            <NavLink className="tw-button" to="/"> Back to Home </NavLink>
        </div>
    )
};
