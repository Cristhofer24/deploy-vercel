
import React, { useState } from 'react';
import InputComponent from './widget/InputComponent';
import SuccessModal from './widget/SuccessModal';
import ErrorModal from './widget/ErrorModal';
import LocationIcon from '../icons/react/LocationIcon';
import PhoneIcon from '../icons/react/PhoneIcon';
import MailIcon from '../icons/react/MailIcon';
import UserIcon from '../icons/react/UserIcon';
import PasswordIcon from '../icons/react/PasswordIcon';
import SchoolIcon from '@/icons/react/SchoolIcon';
import { useForm } from '../hooks/useForm';
import { saveOrganizationWithAdmin } from '../services/OrganizationAdminServices';

export default function FormRegister() {
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    
    const { formData, handleChange, validateForm, errors, resetForm } = useForm({
        nameOrganization: '',
        addressOrganization: '',
        phoneOrganization: '',
        emailOrganization: '',
        adminEmail: '',
        adminPassword: '',
        confirmPassword: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            console.log('Validation failed - missing fields');
            return;
        }
        
        try {
            await saveOrganizationWithAdmin(formData);
            setShowSuccessModal(true);
            resetForm();
        } catch (error: any) {
            console.error('Error in form submission:', error);
            const errorMsg = error.response?.data?.message || 'Error al guardar la organización.';
            setErrorMessage(errorMsg);
            setShowErrorModal(true);
        }
    };

    const handleCloseSuccessModal = () => {
        setShowSuccessModal(false);
    };

    const handleCloseErrorModal = () => {
        setShowErrorModal(false);
        setErrorMessage('');
    };

    return (
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg border-4 border-gray-300">
                <img src="/images/logo/optifaceLogo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold text-center mb-4">OPTIFACE</h1>

            <h2 className="text-lg text-pixelBlack/70 text-center mb-6">Registro de Organización</h2>

            <div className="border-t border-gray-300 my-6"></div>
            <h3 className="text-md font-semibold text-left mb-4">Información de la Organización</h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
                <InputComponent type="text" placeholder="Nombre de la organización" icon={<SchoolIcon className="text-pixelBlack/75 w-6 h-6" />} name="nameOrganization" value={formData.nameOrganization} onChange={handleChange} error={errors.nameOrganization} />
                <InputComponent type="text" placeholder="Dirección de la organización" icon={<LocationIcon className="text-pixelBlack/75 w-6 h-6" />} name="addressOrganization" value={formData.addressOrganization} onChange={handleChange} error={errors.addressOrganization} />
                <div className="flex flex-col md:flex-row md:space-x-4">
                    <InputComponent type="tel" placeholder="Teléfono de la organización" icon={<PhoneIcon className="text-pixelBlack/75 w-6 h-6" />} name="phoneOrganization" value={formData.phoneOrganization} onChange={handleChange} error={errors.phoneOrganization} />
                    <InputComponent type="email" placeholder="Correo electrónico de la organización" icon={<MailIcon className="text-pixelBlack/75 w-6 h-6" />} name="emailOrganization" value={formData.emailOrganization} onChange={handleChange} error={errors.emailOrganization} />
                </div>
                <div className="border-t border-gray-300 my-6"></div>
                <h3 className="text-md font-semibold text-left mb-4">Credenciales del administrador</h3>
                <InputComponent type="email" placeholder="Correo electrónico del administrador" icon={<UserIcon className="text-pixelBlack/75 w-6 h-6" />} name="adminEmail" value={formData.adminEmail} onChange={handleChange} error={errors.adminEmail} />
                <InputComponent type="password" placeholder="********" icon={<PasswordIcon className="text-pixelBlack/75 w-6 h-6" />} name="adminPassword" value={formData.adminPassword} onChange={handleChange} error={errors.adminPassword} />
                <InputComponent type="password" placeholder="Confirmar contraseña" icon={<PasswordIcon className="text-pixelBlack/75 w-6 h-6" />} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
                <span className="text-xs text-pixelBlack/75 mt-1">Mínimo 8 caracteres, incluye mayúsculas, minúsculas, números y caracteres especiales (@$!%*?&)</span>
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Registrar Organización</button>
            </form>
            
            <SuccessModal 
                isOpen={showSuccessModal}
                onClose={handleCloseSuccessModal}
                title="¡Éxito!"
                message="Organización guardada con éxito."
            />
            
            <ErrorModal 
                isOpen={showErrorModal}
                onClose={handleCloseErrorModal}
                title="Error"
                message={errorMessage}
            />
        </div>
    );
}