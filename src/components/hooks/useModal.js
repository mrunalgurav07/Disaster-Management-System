import { useState, useEffect } from 'react';

const useModal = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalClass, setModalClass] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [dateError, setDateError] = useState('');
  
  const handleButtonClick = (title, className) => {
    setModalTitle(title);
    setModalClass(className);
    setShowModal(true);
  };

  const formRoutes = {
    "दैनिक पावसाचा अहवाल": "/form1",
    "प्रपत्र अहवाल": "/form2",
    "प्रपत्र अतिरिक्त माहिती": "/form3",
    "अवकाळी अहवाल": "/form4",
    "अतिवृष्टी": "/form5",
    "उपायुक्त पावसाचा अहवाल": "/form6",
    "मासिक पावसाचा अहवाल": "/form7",
    // add more as needed
  };


  const handleClose = () => {
    setShowModal(false);
    setSelectedDate('');
    setDateError('');
  };

  const handleSubmit = () => {
    if (!selectedDate) {
      setDateError("कृपया तारीख निवडा.");
      return false; // return false to indicate failure
    }
    setDateError('');
    return true; // indicate success
  };

  useEffect(() => {
    if (showModal) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
  }, [showModal]);

  return {
    showModal,
    modalTitle,
    modalClass,
    selectedDate,
    dateError,
    formRoutes,
    handleButtonClick,
    handleClose,
    handleSubmit,
    setSelectedDate,
    setDateError
  };
};

export default useModal;
