import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MagicNumber = () => {
  const [userNumber, setUserNumber] = useState('');
  const [addedNumber, setAddedNumber] = useState('');
  const [result, setResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [currentStep, setCurrentStep] = useState('');
  const [showResult, setShowResult] = useState(false);

  const validateInputs = () => {
    const userNum = parseInt(userNumber);
    const addedNum = parseInt(addedNumber);

    if (!userNumber || userNum < 1 || userNum > 20) {
      alert('Please enter a number between 1 and 20');
      return false;
    }

    if (!addedNumber || addedNum < 10 || addedNum > 99) {
      alert('Please enter a 2-digit number between 10 and 99');
      return false;
    }

    return true;
  };

  const performMagicTrick = async () => {
    if (!validateInputs()) return;

    setIsCalculating(true);
    setShowResult(false);
    setResult(null);

    const userNum = parseInt(userNumber);
    const addedNum = parseInt(addedNumber);

    // Step 1: Multiply by 2
    setCurrentStep('Multiplying by 2...');
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 2: Add the 2-digit number
    setCurrentStep('Adding your 2-digit number...');
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 3: Divide by 2
    setCurrentStep('Dividing by 2...');
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 4: Subtract original number
    setCurrentStep('Subtracting your original number...');
    await new Promise(resolve => setTimeout(resolve, 800));

    // Calculate final result
    const finalResult = ((userNum * 2 + addedNum) / 2) - userNum;
    setResult(finalResult);
    setCurrentStep('');
    setIsCalculating(false);
    
    // Show result after a brief delay
    setTimeout(() => {
      setShowResult(true);
    }, 500);
  };

  const restartTrick = () => {
    setUserNumber('');
    setAddedNumber('');
    setResult(null);
    setIsCalculating(false);
    setCurrentStep('');
    setShowResult(false);
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }
    }
  };

  const resultVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 15 
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md"
      >
        {/* Title */}
        <motion.h1 
          className="text-3xl font-bold text-center text-gray-800 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
           Magic Number Trick 
        </motion.h1>

        {/* Input Fields */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter a number (1-20):
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={userNumber}
              onChange={(e) => setUserNumber(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="1-20"
              disabled={isCalculating}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter a 2-digit number (10-99):
            </label>
            <input
              type="number"
              min="10"
              max="99"
              value={addedNumber}
              onChange={(e) => setAddedNumber(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="10-99"
              disabled={isCalculating}
            />
          </div>
        </div>

        {/* Calculate Button */}
        <motion.button
          onClick={performMagicTrick}
          disabled={isCalculating || !userNumber || !addedNumber}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          animate={isCalculating ? { scale: [1, 1.05, 1] } : {}}
          transition={{ repeat: isCalculating ? Infinity : 0, duration: 1 }}
        >
          {isCalculating ? 'Performing Magic...' : ' Perform Magic Trick'}
        </motion.button>

        {/* Step Display */}
        <AnimatePresence>
          {currentStep && (
            <motion.div
              variants={stepVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="mt-4 text-center"
            >
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-blue-700 font-medium">{currentStep}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result Display */}
        <AnimatePresence>
          {showResult && result !== null && (
            <motion.div
              variants={resultVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="mt-6 text-center"
            >
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-semibold text-lg mb-2">
                   The Magic Result:
                </p>
                <p className="text-3xl font-bold text-green-600">
                  {result}
                </p>
                <p className="text-sm text-green-700 mt-2">
                  Amazing! It matches your 2-digit number! 
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Restart Button */}
        <AnimatePresence>
          {showResult && (
            <motion.button
              onClick={restartTrick}
              className="w-full mt-4 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              🔄 Restart Trick
            </motion.button>
          )}
        </AnimatePresence>

        {/* Instructions */}
        <motion.div 
          className="mt-6 text-xs text-gray-500 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p> The magic: (your number × 2 + 2-digit number) ÷ 2 - your number = 2-digit number!</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MagicNumber;
