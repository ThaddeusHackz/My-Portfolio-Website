'use client';

import { useEffect } from 'react';
import { startSignatureMotion } from '../lib/signature-motion';

export default function SignatureMotion() {
  useEffect(() => startSignatureMotion({"scene": "stars", "colors": ["#60a5fa", "#f472b6", "#facc15"], "blend": "normal", "strength": 0.7, "reveal": "main section", "tilt": "article"}), []);
  return null;
}
