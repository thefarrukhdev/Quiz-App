# Quiz-App Architecture Specification

## State Machine
The quiz follows a strict single-directional state machine:
1. **Lobby / Category Select**: User selects difficulty and subject.
2. **Active Round**:
   - `useQuizTimer` counts down per question.
   - `useQuizProgress` caches progress in LocalStorage.
   - `calculateQuestionScore` awards points based on accuracy and remaining speed.
3. **Summary & Review**:
   - `ResultReviewModal` displays per-question breakdown.
   - `exportSessionToJSON` allows downloading complete report.
