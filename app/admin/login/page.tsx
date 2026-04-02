"use client";
import {useState} from "react";
import style from "./login.module.css";
import Modal from "./components/modal/modal.module";

export default function LoginPage() {
  
  const [isOpenmodal, setIsOpenmodal] = useState(false);
  return (
    <main>
      <div className={style.cardLogin}>
      <div className="mb-4">
        <p className="fw-bold d-flex justify-content-center fs-4">Login</p>
      </div>
  <div className="mb-3 row">
    <label htmlFor="inputEmail" className="col-sm-2 col-form-label">Email</label>
    <div className="col-sm-10">
      <input type="email" readOnly className="form-control" id="inputEmail"/>
    </div>
  </div>
  <div className="mb-3 row">
    <label htmlFor="inputPassword" className="col-sm-2 col-form-label">Password</label>
    <div className="col-sm-10">
      <input type="password" className="form-control" id="inputPassword"/>
    </div>
  </div> 
  <div className={style.buttonLogin}>
    <button type="button" className={style.buttonLoginsave} onClick={() => setIsOpenmodal(true)}>Login</button>
    <button type="button" className={style.buttonLogincancel}>Cancel</button>
  </div>
</div>
{isOpenmodal && (<Modal  />)}
    </main>

  );
}