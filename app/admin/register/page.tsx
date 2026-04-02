"use client";

import {useState} from "react";
import style from "./register.module.css";
import Modal from "../login/components/modal/modal.module";

export default function Register() {
  const [isOpenmodal, setIsOpenmodal] = useState(false);
  return (
    <main>
      <div className={style.cardRegister}>
      <div className="mb-4">
        <p className="fw-bold d-flex justify-content-center fs-4">Register</p>
      </div>
      <div className="mb-3 row">
    <label htmlFor="inputName" className="col-sm-2 col-form-label">Name</label>
    <div className="col-sm-10">
      <input type="text" className="form-control" id="inputName"/>
    </div>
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
  <div className={style.buttonRegister}>
    <button type="button" className={style.buttonRegistersave} onClick={() => setIsOpenmodal(true)}>
      Register
    </button>
    <button type="button" className={style.buttonRegistercancel}>Cancel</button>
  </div>
</div>
{isOpenmodal && <Modal />}
    </main>
  );
}