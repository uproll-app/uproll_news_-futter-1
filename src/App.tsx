import React, { useState } from 'react';
import { MobileFrame } from './components/MobileFrame';
import { UprollLogo } from './components/UprollLogo';
import { StoryProgress } from './components/StoryProgress';
import { OtpModal } from './components/OtpModal';
import { PhoneInputModal } from './components/PhoneInputModal';
import { CompleteModal } from './components/CompleteModal';
import { SuccessDashboard } from './components/SuccessDashboard';
import { FeedView } from './components/FeedView';
import { FlutterCodeViewer } from './components/FlutterCodeViewer';
import { AppScreen } from './types';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [storyStep, setStoryStep] = useState<number>(1);
  const [showFlutterCode, setShowFlutterCode] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const handleGetStarted = () => {
    setScreen('feed');
  };

  const handleOpenLogin = () => {
    setScreen('phone_entry');
  };

  const handleReset = () => {
    setScreen('landing');
    setStoryStep(0);
    setIsLoggedIn(false);
  };

  return (
    <>
      <MobileFrame
        activeScreen={screen}
        onReset={handleReset}
        onOpenFlutterCode={() => setShowFlutterCode(true)}
      >
        {/* Landing / Welcome Screen */}
        {screen === 'landing' && (
          <div className="flex-1 flex flex-col justify-between px-5 pt-2 pb-6 min-h-full animate-fade-in relative z-10">
            {/* Top Story Header */}
            <StoryProgress
              totalSteps={3}
              activeStep={storyStep}
              onStepClick={(step) => setStoryStep(step)}
            />

            {/* Center Brand Logo */}
            <div className="flex-1 flex flex-col items-center justify-center my-auto py-12">
              <UprollLogo size="lg" />
            </div>

            {/* Bottom Action Buttons */}
            <div className="w-full space-y-3.5 pt-4">
              <button
                onClick={handleGetStarted}
                className="w-full py-4 px-6 rounded-full bg-[#A2D5B1] hover:bg-[#92C7A1] active:scale-[0.98] text-[#0A0B0E] font-extrabold text-base transition-all shadow-lg cursor-pointer flex items-center justify-center"
              >
                Get Started
              </button>

              <button
                onClick={handleOpenLogin}
                className="w-full py-4 px-6 rounded-full bg-[#F4F4F5] hover:bg-white active:scale-[0.98] text-[#0A0B0E] font-extrabold text-base transition-all shadow-md cursor-pointer flex items-center justify-center"
              >
                Log In
              </button>
            </div>
          </div>
        )}

        {/* Main Movie / News Feed Screen (Image 2: Khalifa Movie Review) */}
        {screen === 'feed' && (
          <FeedView
            onOpenLogin={handleOpenLogin}
            isLoggedIn={isLoggedIn}
          />
        )}

        {/* Mobile Number Entry Modal Screen */}
        {screen === 'phone_entry' && (
          <div className="flex-1 flex flex-col justify-between px-5 pt-2 pb-2 min-h-full relative">
            <StoryProgress totalSteps={3} activeStep={0} />

            {/* Blurred Background Logo behind bottom sheet */}
            <div className="flex-1 flex items-center justify-center my-auto">
              <UprollLogo size="lg" blurred={true} />
            </div>

            <PhoneInputModal
              initialPhone={phoneNumber}
              onClose={() => setScreen('landing')}
              onSubmitPhone={(p) => {
                setPhoneNumber(p);
                setScreen('otp_modal');
              }}
            />
          </div>
        )}

        {/* Confirmation Code Modal Screen */}
        {screen === 'otp_modal' && (
          <div className="flex-1 flex flex-col justify-between px-5 pt-2 pb-2 min-h-full relative">
            {/* Top Story Header (2 green segments, 1 gray) */}
            <StoryProgress totalSteps={3} activeStep={1} />

            {/* Center Blurred Logo behind bottom sheet */}
            <div className="flex-1 flex items-center justify-center my-auto py-8">
              <UprollLogo size="lg" blurred={true} />
            </div>

            {/* Bottom Confirmation Code Sheet */}
            <OtpModal
              phoneNumber={phoneNumber || '+91 8782468386'}
              onClose={() => setScreen('landing')}
              onBack={() => setScreen('phone_entry')}
              onVerifySuccess={() => {
                setIsLoggedIn(true);
                setScreen('complete_modal');
              }}
              onChangePhoneNumber={() => setScreen('phone_entry')}
            />
          </div>
        )}

        {/* Confirmation Complete Modal Screen (Image 1) */}
        {screen === 'complete_modal' && (
          <div className="flex-1 flex flex-col justify-between px-5 pt-2 pb-2 min-h-full relative">
            {/* Top Story Header (3/3 green segments) */}
            <StoryProgress totalSteps={3} activeStep={2} />

            {/* Center Blurred Logo behind bottom sheet */}
            <div className="flex-1 flex items-center justify-center my-auto py-8">
              <UprollLogo size="lg" blurred={true} />
            </div>

            {/* Complete Success Modal (Image 1) */}
            <CompleteModal
              onComplete={() => {
                setIsLoggedIn(true);
                setScreen('feed');
              }}
            />
          </div>
        )}

        {/* Dashboard View */}
        {screen === 'dashboard' && (
          <SuccessDashboard phoneNumber={phoneNumber || '+91 8782468386'} onReset={handleReset} />
        )}
      </MobileFrame>

      {/* Flutter Code Explorer Modal */}
      <FlutterCodeViewer
        isOpen={showFlutterCode}
        onClose={() => setShowFlutterCode(false)}
      />
    </>
  );
}
