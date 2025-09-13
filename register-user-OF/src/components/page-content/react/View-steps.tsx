import { useState } from "react";
import Multistep from "@/components/ui/reusable-react/Multistep";
import StepPhoto from "./Step-photo";
import Stepsdata from "./Steps-data";
import StepAccount from "./Step-Account";
import { useTokenUserData } from "@/hooks/useToken";
import ReloadIcon from "@/icons/icons-react/RelaodIcon";
import ErrorIcon from "@/icons/icons-react/ErrorIcon";

export default function Viewsteps() {
const{userData,userRole,loading} = useTokenUserData();

  const [currentStep, setCurrentStep] = useState(0);
  const handleNext = (data?:any) => {
    setCurrentStep((next) => Math.min(next + 1))};

      
  if (loading) {
    return (
      <div className="flex items-center gap-2">
        <ReloadIcon className="animate-spin w-7 h-7 text-greenSpark" />
        <span>Cargando datos del usuario...</span>
      </div>
    );
  }

  if (!userRole) {
    return (
      <div className="flex items-center gap-2">
        <ErrorIcon className="text-red-500" width={32} height={32}/>
        <span>No se detectó ningún token válido en la URL.</span>
      </div>
    );
  }

  const steps = 
  userRole == "STUDENT"?[
    <Stepsdata key="step-data" onNext={handleNext} />, 
    <StepPhoto key="step-photo" onNext={handleNext} />
  ]:[
    <Stepsdata key="step-data" onNext={handleNext} />, 
    <StepAccount key="step-account" onNext={handleNext} />,
    <StepPhoto key="step-photo" onNext={handleNext} />
  ];

  return <Multistep steps={steps} currentStep={currentStep} />;
}
