import "sweetalert2/dist/sweetalert2.min.css";
import "./Contato.css";
import { IoIosLink } from "react-icons/io";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import Swal from "sweetalert2";
import { useTraducao } from "../../i18nify";

const sweetAlertClasses = {
  popup: "swal-popup",
  title: "swal-title",
  htmlContainer: "swal-text",
  confirmButton: "swal-confirm-button",
};

export default function Contato() {
const { traduzir } = useTraducao();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [subject, setSubject] = useState("");
const [message, setMessage] = useState("");

  function pegarEmail(e) {
    e.preventDefault();
   

    const templateParams = {
      name: name,
      from_name: name,
      subject: subject,
      message: message,
      email: email,
    }
    emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, templateParams, import.meta.env.VITE_EMAILJS_PUBLIC_KEY).then((response) => {
      console.log("Email enviado com sucesso!", response.status, response.text);
    setName("");
    setEmail("");
    setSubject("");
    setMessage(""); 

    }, (error) => {
      console.log("Erro ao enviar o email:", error);
    });
  
    return;
  }
  
  function sucessoEnviarEmail() {
    if (name && email && subject && message) {
      Swal.fire({
        icon: "success",
        title: traduzir("contato.enviado"),
        customClass: {
          ...sweetAlertClasses,
          icon: "swal-icon-success",
        },
      });
    } else {
      Swal.fire({
        icon: "error",
        text: traduzir("contato.camposObrigatorios"),
        customClass: {
          ...sweetAlertClasses,
          icon: "swal-icon-error",
        },
      });

    }
  }


  return (
    <div id="contato" className="secao-contato">
      <div className="container-contato">
        <div className="container-texto-contato">
          <h2 className="titulo-contato">{traduzir("contato.titulo")}</h2>
          <p className="texto-contato">
            {traduzir("contato.introducao")}
          </p>
          <div className="links-contato">
            <a href="https://github.com/nicoledevfr">https://github.com/nicoledevfr <IoIosLink /></a>
          <a
            href="https://www.linkedin.com/in/nicole-cassiano-dev/">
            www.linkedin.com/in/nicole-cassiano-dev <IoIosLink />
          </a>
         
          </div>
          
        </div>
        <div className="container-formulario">
          <form onSubmit={pegarEmail}>
            <div className="card-formulario">
              <div className="column-formulario">
                <label htmlFor="contact-name">{traduzir("contato.nome")}</label>
                <input id="contact-name" type="text" placeholder={traduzir("contato.nomePlaceholder")} value={name} onChange={(e) => setName(e.target.value)} required />

                <label htmlFor="contact-email">{traduzir("contato.email")}</label>
                <input id="contact-email" type="email" placeholder={traduzir("contato.emailPlaceholder")} value={email} onChange={(e) => setEmail(e.target.value)} required />

                <label htmlFor="contact-subject">{traduzir("contato.assunto")}</label>
                <input id="contact-subject" type="text" placeholder={traduzir("contato.assuntoPlaceholder")} value={subject} onChange={(e) => setSubject(e.target.value)} required />

                <label htmlFor="contact-message">{traduzir("contato.mensagem")}</label>
                <textarea
                  id="contact-message"
                  placeholder={traduzir("contato.mensagemPlaceholder")}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="botao-enviar" onClick={sucessoEnviarEmail}>
                {traduzir("contato.enviar")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
