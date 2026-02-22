import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Paper, Typography, Stack, Button, Chip, IconButton } from '@mui/material';
import {
  SkipNext as SkipIcon,
  NavigateNext as NextIcon,
  NavigateBefore as BackIcon,
  Close as CloseIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import useVoiceover from './useVoiceover';
import { waitForElement, delay } from './demoUtils';
import './DemoWalkthrough.css';

const SPEED_OPTIONS = [
  { label: '0.5x', value: 0.5 },
  { label: '1x', value: 1 },
  { label: '1.5x', value: 1.5 },
  { label: '2x', value: 2 },
];

/**
 * DemoWalkthrough — main orchestrator.
 *
 * Props:
 *  - steps: Array of step objects
 *  - onEnd: callback when walkthrough finishes or is cancelled
 */
export default function DemoWalkthrough({ steps, onEnd }) {
  const navigate = useNavigate();
  const { speak, cancel: cancelSpeech } = useVoiceover();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState(null);
  const [cursorPos, setCursorPos] = useState({ top: 0, left: 0 });
  const [tooltipPos, setTooltipPos] = useState({ top: 100, left: 100 });
  const [speed, setSpeed] = useState(1);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(true);

  // Ref-guard to prevent duplicate step execution
  const executedStepRef = useRef(-1);
  const cancelledRef = useRef(false);
  const autoAdvanceTimerRef = useRef(null);

  const step = steps[currentStepIndex];

  // Cleanup on unmount — only stop speech, do NOT set cancelledRef
  // (cancelledRef is reserved for the explicit user "Skip" action)
  useEffect(() => {
    return () => {
      cancelSpeech();
      if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    };
  }, [cancelSpeech]);

  // Position tooltip relative to spotlight
  const positionTooltip = useCallback((rect) => {
    if (!rect) return;
    const pad = 16;
    const tooltipWidth = 380;
    const tooltipHeight = 220;

    let top, left;

    // Prefer below
    if (rect.bottom + pad + tooltipHeight < window.innerHeight) {
      top = rect.bottom + pad;
    } else if (rect.top - pad - tooltipHeight > 0) {
      top = rect.top - pad - tooltipHeight;
    } else {
      top = Math.max(pad, window.innerHeight / 2 - tooltipHeight / 2);
    }

    // Prefer right-aligned with the element
    left = rect.left;
    if (left + tooltipWidth > window.innerWidth - pad) {
      left = window.innerWidth - pad - tooltipWidth;
    }
    if (left < pad) left = pad;

    setTooltipPos({ top, left });
  }, []);

  // Execute a step
  useEffect(() => {
    if (!step) return;
    // Reset on every effect run — only handleSkip should set this to true
    cancelledRef.current = false;
    if (executedStepRef.current === currentStepIndex) return;
    executedStepRef.current = currentStepIndex;

    const runStep = async () => {
      // Navigate if needed
      if (step.navigate) {
        navigate(step.navigate);
        await delay(600);
      }

      // Run action (e.g. typing, clicking)
      if (step.action) {
        // Fire and forget — action runs concurrently
        step.action().catch(() => {});
      }

      // Wait for target element
      let el;
      try {
        el = await waitForElement(step.target, 5000);
      } catch {
        // Target not found — still show tooltip in center
        setSpotlightRect(null);
        setCursorPos({ top: window.innerHeight / 2, left: window.innerWidth / 2 });
        positionTooltip({
          top: window.innerHeight / 3,
          bottom: window.innerHeight / 3 + 100,
          left: window.innerWidth / 3,
          right: window.innerWidth / 3 + 200,
          width: 200,
          height: 100,
        });
        return;
      }

      // Scroll into view
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await delay(400);

      // Read position after scroll settles
      await new Promise((resolve) =>
        requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const padding = 8;
          setSpotlightRect({
            top: rect.top - padding + window.scrollY,
            left: rect.left - padding,
            width: rect.width + padding * 2,
            height: rect.height + padding * 2,
            // Fixed-position values for cursor/tooltip
            fixedTop: rect.top - padding,
            fixedBottom: rect.bottom + padding,
            fixedLeft: rect.left - padding,
            fixedRight: rect.right + padding,
          });
          setCursorPos({
            top: rect.top + rect.height / 2,
            left: rect.right + 10,
          });
          positionTooltip(rect);
          resolve();
        })
      );

      // Set z-index on the element (do NOT set position:relative)
      el.style.zIndex = step.isDialog ? '10101' : '101';
      el.dataset.demoActive = 'true';

      // Auto-advance: wait for both timer and voiceover
      if (isAutoAdvancing && !cancelledRef.current) {
        const timerDuration = (step.duration || 4000) / speed;
        const timerPromise = delay(timerDuration);
        const voicePromise = speak(step.voiceover, speed);

        await Promise.all([timerPromise, voicePromise]);

        // Clean up element z-index
        el.style.zIndex = '';
        delete el.dataset.demoActive;

        if (!cancelledRef.current && executedStepRef.current === currentStepIndex) {
          if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex((prev) => prev + 1);
          } else {
            onEnd();
          }
        }
      }
    };

    runStep();
  }, [currentStepIndex, step, steps.length, navigate, speak, speed, isAutoAdvancing, positionTooltip, onEnd]);

  // Handle window resize — reposition spotlight
  useEffect(() => {
    const handleResize = () => {
      if (!step) return;
      const el = document.querySelector(step.target);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const padding = 8;
      setSpotlightRect({
        top: rect.top - padding + window.scrollY,
        left: rect.left - padding,
        width: rect.width + padding * 2,
        height: rect.height + padding * 2,
        fixedTop: rect.top - padding,
        fixedBottom: rect.bottom + padding,
        fixedLeft: rect.left - padding,
        fixedRight: rect.right + padding,
      });
      setCursorPos({
        top: rect.top + rect.height / 2,
        left: rect.right + 10,
      });
      positionTooltip(rect);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [step, positionTooltip]);

  const handleNext = () => {
    cancelSpeech();
    // Clean up current element
    const el = document.querySelector(step?.target);
    if (el) {
      el.style.zIndex = '';
      delete el.dataset.demoActive;
    }
    executedStepRef.current = -1; // Allow re-execution
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      onEnd();
    }
  };

  const handleBack = () => {
    if (currentStepIndex <= 0) return;
    cancelSpeech();
    const el = document.querySelector(step?.target);
    if (el) {
      el.style.zIndex = '';
      delete el.dataset.demoActive;
    }
    executedStepRef.current = -1;
    setCurrentStepIndex((prev) => prev - 1);
  };

  const handleSkip = () => {
    cancelledRef.current = true;
    cancelSpeech();
    // Clean up any active element
    const el = document.querySelector(step?.target);
    if (el) {
      el.style.zIndex = '';
      delete el.dataset.demoActive;
    }
    onEnd();
  };

  const cycleSpeed = () => {
    setSpeed((prev) => {
      const idx = SPEED_OPTIONS.findIndex((o) => o.value === prev);
      return SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length].value;
    });
  };

  if (!step) return null;

  const isDialog = step.isDialog;
  const progressPercent = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <>
      {/* Backdrop */}
      <div className="demo-backdrop" />

      {/* Spotlight */}
      {spotlightRect && (
        <div
          className={`demo-spotlight ${isDialog ? 'demo-spotlight--dialog' : ''}`}
          style={{
            position: 'fixed',
            top: spotlightRect.fixedTop,
            left: spotlightRect.fixedLeft ?? spotlightRect.left,
            width: spotlightRect.width,
            height: spotlightRect.height,
          }}
        />
      )}

      {/* Animated Cursor */}
      <div
        className={`demo-cursor ${isDialog ? 'demo-cursor--dialog' : ''}`}
        style={{ top: cursorPos.top, left: cursorPos.left }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 2L20 12L12 13L9 21L4 2Z"
            fill="#FFD700"
            stroke="#333"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Tooltip Card */}
      <Paper
        elevation={8}
        className={`demo-tooltip ${isDialog ? 'demo-tooltip--dialog' : ''}`}
        style={{ top: tooltipPos.top, left: tooltipPos.left }}
        sx={{ p: 2.5, borderTop: '3px solid #FFD700' }}
      >
        <Stack spacing={1.5}>
          {/* Header row */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="subtitle1" fontWeight="bold">
              {step.title}
            </Typography>
            <IconButton size="small" onClick={handleSkip}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Stack>

          <Typography variant="body2" color="text.secondary">
            {step.description}
          </Typography>

          {/* Progress bar */}
          <div className="demo-progress">
            <div className="demo-progress-bar" style={{ width: `${progressPercent}%` }} />
          </div>

          {/* Controls */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="caption" color="text.secondary">
              {currentStepIndex + 1} / {steps.length}
            </Typography>

            <Stack direction="row" spacing={0.5} alignItems="center">
              <Chip
                className="demo-speed-chip"
                icon={<SpeedIcon />}
                label={`${speed}x`}
                size="small"
                variant="outlined"
                onClick={cycleSpeed}
              />
              <IconButton size="small" onClick={handleBack} disabled={currentStepIndex === 0}>
                <BackIcon />
              </IconButton>
              <IconButton size="small" onClick={handleNext}>
                <NextIcon />
              </IconButton>
              <Button size="small" onClick={handleSkip} startIcon={<SkipIcon />}>
                Skip
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Paper>
    </>
  );
}
