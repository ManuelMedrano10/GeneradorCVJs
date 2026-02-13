const inputName = document.getElementById("name");
const inputTitle = document.getElementById("title");
const inputEmail = document.getElementById("email");
const inputPhone = document.getElementById("phone");
const inputBirthDate = document.getElementById("birth-date");
const inputLinkedin = document.getElementById("linkedin");
const inputSkill = document.getElementsByName("skill");
const selectPuntuacionSkill = document.getElementsByName("puntuacion-skill");
const inputSoftware = document.getElementsByName("software");
const selectPuntuacionSoftware = document.getElementsByName("puntuacion-software");
const inputIdioma = document.getElementsByName("idioma");
const selectPuntuacionIdioma = document.getElementsByName("puntuacion-idioma");
const inputResumem = document.getElementById("resumen-profesional");
const inputBusiness = document.getElementsByName("business-name");
const inputStartDateBusiness = document.getElementsByName("start-date-business");
const inputEndDateBusiness = document.getElementsByName("end-date-business");
const inputInstitution = document.getElementsByName("institution-name");
const inputStartDateInstitution = document.getElementsByName("start-date-institution");
const inputEndDateInstitution = document.getElementsByName("end-date-institution");
const inputCertification = document.getElementsByName("certification-name");
const inputStartDateCertification = document.getElementsByName("start-date-certification");
const inputEndDateCertification = document.getElementsByName("end-date-certification");

function GenerateCV() {
    if (Validate()) {
        const valueName = inputName.value;
        const valueTitle = inputTitle.value;
        const valueEmail = inputEmail.value;
        const valuePhone = inputPhone.value;
        const valueBirthDate = inputBirthDate.value;
        const valueLinkedin = inputLinkedin.value;
        const valueResumen = inputResumem.value;
        const cvContainer = document.getElementById("cv-generated");

        const divBackground = document.createElement("div");
        divBackground.setAttribute("class", "row d-flex justify-content-start");

        const divCardPersonal = document.createElement("div");
        divCardPersonal.setAttribute("class", "card bg-dark col-sm-3");
        const divCardCarrera = document.createElement("div");
        divCardCarrera.setAttribute("class", "card col-sm-9");

        const divNombre = document.createElement("div");
        divNombre.setAttribute("class", "card-title text-center mt-3 mb-0");
        const divTitulo = document.createElement("div");
        divTitulo.setAttribute("class", "card-subtitle text-center mt-0");
        const divInfo = document.createElement("div");
        const divHabilidades = document.createElement("div");
        const divSoftware = document.createElement("div");
        const divIdiomas = document.createElement("div");

        const h2Nombre = document.createElement("h2");
        h2Nombre.setAttribute("class", "text-light")
        h2Nombre.innerText = valueName;

        const h5Titutlo = document.createElement("h5");
        h5Titutlo.setAttribute("class", "text-secondary");
        h5Titutlo.innerText = valueTitle;

        const divHeaderInfo = document.createElement("div");
        divHeaderInfo.setAttribute("class", "card-header bg-secondary");
        const h5Info = document.createElement("h5");
        h5Info.setAttribute("class", "text-light");
        h5Info.innerText = "Informacion personal:";

        const ulInfo = document.createElement("ul");
        ulInfo.setAttribute("class", "list-group list-group-flush");

        const liEmail = document.createElement("li");
        liEmail.setAttribute("class", "list-group-item bg-dark text-light");
        liEmail.innerText = `Correo electrónico: ${valueEmail}`;

        const liPhone = document.createElement("li");
        liPhone.setAttribute("class", "list-group-item bg-dark text-light");
        liPhone.innerText = `Telefono: ${valuePhone}`;

        const liBirthDate = document.createElement("li");
        liBirthDate.setAttribute("class", "list-group-item bg-dark text-light");
        liBirthDate.innerText = `Fecha de nacimiento: ${valueBirthDate}`;

        const liLinkedin = document.createElement("li");
        liLinkedin.setAttribute("class", "list-group-item bg-dark text-light");
        liLinkedin.innerText = `Linkedin: ${valueLinkedin}`;

        const divHeaderSkills = document.createElement("div");
        divHeaderSkills.setAttribute("class", "card-header bg-secondary");
        const h5Skills = document.createElement("h5");
        h5Skills.setAttribute("class", "text-light");
        h5Skills.innerText = "Habilidades:";

        const ulSkills = document.createElement("ul");
        ulSkills.setAttribute("class", "list-group list-group-flush");

        divHabilidades.appendChild(divHeaderSkills);
        divHabilidades.appendChild(ulSkills);
        divHeaderSkills.appendChild(h5Skills);

        for (let index = 0; index < inputSkill.length; index++) {
            const skill = inputSkill[index].value;
            const puntuacion = selectPuntuacionSkill[index].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light");
            li.innerText = `${skill} (${puntuacion}/5)`;

            ulSkills.appendChild(li);
        }

        const divHeaderSoftware = document.createElement("div");
        divHeaderSoftware.setAttribute("class", "card-header bg-secondary");
        const h5Software = document.createElement("h5");
        h5Software.setAttribute("class", "text-light");
        h5Software.innerText = "Software:";

        const ulSoftware = document.createElement("ul");
        ulSoftware.setAttribute("class", "list-group list-group-flush");

        /*inputSoftware.forEach(i => {
            const puntuacion = selectPuntuacionSoftware[i].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light");
            li.innerText = `${i.value} (${puntuacion}/5)`;

            ulSoftware.appendChild(li);
        });*/

        divSoftware.appendChild(divHeaderSoftware);
        divSoftware.appendChild(ulSoftware);
        divHeaderSoftware.appendChild(h5Software);

        for (let index = 0; index < inputSoftware.length; index++) {
            const software = inputSoftware[index].value;
            const puntuacion = selectPuntuacionSoftware[index].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light");
            li.innerText = `${software} (${puntuacion}/5)`;

            ulSoftware.appendChild(li);
        }

        const divHeaderIdiomas = document.createElement("div");
        divHeaderIdiomas.setAttribute("class", "card-header bg-secondary");
        const h5Idiomas = document.createElement("h5");
        h5Idiomas.setAttribute("class", "text-light");
        h5Idiomas.innerText = "Idiomas:";

        const ulIdiomas = document.createElement("ul");
        ulIdiomas.setAttribute("class", "list-group list-group-flush");

        /*inputIdioma.forEach(i => {
            const puntuacion = selectPuntuacionIdioma[i].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light");
            li.innerText = `${i.value} (${puntuacion}/5)`;

            ulIdiomas.appendChild(li);
        });*/

        divIdiomas.appendChild(divHeaderIdiomas);
        divIdiomas.appendChild(ulIdiomas);
        divHeaderIdiomas.appendChild(h5Idiomas);

        for (let index = 0; index < inputIdioma.length; index++) {
            const idioma = inputIdioma[index].value;
            const puntuacion = selectPuntuacionIdioma[index].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light");
            li.innerText = `${idioma} (${puntuacion}/5)`;

            ulIdiomas.appendChild(li);
        }

        const divHeaderResumen = document.createElement("h5");
        divHeaderResumen.setAttribute("class", "card-header bg-secondary");
        const h5Resumen = document.createElement("h5");
        h5Resumen.setAttribute("class", "text-light");
        h5Resumen.innerText = "Resumen profesional:";

        const pResumen = document.createElement("p");
        pResumen.setAttribute("class", "card-text");
        pResumen.innerText = valueResumen;

        const divExperiencia = document.createElement("div");
        const divEducacion = document.createElement("div");
        const divCertificaciones = document.createElement("div");

        const divHeaderExperiencia = document.createElement("div");
        divHeaderExperiencia.setAttribute("class", "card-header bg-secondary");
        const h5Experiencia = document.createElement("h5");
        h5Experiencia.setAttribute("class", "text-light");
        h5Experiencia.innerText = "Experiencia laboral:";

        const ulExperiencia = document.createElement("ul");
        ulExperiencia.setAttribute("class", "list-group list-group-flush");

        /*inputBusiness.forEach(i => {
            const inicio = inputStartDateBusiness[i].value;
            const fin = inputEndDateBusiness[i].value;

            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light")
            li.innerText = `${i.value} (${inicio}/${fin})`;
            ulExperiencia.appendChild(li);
        });*/

        divExperiencia.appendChild(divHeaderExperiencia);
        divExperiencia.appendChild(ulExperiencia);
        divHeaderExperiencia.appendChild(h5Experiencia);

        for (let index = 0; index < inputBusiness.length; index++) {
            const business = inputBusiness[index].value;
            const inicio = inputStartDateBusiness[index].value;
            const fin = inputEndDateBusiness[index].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item");
            li.innerText = `${business} (${inicio}/${fin})`;
            ulExperiencia.appendChild(li);
        }

        const divHeaderEducacion = document.createElement("div");
        divHeaderEducacion.setAttribute("class", "card-header bg-secondary");
        const h5Educacion = document.createElement("h5");
        h5Educacion.setAttribute("class", "text-light");
        h5Educacion.innerText = "Educación:";

        const ulEducacion = document.createElement("ul");
        ulEducacion.setAttribute("class", "list-group list-group-flush");

        /*inputInstitution.forEach(i => {
            const inicio = inputStartDateInstitution[i].value;
            const fin = inputEndDateInstitution[i].value;

            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light")
            li.innerText = `${i.value} (${inicio}/${fin})`;
            ulEducacion.appendChild(li);
        });*/

        divEducacion.appendChild(divHeaderEducacion);
        divEducacion.appendChild(ulEducacion);
        divHeaderEducacion.appendChild(h5Educacion);

        for (let index = 0; index < inputInstitution.length; index++) {
            const institution = inputInstitution[index].value;
            const inicio = inputStartDateInstitution[index].value;
            const fin = inputEndDateInstitution[index].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item");
            li.innerText = `${institution} (${inicio}/${fin})`;
            ulEducacion.appendChild(li);
        }

        const divHeaderCertification = document.createElement("div");
        divHeaderCertification.setAttribute("class", "card-header bg-secondary");
        const h5Certification = document.createElement("h5");
        h5Certification.setAttribute("class", "text-light");
        h5Certification.innerText = "Certificaciones:";

        const ulCertification = document.createElement("ul");
        ulCertification.setAttribute("class", "list-group list-group-flush");

        /*inputCertification.forEach(i => {
            const inicio = inputStartDateCertification[i].value;
            const fin = inputEndDateCertification[i].value;

            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item bg-dark text-light")
            li.innerText = `${i.value} (${inicio}/${fin})`;
            ulCertification.appendChild(li);
        });*/

        divCertificaciones.appendChild(divHeaderCertification);
        divCertificaciones.appendChild(ulCertification);
        divHeaderCertification.appendChild(h5Certification);

        for (let index = 0; index < inputCertification.length; index++) {
            const certification = inputCertification[index].value;
            const inicio = inputStartDateCertification[index].value;
            const fin = inputEndDateCertification[index].value;
            const li = document.createElement("li");
            li.setAttribute("class", "list-group-item");
            li.innerText = `${certification} (${inicio}/${fin})`;
            ulCertification.appendChild(li);
        }

        cvContainer.appendChild(divBackground);
        divBackground.appendChild(divCardPersonal);
        divBackground.appendChild(divCardCarrera);

        divCardPersonal.appendChild(divNombre);
        divNombre.appendChild(h2Nombre);
        divCardPersonal.appendChild(divTitulo);
        divTitulo.appendChild(h5Titutlo);
        divCardPersonal.appendChild(divInfo);
        divCardPersonal.appendChild(divHabilidades);
        divCardPersonal.appendChild(divSoftware);
        divCardPersonal.appendChild(divIdiomas);

        divInfo.appendChild(divHeaderInfo);
        divHeaderInfo.appendChild(h5Info);
        divInfo.appendChild(ulInfo);
        ulInfo.appendChild(liEmail);
        ulInfo.appendChild(liPhone);
        ulInfo.appendChild(liBirthDate);
        ulInfo.appendChild(liLinkedin);

        divCardCarrera.appendChild(divHeaderResumen);
        divHeaderResumen.appendChild(h5Resumen);
        divCardCarrera.appendChild(pResumen);
        divCardCarrera.appendChild(divExperiencia);
        divCardCarrera.appendChild(divEducacion);
        divCardCarrera.appendChild(divCertificaciones);

        Clear(cvContainer);
    } else {
        alert("Todos los campos son requeridos.");
    }
}

function AddSkill() {
    const skillContainer = document.getElementById("skills");

    const divColInput = document.createElement("div");
    divColInput.setAttribute("class", "col-sm-8")

    const inputSkill = document.createElement("input");
    inputSkill.setAttribute("name", "skill");
    inputSkill.setAttribute("class", "form-control");
    inputSkill.setAttribute("type", "text");
    inputSkill.setAttribute("placeholder", "Habilidad");
    inputSkill.required = true;

    const divColSelect = document.createElement("div");
    divColSelect.setAttribute("class", "col-sm-2");

    const selectPuntuacion = document.createElement("select");
    selectPuntuacion.setAttribute("class", "form-select");
    selectPuntuacion.setAttribute("name", "puntuacion-skill");
    selectPuntuacion.required = true;
    const optionSelect1 = document.createElement("option");
    optionSelect1.setAttribute("value", "1");
    optionSelect1.innerText = "1";
    const optionSelect2 = document.createElement("option");
    optionSelect2.setAttribute("value", "2");
    optionSelect2.innerText = "2";
    const optionSelect3 = document.createElement("option");
    optionSelect3.setAttribute("value", "3");
    optionSelect3.innerText = "3";
    const optionSelect4 = document.createElement("option");
    optionSelect4.setAttribute("value", "4");
    optionSelect4.innerText = "4";
    const optionSelect5 = document.createElement("option");
    optionSelect5.setAttribute("value", "5");
    optionSelect5.innerText = "5";

    skillContainer.appendChild(divColInput);
    divColInput.appendChild(inputSkill);
    divColSelect.appendChild(selectPuntuacion);
    selectPuntuacion.appendChild(optionSelect1);
    selectPuntuacion.appendChild(optionSelect2);
    selectPuntuacion.appendChild(optionSelect3);
    selectPuntuacion.appendChild(optionSelect4);
    selectPuntuacion.appendChild(optionSelect5);
    skillContainer.appendChild(divColSelect);
}

function AddSoftware() {
    const softwareContainer = document.getElementById("softwares");

    const divColInput = document.createElement("div");
    divColInput.setAttribute("class", "col-sm-8")

    const inputSoftware = document.createElement("input");
    inputSoftware.setAttribute("name", "software");
    inputSoftware.setAttribute("class", "form-control");
    inputSoftware.setAttribute("type", "text");
    inputSoftware.setAttribute("placeholder", "Software");
    inputSkill.required = true;

    const divColSelect = document.createElement("div");
    divColSelect.setAttribute("class", "col-sm-2");

    const selectPuntuacion = document.createElement("select");
    selectPuntuacion.setAttribute("class", "form-select");
    selectPuntuacion.setAttribute("name", "puntuacion-software");
    selectPuntuacion.required = true;
    const optionSelect1 = document.createElement("option");
    optionSelect1.setAttribute("value", "1");
    optionSelect1.innerText = "1";
    const optionSelect2 = document.createElement("option");
    optionSelect2.setAttribute("value", "2");
    optionSelect2.innerText = "2";
    const optionSelect3 = document.createElement("option");
    optionSelect3.setAttribute("value", "3");
    optionSelect3.innerText = "3";
    const optionSelect4 = document.createElement("option");
    optionSelect4.setAttribute("value", "4");
    optionSelect4.innerText = "4";
    const optionSelect5 = document.createElement("option");
    optionSelect5.setAttribute("value", "5");
    optionSelect5.innerText = "5";

    softwareContainer.appendChild(divColInput);
    divColInput.appendChild(inputSoftware);
    divColSelect.appendChild(selectPuntuacion);
    selectPuntuacion.appendChild(optionSelect1);
    selectPuntuacion.appendChild(optionSelect2);
    selectPuntuacion.appendChild(optionSelect3);
    selectPuntuacion.appendChild(optionSelect4);
    selectPuntuacion.appendChild(optionSelect5);
    softwareContainer.appendChild(divColSelect);
}

function AddIdioma() {
    const idiomasContainer = document.getElementById("idiomas");

    const divColInput = document.createElement("div");
    divColInput.setAttribute("class", "col-sm-8")

    const inputIdioma = document.createElement("input");
    inputIdioma.setAttribute("name", "idioma");
    inputIdioma.setAttribute("class", "form-control");
    inputIdioma.setAttribute("type", "text");
    inputIdioma.setAttribute("placeholder", "Idioma");
    inputIdioma.required = true;

    const divColSelect = document.createElement("div");
    divColSelect.setAttribute("class", "col-sm-2");

    const selectPuntuacion = document.createElement("select");
    selectPuntuacion.setAttribute("class", "form-select");
    selectPuntuacion.setAttribute("name", "puntuacion-idioma");
    selectPuntuacion.required = true;
    const optionSelect1 = document.createElement("option");
    optionSelect1.setAttribute("value", "1");
    optionSelect1.innerText = "1";
    const optionSelect2 = document.createElement("option");
    optionSelect2.setAttribute("value", "2");
    optionSelect2.innerText = "2";
    const optionSelect3 = document.createElement("option");
    optionSelect3.setAttribute("value", "3");
    optionSelect3.innerText = "3";
    const optionSelect4 = document.createElement("option");
    optionSelect4.setAttribute("value", "4");
    optionSelect4.innerText = "4";
    const optionSelect5 = document.createElement("option");
    optionSelect5.setAttribute("value", "5");
    optionSelect5.innerText = "5";

    idiomasContainer.appendChild(divColInput);
    divColInput.appendChild(inputIdioma);
    divColSelect.appendChild(selectPuntuacion);
    selectPuntuacion.appendChild(optionSelect1);
    selectPuntuacion.appendChild(optionSelect2);
    selectPuntuacion.appendChild(optionSelect3);
    selectPuntuacion.appendChild(optionSelect4);
    selectPuntuacion.appendChild(optionSelect5);
    idiomasContainer.appendChild(divColSelect);
}

function AddExperiencia() {
    const experienciaContainer = document.getElementById("experiencias-laborales");

    const divColInput = document.createElement("div");
    divColInput.setAttribute("class", "col-sm-4")

    const inputBusiness = document.createElement("input");
    inputBusiness.setAttribute("name", "business-name");
    inputBusiness.setAttribute("class", "form-control");
    inputBusiness.setAttribute("type", "text");
    inputBusiness.setAttribute("placeholder", "Empresa");
    inputBusiness.required = true;

    const divColStartDate = document.createElement("div");
    divColStartDate.setAttribute("class", "col-sm-4");
    const dateInputStart = document.createElement("input");
    dateInputStart.setAttribute("name", "start-date-business");
    dateInputStart.setAttribute("class", "form-control");
    dateInputStart.setAttribute("type", "date");
    dateInputStart.required = true;

    const divColEndtDate = document.createElement("div");
    divColEndtDate.setAttribute("class", "col-sm-4");
    const dateInputEnd = document.createElement("input");
    dateInputEnd.setAttribute("name", "end-date-business");
    dateInputEnd.setAttribute("class", "form-control");
    dateInputEnd.setAttribute("type", "date");
    dateInputEnd.required = true;

    experienciaContainer.appendChild(divColInput);
    experienciaContainer.appendChild(divColStartDate);
    experienciaContainer.appendChild(divColEndtDate);
    divColInput.appendChild(inputBusiness);
    divColStartDate.appendChild(dateInputStart);
    divColEndtDate.appendChild(dateInputEnd);
}

function AddInstitution() {
    const institutionContainer = document.getElementById("educaciones");

    const divColInput = document.createElement("div");
    divColInput.setAttribute("class", "col-sm-4")

    const inputInstitution = document.createElement("input");
    inputInstitution.setAttribute("name", "institution-name");
    inputInstitution.setAttribute("class", "form-control");
    inputInstitution.setAttribute("type", "text");
    inputInstitution.setAttribute("placeholder", "Institución");
    inputInstitution.required = true;

    const divColStartDate = document.createElement("div");
    divColStartDate.setAttribute("class", "col-sm-4");
    const dateInputStart = document.createElement("input");
    dateInputStart.setAttribute("name", "start-date-institution");
    dateInputStart.setAttribute("class", "form-control");
    dateInputStart.setAttribute("type", "date");
    dateInputStart.required = true;

    const divColEndDate = document.createElement("div");
    divColEndDate.setAttribute("class", "col-sm-4");
    const dateInputEnd = document.createElement("input");
    dateInputEnd.setAttribute("name", "end-date-institution");
    dateInputEnd.setAttribute("class", "form-control");
    dateInputEnd.setAttribute("type", "date");
    dateInputEnd.required = true;

    institutionContainer.appendChild(divColInput);
    institutionContainer.appendChild(divColStartDate);
    institutionContainer.appendChild(divColEndDate);
    divColInput.appendChild(inputInstitution);
    divColStartDate.appendChild(dateInputStart);
    divColEndDate.appendChild(dateInputEnd);
}

function AddCertification() {
    const certificationContainer = document.getElementById("certificaciones");

    const divColInput = document.createElement("div");
    divColInput.setAttribute("class", "col-sm-4")

    const inputCertification = document.createElement("input");
    inputCertification.setAttribute("name", "certification-name");
    inputCertification.setAttribute("class", "form-control");
    inputCertification.setAttribute("type", "text");
    inputCertification.setAttribute("placeholder", "Certificación");
    inputCertification.required = true;

    const divColStartDate = document.createElement("div");
    divColStartDate.setAttribute("class", "col-sm-4");
    const dateInputStart = document.createElement("input");
    dateInputStart.setAttribute("name", "start-date-certification");
    dateInputStart.setAttribute("class", "form-control");
    dateInputStart.setAttribute("type", "date");
    dateInputStart.required = true;

    const divColEndtDate = document.createElement("div");
    divColEndtDate.setAttribute("class", "col-sm-4");
    const dateInputEnd = document.createElement("input");
    dateInputEnd.setAttribute("name", "end-date-certification");
    dateInputEnd.setAttribute("class", "form-control");
    dateInputEnd.setAttribute("type", "date");
    dateInputEnd.required = true;

    certificationContainer.appendChild(divColInput);
    certificationContainer.appendChild(divColStartDate);
    certificationContainer.appendChild(divColEndtDate);
    divColInput.appendChild(inputCertification);
    divColStartDate.appendChild(dateInputStart);
    divColEndtDate.appendChild(dateInputEnd);
}

function Clear(container) {
    InputClear(inputName);
    InputClear(inputTitle);
    InputClear(inputEmail);
    InputClear(inputPhone);
    InputClear(inputBirthDate);
    InputClear(inputLinkedin);
    ListInputsClear(inputSkill, container);
    ListInputsClear(selectPuntuacionSkill, container);
    ListInputsClear(inputSoftware, container);
    ListInputsClear(selectPuntuacionSoftware, container);
    ListInputsClear(inputIdioma, container);
    ListInputsClear(selectPuntuacionIdioma, container);
    InputClear(inputResumem);
    ListInputsClear(inputBusiness, container);
    ListInputsClear(inputStartDateBusiness, container);
    ListInputsClear(inputEndDateBusiness, container);
    ListInputsClear(inputInstitution, container);
    ListInputsClear(inputStartDateInstitution, container);
    ListInputsClear(inputEndDateInstitution, container);
    ListInputsClear(inputCertification, container);
    ListInputsClear(inputStartDateCertification, container);
    ListInputsClear(inputEndDateCertification, container);
}

function InputsValidators(inputList, isValid) {
    let listIsValid = true;

    inputList.forEach(i => {
        let isItemValid = InputValidator(i, i.value, isValid);

        if(!isItemValid){
            listIsValid = false;
        }
    });

    return isValid && listIsValid;
}

function InputValidator(input, value, isValid) {
    if (value == "" || value == null || value == undefined) {
        input.classList.add("input-error");
        input.classList.remove("input-success");
        return false;
    } else {
        input.classList.add("input-success");
        input.classList.remove("input-error");
    }

    if (!isValid) {
        return false;
    } else {
        return true;
    }
}

function Validate() {
    let isValid = true;

    const valueName = inputName.value;
    const valueTitle = inputTitle.value;
    const valueEmail = inputEmail.value;
    const valuePhone = inputPhone.value;
    const valueBirthDate = inputBirthDate.value;
    const valueLinkedin = inputLinkedin.value;
    const valueResumen = inputResumem.value;

    isValid = InputValidator(inputName, valueName, isValid);
    isValid = InputValidator(inputTitle, valueTitle, isValid);
    isValid = InputValidator(inputEmail, valueEmail, isValid);
    isValid = InputValidator(inputPhone, valuePhone, isValid);
    isValid = InputValidator(inputBirthDate, valueBirthDate, isValid);
    isValid = InputValidator(inputLinkedin, valueLinkedin, isValid);
    isValid = InputsValidators(inputSkill, isValid);
    isValid = InputsValidators(selectPuntuacionSkill, isValid);
    isValid = InputsValidators(inputSoftware, isValid);
    isValid = InputsValidators(selectPuntuacionSoftware, isValid);
    isValid = InputsValidators(inputIdioma, isValid);
    isValid = InputsValidators(selectPuntuacionIdioma, isValid);
    isValid = InputValidator(inputResumem, valueResumen, isValid);
    isValid = InputsValidators(inputBusiness, isValid);
    isValid = InputsValidators(inputStartDateBusiness, isValid);
    isValid = InputsValidators(inputEndDateBusiness, isValid);
    isValid = InputsValidators(inputInstitution, isValid);
    isValid = InputsValidators(inputStartDateInstitution, isValid);
    isValid = InputsValidators(inputEndDateInstitution, isValid);
    isValid = InputsValidators(inputCertification, isValid);
    isValid = InputsValidators(inputStartDateCertification, isValid);
    isValid = InputsValidators(inputEndDateCertification, isValid);

    return isValid;
}

function InputClear(input, isFocus = false) {
    input.value = "";
    input.classList.remove("input-success");
    input.classList.remove("input-error");
    if (isFocus) {
        input.focus();
    }
}

function ListInputsClear(input, container) {
    for (let i = 0; i < input.length; i++) {
        if(i == 0){
            InputClear(input[i]);
        } else{
            container.removeChild(input[i]);
        }
    }
}
